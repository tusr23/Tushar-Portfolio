import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { portfolioData } from '../data/portfolioData';
import { portfolioDataHi, translations } from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(
    () => localStorage.getItem('portfolio_lang') || 'en'
  );

  const setLanguage = useCallback((lang) => {
    const validLang = lang.toLowerCase() === 'hi' ? 'hi' : 'en';
    setLanguageState(validLang);
    localStorage.setItem('portfolio_lang', validLang);
  }, []);

  const t = useCallback(
    (path, fallback = '') => {
      const keys = path.split('.');
      let current = translations[language] || translations.en;
      for (const key of keys) {
        if (current && current[key] !== undefined) {
          current = current[key];
        } else {
          let fallbackVal = translations.en;
          for (const k of keys) {
            if (fallbackVal && fallbackVal[k] !== undefined) {
              fallbackVal = fallbackVal[k];
            } else {
              return fallback || path;
            }
          }
          return fallbackVal;
        }
      }
      return current;
    },
    [language]
  );

  const data = language === 'hi' ? portfolioDataHi : portfolioData;

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, t, data }),
    [language, setLanguage, t, data]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
