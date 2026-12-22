import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext({
  lang: 'en',
  toggleLang: () => {},
  t: (entry) => (typeof entry === 'string' ? entry : entry?.en ?? ''),
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'bn' : 'en'));
  };

  const t = (entry) => {
    if (!entry) return '';
    if (typeof entry === 'string') return entry;
    return entry[lang] ?? entry.en ?? '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
