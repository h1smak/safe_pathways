import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const codes = ['en', 'lv', 'nl', 'es', 'zh'];
const catalogs = Object.fromEntries(codes.map((code) => [
  code,
  JSON.parse(fs.readFileSync(path.join(root, 'src/i18n/locales', code + '.json'), 'utf8')),
]));

function flatten(value, prefix = '', result = {}) {
  if (typeof value === 'string') result[prefix] = value;
  else for (const [key, child] of Object.entries(value)) flatten(child, prefix ? prefix + '.' + key : key, result);
  return result;
}
const base = flatten(catalogs.en);
const placeholders = (value) => [...value.matchAll(/{{\s*([^}]+?)\s*}}/g)].map((match) => match[1]).sort();
const pluralBase = (key) => key.replace(/_(zero|one|two|few|many|other)$/, '_other');

for (const code of codes) {
  const translated = flatten(catalogs[code]);
  for (const [key, english] of Object.entries(base)) {
    assert.equal(typeof translated[key], 'string', code + ': missing ' + key);
    assert.ok(translated[key].trim(), code + ': empty ' + key);
    assert.deepEqual(placeholders(translated[key]), placeholders(english), code + ': interpolation mismatch in ' + key);
  }
  for (const [key, value] of Object.entries(translated)) {
    assert.ok(key in base || pluralBase(key) in base, code + ': unexpected key ' + key);
    assert.deepEqual(placeholders(value), placeholders(base[key] ?? base[pluralBase(key)]), code + ': plural interpolation mismatch');
  }
  // Array lengths and object shapes matter to returnObjects consumers.
  for (const section of ['academic', 'community', 'guidelines', 'policy']) {
    assert.ok(Array.isArray(catalogs[code].results[section].items), code + ': expected result list');
    assert.equal(catalogs[code].results[section].items.length, catalogs.en.results[section].items.length);
  }
}

const instance = i18next.createInstance();
await instance.init({
  resources: Object.fromEntries(codes.map((code) => [code, { translation: catalogs[code] }])),
  supportedLngs: codes,
  fallbackLng: false,
  load: 'languageOnly',
});
for (const code of codes) {
  await instance.changeLanguage(code);
  const rules = new Intl.PluralRules(code);
  for (const category of rules.resolvedOptions().pluralCategories) {
    assert.ok(instance.exists('news.readTime_' + category), code + ': missing plural form ' + category);
  }
  for (const count of [0, 1, 2, 11, 21, 100, 1000000]) {
    const value = instance.t('news.readTime', { count });
    assert.ok(!value.includes('news.readTime') && value.includes(String(count)), code + ': invalid reading time');
  }
}

// Verify the actual configured detector resolves regional browser language tags.
for (const [regional, expected] of [['en-US', 'en'], ['lv-LV', 'lv'], ['nl-NL', 'nl'], ['es-MX', 'es'], ['zh-TW', 'zh'], ['zh-Hant-TW', 'zh'], ['uk-UA', 'en']]) {
  const detector = new LanguageDetector();
  detector.addDetector({ name: 'test', lookup: () => regional });
  const detected = i18next.createInstance();
  await detected.use(detector).init({
    resources: Object.fromEntries(codes.map((code) => [code, { translation: catalogs[code] }])),
    supportedLngs: codes, load: 'languageOnly', fallbackLng: 'en',
    detection: { order: ['test'], caches: [] },
  });
  assert.equal(detected.resolvedLanguage, expected, 'Detection failed for ' + regional);
}

const stored = new Map([['i18nextLng', 'nl']]);
globalThis.window = {
  location: { search: '', hash: '' },
  localStorage: {
    getItem: (key) => stored.get(key) ?? null,
    setItem: (key, value) => stored.set(key, value),
    removeItem: (key) => stored.delete(key),
  },
};
try {
  const createDetected = async () => {
    const detected = i18next.createInstance();
    await detected.use(LanguageDetector).init({
      resources: Object.fromEntries(codes.map((code) => [code, { translation: catalogs[code] }])),
      supportedLngs: codes, load: 'languageOnly', fallbackLng: 'en',
      detection: { order: ['querystring', 'localStorage'], caches: ['localStorage'] },
    });
    return detected;
  };
  const detected = await createDetected();
  assert.equal(detected.resolvedLanguage, 'nl', 'Stored language should be restored');
  await detected.changeLanguage('lv');
  assert.equal(stored.get('i18nextLng'), 'lv', 'Language changes should be saved');
  assert.equal((await createDetected()).resolvedLanguage, 'lv', 'Saved language should survive reinitialization');
  window.location.search = '?lng=zh-TW';
  assert.equal((await createDetected()).resolvedLanguage, 'zh', 'Query language should override storage');
} finally {
  delete globalThis.window;
}

// Catch literal translation calls whose key is missing from English.
function filesIn(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? filesIn(file) : /\.tsx?$/.test(file) ? [file] : [];
  });
}
for (const file of filesIn(path.join(root, 'src'))) {
  const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const visit = (node) => {
    if (ts.isCallExpression(node) && node.expression.getText(source) === 't' && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
      const key = node.arguments[0].text;
      assert.ok(instance.exists(key, { lng: 'en', count: 2 }), path.relative(root, file) + ': unknown translation key ' + key);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}
console.log('Localization checks passed: ' + codes.length + ' languages, ' + Object.keys(base).length + ' entries per language, interpolation, plural forms, detection, persistence and literal keys.');
