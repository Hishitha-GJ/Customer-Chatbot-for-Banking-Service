import type { Theme } from '@mui/material/styles';
import { adminManagementStyles } from './adminStyles';

export const useTransactionManagementStyles = (theme: Theme) => ({
  ...adminManagementStyles(theme),
  
  refreshButton: {
    size: 'small',
  },
  
  searchField: {
    flexGrow: 1,
    size: 'small',
  },
  
  countField: {
    width: 100,
    size: 'small',
  },
  
  amountChip: {
    size: 'small',
  },
  
  creditChip: {
    color: 'success',
  },
  
  debitChip: {
    color: 'error',
  },
});