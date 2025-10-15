import React from 'react';
import { useUser } from '@/context/UserContext';
import { useLanguage } from '@/context/LanguageContext';
import { styled } from '@mui/material/styles';
import { Avatar, Box, Typography, Chip } from '@mui/material';

const ProfileContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
}));

const UserProfile: React.FC = () => {
  const { user } = useUser();
  const { t } = useLanguage();

  if (!user) return null;

  return (
    <ProfileContainer>
      <Avatar src={user.avatar} alt={user.name}>
        {user.name.charAt(0).toUpperCase()}
      </Avatar>
      <Box>
        <Typography variant="subtitle2" noWrap>
          {user.name}
        </Typography>
        <Typography variant="caption" color="text.secondary" noWrap>
          {user.email}
        </Typography>
        <Chip 
          label={user.organization} 
          size="small" 
          variant="outlined"
          sx={{ mt: 0.5 }}
        />
      </Box>
    </ProfileContainer>
  );
};

export default UserProfile;