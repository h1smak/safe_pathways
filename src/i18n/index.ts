import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import lv from './locales/lv.json';
import nl from './locales/nl.json';
import es from './locales/es.json';
import zh from './locales/zh.json';
import { resolveAssetUrl } from '../utils/assets';
import { siteFeatures } from '../config/siteFeatures';

const resources = {
  en: { translation: en },
  lv: { translation: lv },
  nl: { translation: nl },
  es: { translation: es },
  zh: { translation: zh },
};

export const localeTags: Record<string, string> = {
  en: 'en-GB',
  lv: 'lv-LV',
  nl: 'nl-NL',
  es: 'es-ES',
  zh: 'zh-TW',
};

function updateDocumentLanguage(language: string) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = language.split('-')[0] === 'zh' ? 'zh-Hant' : language.split('-')[0]!;
}

i18n.on('languageChanged', updateDocumentLanguage);

if (siteFeatures.multilingual) i18n.use(LanguageDetector);

i18n
  .use(initReactI18next)
  .init({
    resources,
    // Explicit English bypasses saved preferences, query strings and browser detection.
    lng: siteFeatures.multilingual ? undefined : 'en',
    fallbackLng: 'en',
    supportedLngs: ['en', 'lv', 'nl', 'es', 'zh'],
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      caches: siteFeatures.multilingual ? ['localStorage'] : [],
    },
  });

export default i18n;

export const languages = [
  { code: 'en', label: 'English', flag: resolveAssetUrl('flags/en.png') },
  { code: 'lv', label: 'Latviešu', flag: resolveAssetUrl('flags/lv.png') },
  { code: 'nl', label: 'Nederlands', flag: resolveAssetUrl('flags/nl.png') },
  { code: 'es', label: 'Español', flag: resolveAssetUrl('flags/es.png') },
  { code: 'zh', label: '繁體中文', flag: resolveAssetUrl('flags/tw.png') },
];
