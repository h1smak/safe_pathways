import assert from 'node:assert/strict';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import fs from 'node:fs';

// Render the real application to catch missing dynamic keys and route-specific failures.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const { default: i18n } = await server.ssrLoadModule('/src/i18n/index.ts');
  const { newsItems } = await server.ssrLoadModule('/src/content/news.ts');
  const catalogs = Object.fromEntries(['en','lv','nl','es','zh'].map(lang=>[lang,JSON.parse(fs.readFileSync('src/i18n/locales/'+lang+'.json','utf8'))]));
  const routes = ['/', '/cities', '/partners', '/news', '/contact', '/privacy', '/cookies', '/accessibility', ...['riga','rotterdam','barcelona','taipei','unknown'].map(id=>'/cities/'+id), ...newsItems.map(item=>'/news/'+item.id), '/news/unknown'];
  let count = 0;
  for (const lang of Object.keys(catalogs)) {
    await i18n.changeLanguage(lang);
    for (const route of routes) {
      const context = {};
      const html = renderToString(React.createElement(HelmetProvider, {context}, React.createElement(MemoryRouter, {initialEntries:[route]}, React.createElement(App))));
      assert.ok(!/(?:ui|policy|newsContent|partnerContent)\.[a-zA-Z]/.test(html), lang+' '+route+': unresolved translation');
      assert.ok(!html.includes('{{'), lang+' '+route+': unresolved interpolation');
      if (route === '/contact') assert.ok(html.includes(catalogs[lang].ui.selectCity), lang+': contact localization');
      if (route === '/privacy') assert.ok(html.includes(catalogs[lang].policy.dataTitle), lang+': privacy localization');
      if (route.startsWith('/news/') && !route.endsWith('unknown')) {
        const id = route.split('/').at(-1);
        const article = newsItems.find(item => item.id === id);
        const escape = text => text.replaceAll('&','&amp;').replaceAll("'","&#x27;").replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
        assert.ok(html.includes(escape(article.title)), lang+' '+route+': English article title');
        assert.ok(html.includes(escape(article.excerpt)), lang+' '+route+': English article summary');
        const paragraphs = typeof article.content === 'string' ? article.content.split(/\n\s*\n/) : article.content.filter(block => block.type === 'paragraph').map(block => block.text);
        for (const paragraph of paragraphs) assert.ok(html.includes(escape(paragraph)), lang+' '+route+': English article body');
      }
      count++;
    }
  }
  console.log('Rendered '+count+' localized route/language combinations successfully.');
} finally {
  await server.close();
}
