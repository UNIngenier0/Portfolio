import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { content } from './content';

const LanguageContext = createContext(null);

const STORAGE_KEY = 'portfolio-lang';

function detectInitialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch (e) {
    /* localStorage bloqueado: seguimos con la deteccion del navegador */
  }
  const nav = (navigator.language || 'es').toLowerCase();
  return nav.startsWith('en') ? 'en' : 'es';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* sin persistencia, no pasa nada */
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: content[lang],
      toggle: () => setLang((prev) => (prev === 'es' ? 'en' : 'es')),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang debe usarse dentro de <LanguageProvider>');
  return ctx;
}
