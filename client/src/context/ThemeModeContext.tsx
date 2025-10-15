import { CacheService, CacheServiceFactory } from '@/helpers/cache';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type ColorMode = 'light' | 'dark';

interface ThemeModeContextType {
  mode: ColorMode;
  toggleColorMode: () => void;
}

interface ThemeModeProviderProps {
  children: ReactNode;
}

const ThemeModeContext = createContext<ThemeModeContextType | undefined>(undefined);

export const ThemeModeProvider = ({ children }: ThemeModeProviderProps) => {
  const cacheService: CacheService = CacheServiceFactory.getCacheService();
  const [mode, setMode] = useState<ColorMode>('light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadThemeMode = async () => {
      const savedMode = await cacheService.get('themeMode');
      if (savedMode && (savedMode === 'light' || savedMode === 'dark')) {
        setMode(savedMode as ColorMode);
      } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setMode(prefersDark ? 'dark' : 'light');
      }
      setLoading(false);
    };

    loadThemeMode();
  }, []);

  useEffect(() => {
    if (!loading) {
      cacheService.save('themeMode', mode);
    }
  }, [mode, loading]);

  const toggleColorMode = () => {
    setMode((prevMode: ColorMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  if (loading) {
    return <></>;
  }

  return <ThemeModeContext.Provider value={{ mode, toggleColorMode }}>{children}</ThemeModeContext.Provider>;
};

export const useThemeMode = () => {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider');
  }
  return context;
};
