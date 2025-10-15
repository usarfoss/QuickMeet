import { useMemo } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import colorSchemes from './primitives/color-schemes';
import typography from './primitives/typography';
import shape from './primitives/shape';
import componentsOverride from './components';
import { useThemeMode } from '@/context/ThemeModeContext';

interface AppThemeProps {
  children: React.ReactNode;
}

export default function AppTheme({ children }: AppThemeProps) {
  const { mode } = useThemeMode();

  const theme = useMemo(() => {
    return createTheme({
      colorSchemes,
      typography,
      shape,
      cssVariables: {
        colorSchemeSelector: 'data-mui-color-scheme',
        cssVarPrefix: 'quickmeet',
      },
    });
  }, []);

  theme.components = componentsOverride();
  
  return (
    <ThemeProvider theme={theme} defaultMode={mode}>
      {children}
    </ThemeProvider>
  );
}
