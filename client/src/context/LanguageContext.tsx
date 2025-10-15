import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE, getBrowserLanguage } from '@/config/i18n';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<string>(DEFAULT_LANGUAGE);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage && SUPPORTED_LANGUAGES[savedLanguage as keyof typeof SUPPORTED_LANGUAGES]) {
      setLanguage(savedLanguage);
    } else {
      const browserLang = getBrowserLanguage();
      setLanguage(browserLang);
    }
  }, []);

  const changeLanguage = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem('preferred-language', lang);
  };

  const t = (key: string): string => {
    // In a real implementation, you'd import translation files
    // For now, we'll return the key as a placeholder
    return translations[language]?.[key] || translations[DEFAULT_LANGUAGE]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Basic translations structure - you would expand this
const translations: Record<string, Record<string, string>> = {
  en: {
    'welcome': 'Welcome',
    'login': 'Login',
    'settings': 'Settings',
    'my_events': 'My Events',
    'create_event': 'Create Event',
    'resource_type': 'Resource Type',
    'rooms': 'Rooms',
    'cars': 'Cars',
    'devices': 'Devices',
    'logged_in_as': 'Logged in as'
  },
  es: {
    'welcome': 'Bienvenido',
    'login': 'Iniciar sesión',
    'settings': 'Configuración',
    'my_events': 'Mis Eventos',
    'create_event': 'Crear Evento',
    'resource_type': 'Tipo de Recurso',
    'rooms': 'Salas',
    'cars': 'Coches',
    'devices': 'Dispositivos',
    'logged_in_as': 'Conectado como'
  }
  // Add other languages...
};