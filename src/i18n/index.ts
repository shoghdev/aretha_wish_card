import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const loadLocale = async (language: string) => {
  const response = await fetch(`/locales/${language}.json`);
  return response.json() as Promise<Record<string, unknown>>;
};

void i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  resources: {},
});

const bootstrapLocales = async () => {
  const [en, ru, am] = await Promise.all([
    loadLocale('en'),
    loadLocale('ru'),
    loadLocale('am'),
  ]);

  i18n.addResourceBundle('en', 'translation', en, true, true);
  i18n.addResourceBundle('ru', 'translation', ru, true, true);
  i18n.addResourceBundle('am', 'translation', am, true, true);
};

export { bootstrapLocales };
export default i18n;
