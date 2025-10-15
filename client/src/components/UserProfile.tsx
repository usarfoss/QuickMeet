import React, { useEffect, useState } from 'react';
import { Avatar, Box, Typography } from '@mui/material';
import { useApi } from '@/context/ApiContext';

interface Profile {
  email?: string;
  name?: string;
  photo?: string;
}

function readCookie(name: string) {
  const matches = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[]\\\/\\+^])/g, '\\$1') + '=([^;]*)'));
  return matches ? decodeURIComponent(matches[1]) : undefined;
}

const UserProfile: React.FC = () => {
  const api = useApi();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const email = readCookie('email');
    const hd = readCookie('hd');

    if (!email) {
      setProfile({ email: undefined, name: undefined, photo: undefined });
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const res = await api.searchPeople(email);
        const people = res.data as any[];
        const me = (people || []).find((p) => p.email === email) || people[0];
        if (!cancelled) {
          setProfile({ email: email, name: me?.name || email.split('@')[0], photo: me?.photo });
        }
      } catch (err) {
        if (!cancelled) setProfile({ email, name: email.split('@')[0], photo: undefined });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [api]);

  const org = readCookie('hd');

  if (!profile) return null;

  return (
    <Box display="flex" alignItems="center" gap={1}>
      <Avatar src={profile.photo} alt={profile.name || profile.email} sx={{ width: 40, height: 40 }} />
      <Box sx={{ textAlign: 'right' }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {profile.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {profile.email}
          {org ? ` · ${org}` : ''}
        </Typography>
      </Box>
    </Box>
  );
};

export default UserProfile;
