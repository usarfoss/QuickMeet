import { useApi } from '@/context/ApiContext';
import { isEmailValid } from '@/helpers/utility';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import { Autocomplete, Box, Chip, debounce, TextField, Typography, Theme, SxProps } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import { IPeopleInformation } from '@quickmeet/shared';
import { useState, SyntheticEvent, ChangeEvent, HTMLAttributes } from 'react';
import toast from 'react-hot-toast';
import { AutocompleteRenderGetTagProps, AutocompleteRenderInputParams, AutocompleteProps } from '@mui/material/Autocomplete';

interface ExtendedPeopleInformation {
  name: string;
  email: string;
  photo: string;
  isGroup?: boolean;
}

interface AttendeeInputProps {
  id: string;
  value?: ExtendedPeopleInformation[];
  disabled?: boolean;
  onChange: (id: string, value: ExtendedPeopleInformation[]) => void;
  type?: string;
}

export default function AttendeeInput({ id, onChange, value, type }: AttendeeInputProps) {
  const [options, setOptions] = useState<ExtendedPeopleInformation[]>([]);
  const [textInput, setTextInput] = useState('');

  const api = useApi();

  const handleInputChange = async (_: SyntheticEvent<Element, Event>, newInputValue: string) => {
    if (newInputValue.length > 2) {
      const [peopleRes, groupsRes] = await Promise.all([
        api.searchPeople(newInputValue),
        api.searchGroups(newInputValue)
      ]);
      
      if (peopleRes.status === 'success' && groupsRes.status === 'success') {
        const people = peopleRes.data as IPeopleInformation[] || [];
        const groups = (groupsRes.data as IPeopleInformation[] || []).map(group => ({
          ...group,
          isGroup: true
        }));
        setOptions([...people, ...groups]);
      }
    }
  };

  const handleSelectionChange = (_: SyntheticEvent<Element, Event>, newValue: Array<string | ExtendedPeopleInformation>) => {
    const entries = newValue.map((option) => (typeof option === 'object' && option.email ? option : (option as string)));
    const filteredEntries = entries
      .filter((entry) => entry !== '')
      .map((entry) => {
        if (typeof entry === 'string') {
          const email = entry.trim();
          return isEmailValid(email) 
            ? { name: email.split('@')[0], email, photo: '' } as ExtendedPeopleInformation
            : null;
        }
        return entry;
      })
      .filter((entry): entry is ExtendedPeopleInformation => entry !== null);

    const uniqueEntries = [...new Set(filteredEntries)];
    const validEntries: ExtendedPeopleInformation[] = [];
    const invalidEmails: string[] = [];

    uniqueEntries.forEach((entry) => {
      if (typeof entry === 'string') {
        if (isEmailValid(entry)) {
          validEntries.push({ name: entry.split('@')[0], email: entry, photo: '' });
        } else {
          invalidEmails.push(entry);
        }
      } else {
        validEntries.push(entry);
      }
    });

    invalidEmails.length > 0 && toast.error('Invalid email(s) entered.');

    if (validEntries.length >= 0) {
      onChange(id, validEntries);
    }
    setTextInput('');
  };
  const debouncedInputChange = debounce(handleInputChange, 300);
  return (
    <Box
      display="flex"
      alignItems="center"
      flexWrap="wrap"
      sx={[
        (theme: Theme) => ({
          gap: '8px',
          padding: '10px',
          borderRadius: 1,
          backgroundColor: theme.palette.common.white,
          '&:focus-within': {
            border: 'none',
          },
          maxHeight: '65px',
          overflowY: 'auto',
        }),
      ]}
    >
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          mx: 1,
        }}
      >
        <PeopleAltRoundedIcon
          sx={[
            (theme: Theme) => ({
              color: theme.palette.grey[50],
              position: 'sticky',
              top: 0,
              bottom: 0,
            }),
          ]}
        />
        <Autocomplete
          multiple
          options={options}
          value={value || []}
          getOptionLabel={(option) => (typeof option === 'object' && option.email ? option.email : '')}
          noOptionsText=""
          freeSolo
          inputValue={textInput}
          fullWidth
          onChange={handleSelectionChange}
          slotProps={{
            listbox: {
              sx: {
                backgroundColor: 'rgba(245, 245, 245)',
                '& .MuiAutocomplete-option': {
                  padding: 1,
                  mx: 1,
                  borderRadius: 1,
                },
              },
            },
            popper: {
              sx: {
                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
              },
            },
          }}
          onInputChange={debouncedInputChange}
          renderTags={(value: readonly ExtendedPeopleInformation[], getTagProps: AutocompleteRenderGetTagProps) =>
            value.map((option: ExtendedPeopleInformation, index: number) => {
              const { key, ...tagProps } = getTagProps({ index });
              return (
                <Chip
                  avatar={
                    <Avatar
                      alt={option.email}
                      src={option.photo}
                      sx={[
                        (theme: Theme) => ({
                          bgcolor: theme.palette.grey[50],
                        }),
                      ]}
                    >
                      {option.isGroup ? 'G' : option.name?.[0]?.toUpperCase()}
                    </Avatar>
                  }
                  variant={option.isGroup ? "filled" : "outlined"}
                  label={`${option.name}${option.isGroup ? ' (Group)' : ''}`}
                  key={key}
                  {...tagProps}
                  sx={{
                    bgcolor: option.isGroup ? 'rgba(25, 118, 210, 0.08)' : 'transparent'
                  }}
                />
              );
            })
          }
          renderInput={(params: AutocompleteRenderInputParams) => (
            <TextField
              {...params}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setTextInput(e.target.value)}
              type={type}
              variant="standard"
              placeholder="Attendees"
              slotProps={{
                input: {
                  ...params.InputProps,
                  endAdornment: null,
                },
              }}
              sx={[
                (theme: Theme) => ({
                  flex: 1,
                  py: 0,
                  px: 1,
                  '& .MuiInputBase-input': {
                    fontSize: theme.typography.subtitle1,
                  },
                  '& .MuiInputBase-input::placeholder': {
                    color: theme.palette.primary.main,
                    fontSize: theme.typography.subtitle1,
                  },
                  '& .MuiInput-underline:before, & .MuiInput-underline:hover:before': {
                    borderBottom: 'none !important',
                  },
                  '& .MuiInput-underline:after': {
                    borderBottom: 'none',
                  },
                }),
              ]}
            />
          )}
          renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: ExtendedPeopleInformation) => {
            const { key, ...optionProps } = props;
            const isSelected = value?.some(item => item.email === option.email);
            return (
              <Box
                key={key}
                component="li"
                sx={[
                  (theme) => ({
                    '& > img': { mr: 2, flexShrink: 0 },
                    backgroundColor: isSelected ? theme.palette.grey[100] : 'transparent',
                    color: option.isGroup ? theme.palette.primary.main : 'inherit',
                  }),
                ]}
                {...optionProps}
                gap={1}
              >
                <Avatar 
                  src={option.photo} 
                  alt={`Image of ${option.name}`}
                  sx={[
                    (theme) => ({
                      bgcolor: option.isGroup ? theme.palette.primary.light : theme.palette.grey[50],
                    }),
                  ]}
                >
                  {option.isGroup ? 'G' : option.name?.[0]?.toUpperCase()}
                </Avatar>
                <Box sx={{ width: '80%' }}>
                  <Typography variant="subtitle2" noWrap={true}>
                    {option.name}{option.isGroup ? ' (Group)' : ''}
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary" noWrap={true}>
                    {option.email}
                  </Typography>
                </Box>
              </Box>
            );
          }}
        />
      </Box>
    </Box>
  );
}
