import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { RESOURCE_TYPES } from '@/config/resourceTypes';
import { ToggleButtonGroup, ToggleButton, Typography } from '@mui/material';

interface ResourceTypeSelectorProps {
  value: string;
  onChange: (resourceType: string) => void;
}

const ResourceTypeSelector: React.FC<ResourceTypeSelectorProps> = ({ value, onChange }) => {
  const { t } = useLanguage();

  const handleChange = (event: React.MouseEvent<HTMLElement>, newValue: string) => {
    if (newValue !== null) {
      onChange(newValue);
    }
  };

  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      onChange={handleChange}
      aria-label="resource type"
      sx={{ mb: 3 }}
    >
      {RESOURCE_TYPES.map((type) => (
        <ToggleButton key={type.id} value={type.id} sx={{ px: 3, py: 1 }}>
          <Typography variant="body2" sx={{ mr: 1 }}>
            {type.icon}
          </Typography>
          {t(type.name.toLowerCase())}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
};

export default ResourceTypeSelector;