'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '@/lib/i18n';

const LanguageContext = createContext(null);

function langFromUrl() {
  if (typeof window === 'undefined') return 'en';
  return new URLSearchParams(window.location.search).get('lang') === 'ar'
    ? 'ar'
    : 'en';
}

export function LanguageProvider({ children }) {
  // Start in English so the server-rendered markup and the first client render
  // match, then pick up ?lang=ar after mount.
  const [lang, setLang] = useState('en');

  useEffect(() => {
    setLang(langFromUrl());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = translations[lang].dir;
  }, [lang]);

  const toggle = () => setLang((l) => (l === 'en' ? 'ar' : 'en'));

  return (
    <LanguageContext.Provider value={{ lang, toggle, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
