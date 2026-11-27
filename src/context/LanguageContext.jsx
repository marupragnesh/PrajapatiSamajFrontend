import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { GLOBAL_TRANSLATIONS } from '../utils/globalTranslations';

const LanguageContext = createContext(null);

const LANG_STORAGE_KEY = 'prajapati_lang_pref';

/**
 * Provides global UI language state ('en' default or 'gu') across the entire website.
 */
export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'gu' ? 'gu' : 'en';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    }
  }, [lang]);

  const setLang = useCallback((nextLang) => {
    setLangState(nextLang === 'gu' ? 'gu' : 'en');
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'gu' ? 'en' : 'gu'));
  }, []);

  const g = GLOBAL_TRANSLATIONS[lang] || GLOBAL_TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, g }}>
      {children}
    </LanguageContext.Provider>
  );
};

/** Hook to access global language switcher & translations. Safe fallback during SSR pre-render. */
export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'en',
      setLang: () => {},
      toggleLang: () => {},
      g: GLOBAL_TRANSLATIONS.en,
    };
  }
  return ctx;
};
