import { IconButton, Menu, MenuItem } from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';
import { useState } from 'react';
import { useTranslation } from '@/context/TranslationContext';

const LanguageToggle = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);
  const onOpen = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const onClose = () => setAnchorEl(null);

  const { changeLanguage } = useTranslation();

  const changeLang = (lng: string) => {
    changeLanguage(lng);
    onClose();
  };

  return (
    <>
      <IconButton aria-label="language" onClick={onOpen} size="large">
        <TranslateIcon />
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
        <MenuItem onClick={() => changeLang('en')}>English</MenuItem>
        <MenuItem onClick={() => changeLang('es')}>Español</MenuItem>
        <MenuItem onClick={() => changeLang('hi')}>हिंदी</MenuItem>
        <MenuItem onClick={() => changeLang('fr')}>Français</MenuItem>
        <MenuItem onClick={() => changeLang('de')}>Deutsch</MenuItem>
      </Menu>
    </>
  );
};

export default LanguageToggle;
