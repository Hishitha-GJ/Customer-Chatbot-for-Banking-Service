import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  CircularProgress,
  Button,
  TextField,
  InputAdornment
} from '@mui/material';
import { Receipt, Refresh, Search } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { transactionService } from '../../services/transactionService';
import { formatDate } from '../../utils/formatters';
import { useTransactionManagementStyles } from '../../styles/components/transactionManagementStyles';
import type { AdminTransactionDto } from '../../types/adminTypes';

const TransactionManagement: React.FC = () => {
  const theme = useTheme();
  const styles = useTransactionManagementStyles(theme);
  const [transactions, setTransactions] = useState<AdminTransactionDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [count, setCount] = useState(100);

  const getTransactionTypeString = (txnType: any): string => {
    if (typeof txnType === 'string') return txnType;
    // Handle enum numbers: 1 = Credit, 2 = Debit
    return txnType === 1 ? 'Credit' : 'Debit';
  };

  const fetchTransactions = async () => {
    setIsLoading(true);
    try {
      const data = await transactionService.getAllTransactions(count);
      setTransactions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch transactions');
      setTransactions([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [count]);

  const filteredTransactions = transactions.filter(txn =>
    txn.UserName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    txn.AccountNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    txn.ReferenceId?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <Card sx={styles.card}>
        <CardContent>
          <Box sx={styles.loadingContainer}>
            <CircularProgress />
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={styles.card}>
      <CardContent>
        <Box sx={styles.header}>
          <Box sx={styles.headerTitle}>
            <Receipt color="primary" sx={styles.headerIcon} />
            <Typography variant="h5">Transaction Management</Typography>
          </Box>
          <Button sx={styles.refreshButton} onClick={fetchTransactions} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        <Box sx={styles.searchBox}>
          <TextField
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={styles.searchField}
          />
          <TextField
            type="number"
            label="Count"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            sx={styles.countField}
          />
        </Box>

        <TableContainer component={Paper} sx={styles.tableContainer}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Account</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Reference</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.Id}>
                  <TableCell>{formatDate(transaction.TransactionDate)}</TableCell>
                  <TableCell>
                    <Chip
                      label={`₹${transaction.Amount.toLocaleString()}`}
                      color={getTransactionTypeString(transaction.TxnType) === 'Credit' ? 'success' : 'error'}
                      sx={styles.amountChip}
                    />
                  </TableCell>
                  <TableCell>{getTransactionTypeString(transaction.TxnType)}</TableCell>
                  <TableCell>{transaction.AccountNumber}</TableCell>
                  <TableCell>{transaction.UserName}</TableCell>
                  <TableCell>{transaction.ReferenceId}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {filteredTransactions.length === 0 && (
          <Box sx={styles.emptyState}>
            <Typography variant="body2" color="text.secondary">
              No transactions found
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default TransactionManagement;