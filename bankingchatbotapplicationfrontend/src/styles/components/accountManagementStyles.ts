import type { Theme } from '@mui/material/styles';
import { adminManagementStyles } from './adminStyles';

export const useAccountManagementStyles = (theme: Theme) => ({
  ...adminManagementStyles(theme),
  
  refreshButton: {
    size: 'small',
  },
});