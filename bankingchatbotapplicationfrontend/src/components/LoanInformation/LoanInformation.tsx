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
import { formatDate, formatCurrency, getStatusColor } from '../../utils/formatters';
import { useLoans } from '../../hooks/useLoans';

const LoanInformation: React.FC = () => {
  const { loans, isLoading, refreshLoans } = useLoans();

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
            <Typography variant="h5">Loan Information</Typography>
          </Box>
          <Button size="small" onClick={refreshLoans} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        {loans.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No loans found
          </Typography>
        ) : (
          <List>
            {loans.map((loan) => (
              <ListItem key={loan.Id} divider>
                <ListItemText
                  primary={
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6">
                        {loan.LoanType}
                      </Typography>
                      <Chip 
                        label={loan.Status} 
                        color={getStatusColor(String(loan.Status))}
                        size="small" 
                      />
                    </Box>
                  }
                  secondary={
                    <Box mt={1}>
                      <Box display="flex" justifyContent="space-between" mb={1}>
                        <Typography variant="body2">
                          Amount: {formatCurrency(loan.Amount)}
                        </Typography>
                        <Typography variant="body2">
                          Rate: {loan.InterestRate}%
                        </Typography>
                      </Box>

                      <Typography variant="caption">
                        Applied: {formatDate(loan.AppliedDate)}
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

export default LoanInformation;