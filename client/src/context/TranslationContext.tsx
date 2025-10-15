import { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
import hi from '@/locales/hi.json';
import fr from '@/locales/fr.json';
import de from '@/locales/de.json';

type Translations = { [key: string]: string };
type Resources = { [lang: string]: { translation: Translations } };

const resources: Resources = {
  en: { translation: en as Translations },
  es: { translation: es as Translations },
  hi: { translation: hi as Translations },
  fr: { translation: fr as Translations },
  de: { translation: de as Translations },
};

type TranslationContextType = {
  language: string;
  changeLanguage: (lng: string) => void;
  t: (key: string) => string;
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const TranslationProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<string>('en');

  const changeLanguage = (lng: string) => setLanguage(lng);

  const t = (key: string) => {
    const res = resources[language]?.translation[key];
    return res ?? key;
  };

  const value = useMemo(() => ({ language, changeLanguage, t }), [language]);

  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>;
};

export const useTranslation = () => {
  const ctx = useContext(TranslationContext);
  if (!ctx) throw new Error('useTranslation must be used within TranslationProvider');
  return ctx;
};

export default TranslationContext;
