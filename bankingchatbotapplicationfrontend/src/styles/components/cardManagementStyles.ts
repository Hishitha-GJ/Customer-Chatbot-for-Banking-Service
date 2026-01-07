import type { Theme } from '@mui/material/styles';
import { adminManagementStyles } from './adminStyles';

export const useCardManagementStyles = (theme: Theme) => ({
  ...adminManagementStyles(theme),
  
  cardTypeChip: {
    variant: 'outlined',
    size: 'small',
  },
  
  statusColors: {
    blocked: { label: 'Blocked', color: 'error' },
    inactive: { label: 'Inactive', color: 'warning' },
    active: { label: 'Active', color: 'success' },
  },
  
  refreshButton: {
    size: 'small',
  },
  
  searchFieldSmall: {
    flexGrow: 1,
    size: 'small',
  },
});