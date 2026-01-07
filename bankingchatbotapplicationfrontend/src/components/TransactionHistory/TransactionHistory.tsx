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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { Receipt, Refresh } from '@mui/icons-material';
import { formatDate, getTransactionColor } from '../../utils/formatters';
import { useTransactions } from '../../hooks/useTransactions';
import { useAccountContext } from '../../context/AccountContext';

const TransactionHistory: React.FC = () => {
  const { accounts, selectedAccount, selectAccount } = useAccountContext();
  const { transactions, isLoading, fetchTransactions } = useTransactions(selectedAccount?.Id);

  const handleAccountChange = (accountId: number) => {
    const account = accounts.find(acc => acc.Id === accountId);
    if (account) {
      selectAccount(account);
    }
  };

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
            <Receipt color="primary" sx={{ mr: 2 }} />
            <Typography variant="h5">Transaction History</Typography>
          </Box>
          <Button 
            size="small" 
            onClick={() => selectedAccount && fetchTransactions(selectedAccount.Id)} 
            startIcon={<Refresh />}
          >
            Refresh
          </Button>
        </Box>

        {accounts.length > 1 && (
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Account</InputLabel>
            <Select
              value={selectedAccount?.Id || ''}
              onChange={(e) => handleAccountChange(Number(e.target.value))}
              label="Select Account"
            >
              {accounts.map((account) => (
                <MenuItem key={account.Id} value={account.Id}>
                  {account.AccountNumber} - {account.AccountType}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {transactions.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No transactions found
          </Typography>
        ) : (
          <List>
            {transactions.map((transaction) => (
              <ListItem key={transaction.Id} divider>
                <ListItemText
                  primary={
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body1">
                        {transaction.Description || 'Transaction'}
                      </Typography>
                      <Chip
                        label={`${String(transaction.TxnType) === 'Credit' ? '+' : '-'}₹${transaction.Amount.toLocaleString()}`}
                        color={getTransactionColor(String(transaction.TxnType))}
                        size="small"
                      />
                    </Box>
                  }
                  secondary={
                    <Box display="flex" justifyContent="space-between" mt={1}>
                      <Typography variant="caption">
                        {formatDate(transaction.TransactionDate)}
                      </Typography>
                      <Typography variant="caption">
                        Ref: {transaction.ReferenceId}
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

export default TransactionHistory;