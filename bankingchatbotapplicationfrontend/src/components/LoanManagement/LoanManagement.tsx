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
import { AccountBalance, Refresh, Search } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { loanService } from '../../services/loanService';
import { formatDate } from '../../utils/formatters';
import { useLoanManagementStyles } from '../../styles/components/loanManagementStyles';
import type { AdminLoanDto } from '../../types/adminTypes';

const LoanManagement: React.FC = () => {
  const theme = useTheme();
  const styles = useLoanManagementStyles(theme);
  const [loans, setLoans] = useState<AdminLoanDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const getLoanStatusString = (status: any): string => {
    if (typeof status === 'string') return status;
    // Handle enum numbers: 1=Applied, 2=UnderReview, 3=Approved, 4=Rejected, 5=Active, 6=Closed
    const statusMap: { [key: number]: string } = {
      1: 'Applied',
      2: 'UnderReview', 
      3: 'Approved',
      4: 'Rejected',
      5: 'Active',
      6: 'Closed'
    };
    return statusMap[status] || 'Unknown';
  };

  const fetchLoans = async () => {
    setIsLoading(true);
    try {
      const data = await loanService.getAllLoans();
      setLoans(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch loans');
      setLoans([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const filteredLoans = loans.filter(loan =>
    loan.UserName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    loan.UserEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    loan.LoanType?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: any) => {
    const statusString = getLoanStatusString(status);
    const statusColors = styles.statusColors;
    switch (statusString.toLowerCase()) {
      case 'active': return statusColors.active;
      case 'approved': return statusColors.approved;
      case 'applied': return statusColors.applied;
      case 'rejected': return statusColors.rejected;
      default: return statusColors.default;
    }
  };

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
            <Typography variant="h5">Loan Management</Typography>
          </Box>
          <Button sx={styles.refreshButton} onClick={fetchLoans} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        <Box sx={styles.searchBox}>
          <TextField
            placeholder="Search loans..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={styles.searchFieldSmall}
          />
        </Box>

        <TableContainer component={Paper} sx={styles.tableContainer}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Loan Type</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Interest Rate</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Applied Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredLoans.map((loan) => (
                <TableRow key={loan.Id}>
                  <TableCell>{loan.LoanType}</TableCell>
                  <TableCell>₹{loan.Amount.toLocaleString()}</TableCell>
                  <TableCell>{loan.InterestRate}%</TableCell>
                  <TableCell>
                    <Chip 
                      label={getLoanStatusString(loan.Status)} 
                      color={getStatusColor(loan.Status) as any}
                      sx={styles.statusChip}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={styles.userInfoBox}>
                      <Typography variant="body2">{loan.UserName}</Typography>
                      <Typography sx={styles.userEmailText}>
                        {loan.UserEmail}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{formatDate(loan.AppliedDate)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {filteredLoans.length === 0 && (
          <Box sx={styles.emptyState}>
            <Typography variant="body2" color="text.secondary">
              No loans found
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default LoanManagement;