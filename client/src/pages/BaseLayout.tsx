import { chromeBackground, isChromeExt } from '@/helpers/utility';
import { Stack, styled, Box } from '@mui/material';
import { ReactNode } from 'react';
import MuiCard from '@mui/material/Card';
import ThemeModeToggle from '@/components/ThemeModeToggle';

const ChromeContainer = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  textAlign: 'center',
  paddingBottom: 0,
  gap: theme.spacing(2),
  width: '480px',
  height: '600px',
  ...chromeBackground,
  overflow: 'hidden',
  borderRadius: isChromeExt ? 0 : 'auto',
}));

const WebContainer = styled(Stack)(({ theme: _ }) => ({
  textAlign: 'center',
  minHeight: '100vh',
  justifyContent: 'center',
  position: 'relative',
  overflow: 'hidden',
  ...chromeBackground,
}));

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexGrow: 1,
  position: 'relative',
  justifyContent: 'flex-end',
  flexDirection: 'column',
  alignSelf: 'center',
  textAlign: 'center',
  width: '100%',
  maxHeight: '620px',
  borderRadius: 20,
  boxShadow: '0 8px 20px 0 rgba(0,0,0,0.1)',
  background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.6) 100%)',
  border: 'none',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px',
  },
  [theme.breakpoints.down('sm')]: {
    maxWidth: '390px',
  },
  zIndex: 1,
}));

interface BaseLayoutProps {
  children: ReactNode;
}

const BaseLayout = ({ children }: BaseLayoutProps) => {
  // web view
  if (!isChromeExt) {
    return (
      <WebContainer direction="column" justifyContent="space-between">
        <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 1000 }}>
          <ThemeModeToggle />
        </Box>
        <Card variant="outlined">{children}</Card>
      </WebContainer>
    );
  }

  // chrome view
  return (
    <ChromeContainer>
      <Box sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1000 }}>
        <ThemeModeToggle />
      </Box>
      {children}
    </ChromeContainer>
  );
};

export default BaseLayout;
