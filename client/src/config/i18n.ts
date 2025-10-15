export const SUPPORTED_LANGUAGES = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  ja: '日本語',
  ko: '한국어',
  zh: '中文'
};

export const DEFAULT_LANGUAGE = 'en';

export const getBrowserLanguage = (): string => {
  const lang = navigator.language.split('-')[0];
  return Object.keys(SUPPORTED_LANGUAGES).includes(lang) ? lang : DEFAULT_LANGUAGE;
};