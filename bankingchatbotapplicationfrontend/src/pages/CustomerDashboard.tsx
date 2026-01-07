import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Stack,
  Fade,
  Zoom,
  alpha,
  useTheme,
} from '@mui/material';
import { 
  Logout, 
  AccountBalanceWallet,
  Receipt,
  TrendingUp,
  CreditCard,
  HelpOutline,
  Person
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useAccountContext } from '../context/AccountContext';
import { useNavigation } from '../hooks/useNavigation';
import { formatCurrency } from '../utils/formatters';
import TransactionHistory from '../components/TransactionHistory/TransactionHistory';
import Profile from '../components/Profile/Profile';
import ChatBot from '../components/ChatBot/ChatBot';
import CustomerSidebar from '../components/CustomerSidebar/CustomerSidebar';
import CardManagement from '../components/CardManagement/CardManagement';
import { faqService } from '../services/faqService';

const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { handleLogout } = useNavigation();
  const { selectedAccount } = useAccountContext();
  const [activeView, setActiveView] = useState('overview');
  const [faqs, setFaqs] = useState<any[]>([]);
  const theme = useTheme();

  React.useEffect(() => {
    if (activeView === 'faq') {
      faqService.getFaqs().then(data => setFaqs(data.reverse())).catch(() => {});
    }
  }, [activeView]);

  const renderContent = () => {
    switch(activeView) {
      case 'overview':
        return (
          <>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Card 
                  elevation={0}
                  sx={{ 
                    borderRadius: 4,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                    height: '100%',
                    boxShadow: 3,
                  }}
                >
                  <Box sx={{
                    position: 'absolute',
                    top: -50,
                    right: -50,
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.1)'
                  }} />
                  <CardContent sx={{ p: 4, position: 'relative' }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <AccountBalanceWallet sx={{ fontSize: 28 }} />
                      <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
                        Account Balance
                      </Typography>
                    </Stack>
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
                      {selectedAccount ? formatCurrency(selectedAccount.Balance) : '₹0'}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Available Balance
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Card 
                  elevation={0}
                  sx={{ 
                    borderRadius: 4,
                    bgcolor: 'white',
                    border: '1px solid #e0e0e0',
                    height: '100%'
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <Receipt sx={{ fontSize: 28, color: 'primary.main' }} />
                      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                        Account Details
                      </Typography>
                    </Stack>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                      {selectedAccount?.AccountNumber || 'N/A'}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Chip 
                        label={selectedAccount?.AccountType || 'No Account'}
                        size="small"
                        sx={{ 
                          bgcolor: '#e8f5e9',
                          color: '#2e7d32',
                          fontWeight: 600
                        }}
                      />
                      {selectedAccount?.IsActive && (
                        <Chip 
                          label="Active"
                          size="small"
                          icon={<TrendingUp sx={{ fontSize: 16 }} />}
                          sx={{ 
                            bgcolor: '#e3f2fd',
                            color: '#1976d2',
                            fontWeight: 600
                          }}
                        />
                      )}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 8 }}>
                <Card 
                  elevation={0}
                  sx={{ 
                    borderRadius: 4,
                    bgcolor: 'white',
                    border: '1px solid #e0e0e0',
                    p: 3
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                    Quick Actions
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 6, sm: 3 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => setActiveView('transactions')}
                        sx={{ 
                          py: 2,
                          flexDirection: 'column',
                          borderRadius: 3,
                          textTransform: 'none'
                        }}
                      >
                        <Receipt sx={{ fontSize: 32, mb: 1 }} />
                        <Typography variant="body2" fontWeight={600}>Transactions</Typography>
                      </Button>
                    </Grid>
                    <Grid size={{ xs: 6, sm: 3 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => setActiveView('cards')}
                        sx={{ 
                          py: 2,
                          flexDirection: 'column',
                          borderRadius: 3,
                          textTransform: 'none'
                        }}
                      >
                        <CreditCard sx={{ fontSize: 32, mb: 1 }} />
                        <Typography variant="body2" fontWeight={600}>My Cards</Typography>
                      </Button>
                    </Grid>
                    <Grid size={{ xs: 6, sm: 3 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => setActiveView('faq')}
                        sx={{ 
                          py: 2,
                          flexDirection: 'column',
                          borderRadius: 3,
                          textTransform: 'none'
                        }}
                      >
                        <HelpOutline sx={{ fontSize: 32, mb: 1 }} />
                        <Typography variant="body2" fontWeight={600}>FAQs</Typography>
                      </Button>
                    </Grid>
                    <Grid size={{ xs: 6, sm: 3 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => setActiveView('profile')}
                        sx={{ 
                          py: 2,
                          flexDirection: 'column',
                          borderRadius: 3,
                          textTransform: 'none'
                        }}
                      >
                        <Person sx={{ fontSize: 32, mb: 1 }} />
                        <Typography variant="body2" fontWeight={600}>Profile</Typography>
                      </Button>
                    </Grid>
                  </Grid>
                </Card>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Card 
                  elevation={0}
                  sx={{ 
                    borderRadius: 4,
                    bgcolor: 'white',
                    border: '1px solid #e0e0e0',
                    p: 3
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Account Info
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Account Holder</Typography>
                      <Typography variant="body1" fontWeight={600}>{user?.Name}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Customer ID</Typography>
                      <Typography variant="body1" fontWeight={600}>{user?.CustomerNo}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Email</Typography>
                      <Typography variant="body2">{user?.Email}</Typography>
                    </Box>
                  </Stack>
                </Card>
              </Grid>
            </Grid>
          </>
        );
      case 'transactions':
        return (
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e0e0e0'
            }}
          >
            <TransactionHistory />
          </Card>
        );
      case 'cards':
        return (
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e0e0e0'
            }}
          >
            <CardManagement />
          </Card>
        );
      case 'faq':
        return (
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e0e0e0',
              p: 3
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
              Frequently Asked Questions
            </Typography>
            <Stack spacing={2}>
              {faqs.map((faq) => (
                <Box key={faq.Id} sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    {faq.Question}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {faq.Answer}
                  </Typography>
                  {faq.Category && (
                    <Chip label={faq.Category} size="small" sx={{ mt: 1 }} />
                  )}
                </Box>
              ))}
            </Stack>
          </Card>
        );
      case 'profile':
        return (
          <Card 
            elevation={0}
            sx={{ 
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e0e0e0'
            }}
          >
            <Profile />
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8fafc' }}>
      <CustomerSidebar activeView={activeView} onViewChange={setActiveView} />
      
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflowY: 'scroll' }}>
        <AppBar 
          position="sticky" 
          elevation={0} 
          sx={{ 
            bgcolor: 'white',
            borderBottom: '1px solid #e5e7eb',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)'
          }}
        >
          <Toolbar sx={{ py: 2, px: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a1f36', flexGrow: 1, letterSpacing: '-0.5px' }}>
              {activeView === 'overview' && 'Overview'}
              {activeView === 'transactions' && 'Transactions'}
              {activeView === 'cards' && 'My Cards'}
              {activeView === 'faq' && 'FAQs'}
              {activeView === 'profile' && 'Profile'}
            </Typography>
            
            <Button 
              variant="outlined"
              onClick={handleLogout} 
              startIcon={<Logout />}
              sx={{ 
                textTransform: 'none',
                borderRadius: 2.5,
                fontWeight: 600,
                px: 3,
                borderColor: '#e5e7eb',
                color: '#6b7280',
                '&:hover': {
                  borderColor: '#d1d5db',
                  bgcolor: '#f9fafb'
                }
              }}
            >
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        <Box sx={{ flexGrow: 1, p: 4, bgcolor: '#f8fafc', minHeight: '100vh' }}>
          <Container maxWidth="xl">
            {renderContent()}
          </Container>
        </Box>
      </Box>

      <ChatBot />
    </Box>
  );
};

export default CustomerDashboard;