import { createContext, ReactNode, useEffect, useMemo, useState } from 'react';
import { languageMeta, Language, supportedLanguages, translations, TranslationKey } from './translations';

const STORAGE_KEY = 'cinescope-language';

type TranslationParams = Record<string, string | number>;

export interface I18nContextValue {
  language: Language;
  locale: string;
  direction: 'ltr' | 'rtl';
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, params?: TranslationParams) => string;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

function getInitialLanguage(): Language {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && supportedLanguages.includes(stored as Language)) {
    return stored as Language;
  }

  const browserLanguage = window.navigator.language.toLowerCase();
  return browserLanguage.startsWith('fa') ? 'fa' : 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const meta = languageMeta[language];

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
    document.documentElement.dir = meta.dir;
  }, [language, meta.dir]);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      locale: meta.locale,
      direction: meta.dir,
      setLanguage,
      t: (key, params) => {
        const template = String(translations[language][key] ?? translations.en[key]);

        if (!params) {
          return template;
        }

        return Object.entries(params).reduce((message, [paramKey, paramValue]) => {
          return message.replaceAll(`{${paramKey}}`, String(paramValue));
        }, template);
      },
    }),
    [language, meta.dir, meta.locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
