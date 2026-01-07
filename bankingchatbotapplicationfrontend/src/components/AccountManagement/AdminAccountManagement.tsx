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
  Button
} from '@mui/material';
import { AccountBalance, Refresh } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { accountService } from '../../services/accountService';
import { formatDate } from '../../utils/formatters';
import { useAccountManagementStyles } from '../../styles/components/accountManagementStyles';
import type { AdminAccountDto } from '../../types/adminTypes';

const AdminAccountManagement: React.FC = () => {
  const theme = useTheme();
  const styles = useAccountManagementStyles(theme);
  const [accounts, setAccounts] = useState<AdminAccountDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccounts = async () => {
    setIsLoading(true);
    try {
      const data = await accountService.getAllAccounts();
      setAccounts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch accounts');
      setAccounts([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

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
            <AccountBalance color="primary" sx={styles.headerIcon} />
            <Typography variant="h5">Account Management</Typography>
          </Box>
          <Button sx={styles.refreshButton} onClick={fetchAccounts} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        <TableContainer component={Paper} sx={styles.tableContainer}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Account Number</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Balance</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Created</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {accounts.map((account) => (
                <TableRow key={account.Id}>
                  <TableCell>{account.AccountNumber}</TableCell>
                  <TableCell>{account.AccountType}</TableCell>
                  <TableCell>₹{account.Balance?.toLocaleString()}</TableCell>
                  <TableCell>
                    <Chip 
                      label={account.IsActive ? 'Active' : 'Inactive'} 
                      color={account.IsActive ? 'success' : 'error'}
                      sx={styles.statusChip}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={styles.userInfo}>
                      <Typography variant="body2">{account.UserName}</Typography>
                      <Typography sx={styles.userEmail}>
                        {account.UserEmail}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{formatDate(account.CreatedAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {accounts.length === 0 && (
          <Box sx={styles.emptyState}>
            <Typography variant="body2" color="text.secondary">
              No accounts found
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default AdminAccountManagement;