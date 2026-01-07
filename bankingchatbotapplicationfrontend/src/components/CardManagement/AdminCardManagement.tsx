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
import { CreditCard, Refresh, Search } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { cardService } from '../../services/cardService';
import { formatDate } from '../../utils/formatters';
import { useCardManagementStyles } from '../../styles/components/cardManagementStyles';
import type { AdminCardDto } from '../../types/adminTypes';

const AdminCardManagement: React.FC = () => {
  const theme = useTheme();
  const styles = useCardManagementStyles(theme);
  const [cards, setCards] = useState<AdminCardDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const getCardTypeString = (cardType: any): string => {
    if (typeof cardType === 'string') return cardType;
    // Handle enum numbers: 1 = Debit, 2 = Credit
    return cardType === 1 ? 'Debit' : 'Credit';
  };

  const fetchCards = async () => {
    setIsLoading(true);
    try {
      const data = await cardService.getAllCards();
      setCards(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch cards');
      setCards([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const filteredCards = cards.filter(card =>
    card.UserName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.AccountNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.CardNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCardStatus = (card: AdminCardDto) => {
    if (card.IsBlocked) return styles.statusColors.blocked;
    if (!card.IsActive) return styles.statusColors.inactive;
    return styles.statusColors.active;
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
            <CreditCard color="primary" sx={styles.headerIcon} />
            <Typography variant="h5">Card Management</Typography>
          </Box>
          <Button sx={styles.refreshButton} onClick={fetchCards} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        <Box sx={styles.searchBox}>
          <TextField
            placeholder="Search cards..."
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
                <TableCell>Card Number</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Account</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Expiry Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCards.map((card) => {
                const status = getCardStatus(card);
                return (
                  <TableRow key={card.Id}>
                    <TableCell>
                      {card.CardNumber.replace(/(\d{4})(?=\d)/g, '$1 ')}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={getCardTypeString(card.CardType)} 
                        sx={styles.cardTypeChip}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={status.label} 
                        color={status.color as any}
                        sx={styles.statusChip}
                      />
                    </TableCell>
                    <TableCell>{card.AccountNumber}</TableCell>
                    <TableCell>{card.UserName}</TableCell>
                    <TableCell>{formatDate(card.ExpiryDate)}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        {filteredCards.length === 0 && (
          <Box sx={styles.emptyState}>
            <Typography variant="body2" color="text.secondary">
              No cards found
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default AdminCardManagement;