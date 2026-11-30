import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { collectNews, localizeNews } = await server.ssrLoadModule('/src/content/news-model.ts');
  const files = Object.fromEntries(fs.readdirSync('src/content/articles').filter(name => name.endsWith('.json'))
    .map(name => [name, JSON.parse(fs.readFileSync(`src/content/articles/${name}`, 'utf8'))]));
  const items = collectNews(files);
  const publicRoot = path.resolve('public');
  const checkAsset = (src) => {
    if (/^https?:\/\//i.test(src)) return;
    assert.ok(!/^[a-z][a-z\d+.-]*:/i.test(src) && !src.startsWith('//'), `Unsupported media URL: ${src}`);
    const target = path.resolve(publicRoot, src.replace(/^\//, ''));
    assert.ok(target.startsWith(publicRoot + path.sep) && fs.statSync(target).isFile(), `Missing local media: ${src}`);
  };
  for (const item of items) {
    if (item.image) checkAsset(item.image);
    for (const file of item.attachments ?? []) checkAsset(file.src);
    for (const copy of [item, ...Object.values(item.translations ?? {}).filter(Boolean)]) {
      if (Array.isArray(copy.content)) for (const block of copy.content) {
        if (block.type === 'image') checkAsset(block.src);
        if (block.type === 'file') checkAsset(block.file.src);
      }
    }
  }

  // Exercise customer publishing and incomplete translations, beyond the migrated sample data.
  const fixture = {
    id: 'cms-check', published: true, date: '2026-01-01', type: 'news',
    title: 'English title', excerpt: 'English summary', content: [{ type: 'paragraph', text: 'English body' }],
    translations: { lv: { title: 'Latvian title', excerpt: '', content: [] } },
  };
  assert.equal(collectNews({ draft: { published: false }, published: fixture }).length, 1);
  assert.equal(localizeNews(fixture, 'lv-LV').title, 'Latvian title');
  assert.equal(localizeNews(fixture, 'lv').excerpt, fixture.excerpt);
  assert.deepEqual(localizeNews(fixture, 'lv').content, fixture.content);
  assert.equal(localizeNews(fixture, 'en').title, fixture.title);
  assert.equal(localizeNews(fixture, 'fr').title, fixture.title);
  assert.throws(() => collectNews({ a: fixture, b: fixture }), /duplicate article ID/);
  assert.throws(() => collectNews({ a: { ...fixture, date: '2026-02-30' } }), /calendar date/);
  assert.throws(() => collectNews({ a: { ...fixture, id: 'Invalid ID' } }), /lowercase URL ID/);
  assert.throws(() => collectNews({ a: { ...fixture, content: [] } }), /article body/);
  assert.throws(() => collectNews({ a: { ...fixture, image: '/news/photo.jpg' } }), /alternative text/);
  assert.throws(() => collectNews({ a: { ...fixture, attachments: [{ title: 'Missing file' }] } }), /attachments/);
  assert.throws(() => collectNews({ a: { ...fixture, content: [{ type: 'image', src: '/news/photo.jpg' }] } }), /alternative text/);
  assert.throws(() => collectNews({ a: { ...fixture, translations: { lv: { content: [{ type: 'unsupported' }] } } } }), /unknown content block/);
  assert.deepEqual(collectNews({ older: fixture, newer: { ...fixture, id: 'newer', date: '2026-02-01' } }).map(item => item.id), ['newer', 'cms-check']);
  console.log(`News checks passed: ${items.length} published articles, media, drafts, sorting, validation and translation fallback.`);
} finally {
  await server.close();
}
