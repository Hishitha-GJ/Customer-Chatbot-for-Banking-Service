import type { Theme } from '@mui/material/styles';
import { adminManagementStyles } from './adminStyles';

export const useLoanManagementStyles = (theme: Theme) => ({
  ...adminManagementStyles(theme),
  
  statusColors: {
    active: 'success',
    approved: 'info',
    applied: 'warning',
    rejected: 'error',
    default: 'default',
  },
  
  userInfoBox: {
    display: 'flex',
    flexDirection: 'column',
  },
  
  userEmailText: {
    variant: 'caption',
    color: 'text.secondary',
  },
  
  refreshButton: {
    size: 'small',
  },
  
  searchFieldSmall: {
    flexGrow: 1,
    size: 'small',
  },
});