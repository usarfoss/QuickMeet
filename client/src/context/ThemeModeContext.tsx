import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { CacheService, CacheServiceFactory } from '@/helpers/cache';

export type ThemeModePreference = 'system' | 'light' | 'dark';

interface ThemeModeContextType {
  mode: ThemeModePreference;
  effectiveMode: 'light' | 'dark';
  setMode: (mode: ThemeModePreference) => void;
}

const ThemeModeContext = createContext<ThemeModeContextType | undefined>(undefined);

interface ThemeModeProviderProps {
  children: ReactNode;
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export const ThemeModeProvider = ({ children }: ThemeModeProviderProps) => {
  const cacheService: CacheService = CacheServiceFactory.getCacheService();
  const [mode, setModeState] = useState<ThemeModePreference>('system');
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(getSystemPrefersDark());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const load = async () => {
      const saved = await cacheService.get('themeMode');
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as ThemeModePreference;
          if (parsed === 'system' || parsed === 'light' || parsed === 'dark') {
            setModeState(parsed);
          }
        } catch (_) {
          // ignore parse errors
        }
      }
      setHydrated(true);
    };
    load();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    if (media.addEventListener) media.addEventListener('change', listener);
    else media.addListener(listener);
    return () => {
      if (media.removeEventListener) media.removeEventListener('change', listener);
      else media.removeListener(listener);
    };
  }, []);

  useEffect(() => {
    cacheService.save('themeMode', JSON.stringify(mode));
  }, [mode]);

  const effectiveMode = useMemo<'light' | 'dark'>(() => {
    if (mode === 'system') {
      return systemPrefersDark ? 'dark' : 'light';
    }
    return mode;
  }, [mode, systemPrefersDark]);

  useEffect(() => {
    // keep an attribute for cssVariables selector consistency
    document.documentElement.setAttribute('data-mui-color-scheme', effectiveMode);
  }, [effectiveMode]);

  const setMode = (newMode: ThemeModePreference) => setModeState(newMode);

  if (!hydrated) return <></>;

  return (
    <ThemeModeContext.Provider value={{ mode, effectiveMode, setMode }}>
      {children}
    </ThemeModeContext.Provider>
  );
};

export const useThemeMode = () => useContext(ThemeModeContext)!;


