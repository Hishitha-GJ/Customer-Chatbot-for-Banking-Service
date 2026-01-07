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
import { CreditCard, Refresh } from '@mui/icons-material';
import { formatDate, formatCurrency, maskCardNumber } from '../../utils/formatters';
import { useCards } from '../../hooks/useCards';

const CardManagement: React.FC = () => {
  const { cards, isLoading, refreshCards } = useCards();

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
            <CreditCard color="primary" sx={{ mr: 2 }} />
            <Typography variant="h5">Card Management</Typography>
          </Box>
          <Button size="small" onClick={refreshCards} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        {cards.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No cards found
          </Typography>
        ) : (
          <List>
            {cards.map((card) => (
              <ListItem key={card.Id} divider>
                <ListItemText
                  primary={
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6">
                        {maskCardNumber(card.CardNumber)}
                      </Typography>
                      <Box display="flex" gap={1}>
                        <Chip label={card.CardType} size="small" />
                        <Chip 
                          label={card.IsBlocked ? 'Blocked' : 'Active'} 
                          color={card.IsBlocked ? 'error' : 'success'}
                          size="small" 
                        />
                      </Box>
                    </Box>
                  }
                  secondary={
                    <Box>
                      <Box display="flex" justifyContent="space-between" mt={1}>
                        <Typography variant="body2">
                          Expires: {formatDate(card.ExpiryDate)}
                        </Typography>
                        {card.CreditLimit && (
                          <Typography variant="body2">
                            Limit: {formatCurrency(card.CreditLimit)}
                          </Typography>
                        )}
                      </Box>
                      {card.AvailableLimit && (
                        <Typography variant="body2" color="primary">
                          Available: {formatCurrency(card.AvailableLimit)}
                        </Typography>
                      )}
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

export default CardManagement;