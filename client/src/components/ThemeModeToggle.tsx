import { IconButton, Tooltip } from '@mui/material';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useColorScheme } from '@mui/material/styles';
import { useEffect } from 'react';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

export default function ThemeModeToggle() {
  const { mode, toggleColorMode } = useThemeMode();
  const { setMode } = useColorScheme();

  useEffect(() => {
    setMode(mode);
  }, [mode, setMode]);

  return (
    <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
      <IconButton onClick={toggleColorMode} color="inherit" aria-label="toggle theme mode">
        {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
      </IconButton>
    </Tooltip>
  );
}
