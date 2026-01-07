import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  Chip,
  CircularProgress,
  Button,
} from '@mui/material';
import { AccountBalance, Refresh } from '@mui/icons-material';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { useAccountContext } from '../../context/AccountContext';

const AccountManagement: React.FC = () => {
  const { accounts, selectedAccount, isLoading, selectAccount, refreshAccounts } = useAccountContext();

  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Box display="flex" alignItems="center">
            <AccountBalance color="primary" sx={{ mr: 2 }} />
            <Typography variant="h5">Account Management</Typography>
          </Box>
          <Button size="small" onClick={refreshAccounts} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        {accounts.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No accounts found
          </Typography>
        ) : (
          <List>
            {accounts.map((account) => (
              <ListItem
                key={account.Id}
                onClick={() => selectAccount(account)}
                sx={{
                  cursor: 'pointer',
                  bgcolor: selectedAccount?.Id === account.Id ? 'action.selected' : 'transparent',
                  borderRadius: 1,
                  mb: 1,
                }}
              >
                <ListItemText
                  primary={
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6">
                        {account.AccountNumber}
                      </Typography>
                      <Typography variant="h6" color="primary">
                        {formatCurrency(account.Balance)}
                      </Typography>
                    </Box>
                  }
                  secondary={
                    <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
                      <Box display="flex" gap={1}>
                        <Chip label={account.AccountType} size="small" />
                        <Chip 
                          label={account.IsActive ? 'Active' : 'Inactive'} 
                          color={account.IsActive ? 'success' : 'error'}
                          size="small" 
                        />
                      </Box>
                      <Typography variant="caption">
                        Created: {formatDate(account.CreatedAt)}
                      </Typography>
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
};

export default AccountManagement;