import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { RESOURCE_TYPES, getResourceTypeById } from '@/config/resourceTypes';
import ResourceTypeSelector from '@/components/ResourceTypeSelector';
import EventCard from '@/components/EventCard';
import { Box, Typography, Grid, Alert } from '@mui/material';

const Home: React.FC = () => {
  const { t } = useLanguage();
  const [selectedResourceType, setSelectedResourceType] = useState<string>('rooms');
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    // Fetch events for the selected resource type
    fetchEvents(selectedResourceType);
  }, [selectedResourceType]);

  const fetchEvents = async (resourceType: string) => {
    try {
      // Replace with actual API call to hr-portal
      const response = await fetch(`/api/events?resourceType=${resourceType}`);
      const data = await response.json();
      setEvents(data.events || []);
    } catch (error) {
      console.error('Failed to fetch events:', error);
      setEvents([]);
    }
  };

  const currentResourceType = getResourceTypeById(selectedResourceType);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('welcome')}
      </Typography>
      
      <Typography variant="body1" color="text.secondary" gutterBottom>
        {t('resource_type')}:
      </Typography>
      
      <ResourceTypeSelector
        value={selectedResourceType}
        onChange={setSelectedResourceType}
      />

      {currentResourceType && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            {currentResourceType.icon} {t(currentResourceType.name.toLowerCase())}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Available resources: {currentResourceType.resources.map(r => r.name).join(', ')}
          </Typography>
        </Box>
      )}

      <Grid container spacing={3}>
        {events.length === 0 ? (
          <Grid item xs={12}>
            <Alert severity="info">
              No events found for the selected resource type.
            </Alert>
          </Grid>
        ) : (
          events.map((event) => (
            <Grid item xs={12} sm={6} md={4} key={event.id}>
              <EventCard event={event} />
            </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
};

export default Home;