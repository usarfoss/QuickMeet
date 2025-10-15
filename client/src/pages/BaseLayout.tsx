import React from 'react';
import { Outlet } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { Box, AppBar, Toolbar, Container, Button } from '@mui/material';
import { useUser } from '@/context/UserContext';
import { useLanguage } from '@/context/LanguageContext';
import UserProfile from '@/components/UserProfile';
import LanguageSelector from '@/components/LanguageSelector';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  boxShadow: 'none',
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

const MainContent = styled(Box)({
  minHeight: '100vh',
  paddingTop: '64px', // AppBar height
});

const BaseLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useUser();
  const { t } = useLanguage();

  return (
    <Box>
      <StyledAppBar position="fixed">
        <Toolbar>
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
              QuickMeet
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <LanguageSelector />
            
            {user ? (
              <>
                <UserProfile />
                <Button 
                  variant="outlined" 
                  size="small" 
                  onClick={logout}
                  sx={{ ml: 1 }}
                >
                  {t('logout')}
                </Button>
              </>
            ) : (
              <Button variant="contained" size="small">
                {t('login')}
              </Button>
            )}
          </Box>
        </Toolbar>
      </StyledAppBar>

      <MainContent>
        <Container maxWidth="lg" sx={{ py: 3 }}>
          {children || <Outlet />}
        </Container>
      </MainContent>
    </Box>
  );
};

export default BaseLayout;