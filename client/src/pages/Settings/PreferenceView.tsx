import { DropdownOption } from '@/components/Dropdown';
import Dropdown from '@/components/Dropdown';
import StyledTextField from '@/components/StyledTextField';
import { usePreferences } from '@/context/PreferencesContext';
import { createDropdownOptions, isChromeExt, populateDurationOptions, populateRoomCapacity, renderError } from '@/helpers/utility';
import { Box, Button, FormControl, InputLabel, MenuItem, Select, Typography, SelectChangeEvent } from '@mui/material';
import { Theme } from '@mui/material/styles';
import { useEffect, useState } from 'react';
import { useThemeMode, ThemeModePreference } from '@/context/ThemeModeContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import EventSeatRoundedIcon from '@mui/icons-material/EventSeatRounded';
import HourglassBottomRoundedIcon from '@mui/icons-material/HourglassBottomRounded';
import StairsIcon from '@mui/icons-material/Stairs';
import TitleIcon from '@mui/icons-material/Title';
import { useApi } from '@/context/ApiContext';

type FormData = {
  floor: string;
  duration: string;
  seats: number;
  title: string;
};

export default function PreferenceView() {
  // Form state
  const [formData, setFormData] = useState<FormData>({
    floor: '',
    duration: '30',
    seats: 1,
    title: '',
  });

  // Dropdown options state
  const [floorOptions, setFloorOptions] = useState<DropdownOption[]>([]);
  const [durationOptions, setDurationOptions] = useState<DropdownOption[]>([]);
  const [roomCapacityOptions, setRoomCapacityOptions] = useState<DropdownOption[]>([]);

  // Utilities and services
  const api = useApi();
  const navigate = useNavigate();

  // Context or global state
  const { preferences, setPreferences } = usePreferences();
  const { mode, setMode } = useThemeMode();

  // Derived data
  const durations = populateDurationOptions();

  useEffect(() => {
    const init = (floors: string[], capacities: string[]) => {
      const floorOptions = createDropdownOptions(floors);
      floorOptions.unshift({ text: 'No preference', value: '' });

      setFloorOptions(floorOptions);
      setRoomCapacityOptions(createDropdownOptions(capacities));
      setDurationOptions(createDropdownOptions(durations, 'time'));

      const { floor, duration, title, seats } = preferences;
      setFormData({
        floor: floor || '',
        title: title || '',
        duration: String(duration) || durations[0],
        seats: seats || 1,
      });
    };

    const loadInitialData = async () => {
      try {
        let floors = [];
        let res = await api.getFloors();
        const { data, status } = res || {};

        if (status !== 'success' || !data) {
          renderError(res, navigate);
          return;
        }

        floors = data;

        res = await api.getMaxSeatCount();
        const capacities = populateRoomCapacity(res?.data || 0);

        init(floors, capacities);
      } catch (error: any) {
        renderError(error, navigate);
      }
    };

    loadInitialData();
  }, []);

  const handleInputChange = (id: string, value: string | number) => {
    setFormData((prevData: FormData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const onSaveClick = async () => {
    setPreferences({
      seats: formData.seats,
      floor: formData.floor,
      title: formData.title,
      duration: Number(formData.duration),
    });

    toast.success('Saved successfully!');
  };

  return (
    <Box
      mx={2}
      mt={1}
      sx={{
        background: isChromeExt ? 'rgba(255, 255, 255, 0.4)' : 'rgba(245, 245, 245, 0.5);',
        borderRadius: 2,
      }}
    >
      <Box
        sx={{
          px: 1,
          py: 1,
        }}
      >
        {/* Theme selector */}
        <Box sx={{ bgcolor: 'white', borderRadius: 2, mb: 1, p: 1, textAlign: 'left' }}>
          <FormControl fullWidth>
            <InputLabel id="theme-mode-label">Theme</InputLabel>
            <Select
              labelId="theme-mode-label"
              id="theme-mode"
              value={mode}
              label="Theme"
              onChange={(e: SelectChangeEvent) => setMode(e.target.value as ThemeModePreference)}
            >
              <MenuItem value={'system'}>System</MenuItem>
              <MenuItem value={'light'}>Light</MenuItem>
              <MenuItem value={'dark'}>Dark</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Box
          sx={{
            bgcolor: 'white',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
            textAlign: 'left',
          }}
        >
          <Dropdown
            sx={{ borderTopLeftRadius: 10, borderTopRightRadius: 10, height: '60px' }}
            id="floor"
            value={formData.floor}
            placeholder={'Select preferred floor'}
            options={floorOptions}
            onChange={handleInputChange}
            icon={
              <StairsIcon
                sx={[
                  (theme: Theme) => ({
                    color: theme.palette.grey[50],
                  }),
                ]}
              />
            }
          />

          <Dropdown
            sx={{ height: '60px' }}
            id="duration"
            value={formData.duration}
            options={durationOptions}
            onChange={handleInputChange}
            placeholder={'Select preferred meeting duration'}
            icon={
              <HourglassBottomRoundedIcon
                sx={[
                  (theme: Theme) => ({
                    color: theme.palette.grey[50],
                  }),
                ]}
              />
            }
          />

          <Dropdown
            sx={{ height: '60px', borderBottomLeftRadius: 15, borderBottomRightRadius: 15 }}
            id="seats"
            placeholder={'Select preferred room capacity'}
            value={formData.seats + ''}
            options={roomCapacityOptions}
            onChange={handleInputChange}
            icon={
              <EventSeatRoundedIcon
                sx={[
                  (theme: Theme) => ({
                    color: theme.palette.grey[50],
                  }),
                ]}
              />
            }
          />

          <StyledTextField
            value={formData.title}
            startIcon={
              <TitleIcon
                sx={[
                  (theme: Theme) => ({
                    color: theme.palette.grey[50],
                  }),
                ]}
              />
            }
            id="title"
            placeholder="Add preferred title"
            onChange={handleInputChange}
          />
        </Box>
      </Box>

      <Box
        sx={{
          mx: 2,
          mb: 3,
          textAlign: 'center',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
        }}
      >
        <Button
          onClick={onSaveClick}
          fullWidth
          variant="contained"
          disableElevation
          sx={[
            (theme: Theme) => ({
              py: 2,
              backgroundColor: theme.palette.common.white,
              borderRadius: 15,
              textTransform: 'none',
              color: theme.palette.common.black,
            }),
          ]}
        >
          <Typography variant="h6" fontWeight={700}>
            Save
          </Typography>
        </Button>
      </Box>
    </Box>
  );
}
