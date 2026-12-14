import { computed, ref } from 'vue';
import en from './en.json';
import fr from './fr.json';

const translations = { en, fr };

const storedLocale = typeof localStorage !== 'undefined'
  ? localStorage.getItem('locale')
  : null;

function getBrowserLocale() {
  if (typeof navigator === 'undefined') return null;

  const browserLocales = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  return browserLocales
    .filter(Boolean)
    .map((language) => language.toLowerCase().split('-')[0])
    .find((language) => translations[language]) || null;
}

const locale = ref(
  storedLocale && translations[storedLocale]
    ? storedLocale
    : getBrowserLocale() || 'en'
);

if (typeof document !== 'undefined') document.documentElement.lang = locale.value;

export function setLocale(value) {
  if (!translations[value]) return;
  locale.value = value;
  if (typeof localStorage !== 'undefined') localStorage.setItem('locale', value);
  if (typeof document !== 'undefined') document.documentElement.lang = value;
}

export function t(key, params = {}) {
  const parts = key.split('.');
  let value = translations[locale.value];
  for (const part of parts) value = value?.[part];
  if (typeof value !== 'string') return key;

  return Object.entries(params).reduce(
    (text, [name, replacement]) =>
      text.replaceAll(`{${name}}`, String(replacement)),
    value
  );
}

export function useI18n() {
  return { t, locale: computed(() => locale.value), setLocale };
}

export default {
  install(app) {
    app.config.globalProperties.$t = t;
  }
};
