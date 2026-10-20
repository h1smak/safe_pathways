import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import { resolveAssetUrl } from '../utils/assets';

// TODO: Add translations for other languages
// import lv from './locales/lv.json';
// import nl from './locales/nl.json';
// import es from './locales/es.json';
// import zh from './locales/zh.json';

const resources = {
  en: { translation: en },
  // lv: { translation: lv },
  // nl: { translation: nl },
  // es: { translation: es },
  // zh: { translation: zh },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: ['en', 'lv', 'nl', 'es', 'zh'],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;

export const languages = [
  { code: 'en', label: 'English', flag: resolveAssetUrl('flags/en.png') },
  { code: 'lv', label: 'Latviešu', flag: resolveAssetUrl('flags/lv.png') },
  { code: 'nl', label: 'Nederlands', flag: resolveAssetUrl('flags/nl.png') },
  { code: 'es', label: 'Español', flag: resolveAssetUrl('flags/es.png') },
  { code: 'zh', label: '中文', flag: resolveAssetUrl('flags/tw.png') },
];
