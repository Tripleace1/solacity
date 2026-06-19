import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './locales/en';
import { yo } from './locales/yo';
import { ha } from './locales/ha';

export type UILanguage = 'en' | 'yo' | 'ha';

export const UI_LANGUAGE_LABELS: Record<UILanguage, string> = {
  en: 'English',
  yo: 'Yorùbá',
  ha: 'Hausa',
};

const STORAGE_KEY = 'solacity-ui-lang';

function loadInitial(): UILanguage {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'en' || stored === 'yo' || stored === 'ha') return stored;
  return 'en';
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    yo: { translation: yo },
    ha: { translation: ha },
  },
  lng: loadInitial(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnNull: false,
});

export function setUILanguage(lang: UILanguage) {
  i18n.changeLanguage(lang);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, lang);
  }
}

export default i18n;
