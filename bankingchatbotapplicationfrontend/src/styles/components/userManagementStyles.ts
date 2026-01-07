import type { Theme } from '@mui/material/styles';
import { adminManagementStyles } from './adminStyles';

export const useUserManagementStyles = (theme: Theme) => ({
  ...adminManagementStyles(theme),
  
  filterControl: {
    minWidth: 120,
  },
  
  actionButtons: {
    display: 'flex',
    gap: 1,
  },
  
  roleChip: {
    size: 'small',
  },
  
  adminRole: {
    color: 'secondary',
  },
  
  customerRole: {
    color: 'primary',
  },
  
  actionButton: {
    size: 'small',
  },
  
  dialogTitle: {
    fontWeight: 600,
  },
  
  dialogButton: {
    textTransform: 'none',
  },
  
  refreshButton: {
    size: 'small',
  },
  
  searchFieldSmall: {
    flexGrow: 1,
    size: 'small',
  },
  
  filterControlSmall: {
    minWidth: 120,
    size: 'small',
  },
});