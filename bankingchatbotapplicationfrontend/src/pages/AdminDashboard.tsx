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
  Chip,
  Stack,
  Fade,
  Zoom,
  alpha,
  useTheme,
} from '@mui/material';
import { 
  Logout, 
  TrendingUp,
  People,
  AccountBalance,
  Receipt,
  CreditCard,
  Payment,
  Chat,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '../hooks/useNavigation';
import { useAdminStats } from '../hooks/useAdminStats';
import AdminSidebar from '../components/AdminSidebar/AdminSidebar';
import UserManagement from '../components/UserManagement/UserManagement';
import AdminAccountManagement from '../components/AccountManagement/AdminAccountManagement';
import TransactionManagement from '../components/TransactionManagement/TransactionManagement';
import LoanManagement from '../components/LoanManagement/LoanManagement';
import AdminCardManagement from '../components/CardManagement/AdminCardManagement';
import FaqManagement from '../components/FaqManagement/FaqManagement';
import ChatManagement from '../components/ChatManagement/ChatManagement';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { handleLogout } = useNavigation();
  const { stats, isLoading: statsLoading } = useAdminStats();
  const [activeSection, setActiveSection] = useState('overview');
  const theme = useTheme();

  const statsCards = [
    { title: 'Total Users', value: stats.totalUsers.toString(), change: 'Live Data', color: 'primary' },
    { title: 'Active Accounts', value: stats.activeAccounts.toString(), change: 'Live Data', color: 'success' },
    { title: 'Total Loans', value: stats.totalLoans.toString(), change: 'Live Data', color: 'info' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'users':
        return <UserManagement />;
      case 'accounts':
        return <AdminAccountManagement />;
      case 'transactions':
        return <TransactionManagement />;
      case 'loans':
        return <LoanManagement />;
      case 'cards':
        return <AdminCardManagement />;
      case 'chats':
        return <ChatManagement />;
      case 'faqs':
        return <FaqManagement />;
      default:
        return (
          <Box>
            <Fade in={true} timeout={800}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, letterSpacing: '-0.5px' }}>
                  Dashboard Overview
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontSize: '1.1rem' }}>
                  Welcome back, {user?.Name}. Here's what's happening with your system today.
                </Typography>
              </Box>
            </Fade>
            
            <Grid container spacing={3}>
              {statsCards.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Zoom in={true} style={{ transitionDelay: `${index * 100}ms` }}>
                    <Card 
                      elevation={0} 
                      sx={{ 
                        border: '1px solid', 
                        borderColor: 'divider',
                        boxShadow: 2,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: 6,
                          transform: 'translateY(-4px)',
                          borderColor: 'primary.main',
                        }
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Box>
                            <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontWeight: 500 }}>
                              {stat.title}
                            </Typography>
                            <Typography variant="h3" sx={{ 
                              fontWeight: 800, 
                              mb: 1.5,
                              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent'
                            }}>
                              {statsLoading ? '...' : stat.value}
                            </Typography>
                            <Chip 
                              label={stat.change} 
                              size="small" 
                              color={stat.color as any}
                              variant="outlined"
                              sx={{ fontWeight: 500 }}
                            />
                          </Box>
                          <TrendingUp color="action" sx={{ fontSize: 32 }} />
                        </Stack>
                      </CardContent>
                    </Card>
                  </Zoom>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                Quick Actions
              </Typography>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { 
                        boxShadow: 4,
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.main',
                      }
                    }}
                    onClick={() => setActiveSection('users')}
                  >
                    <People sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Manage Users</Typography>
                    <Typography variant="body2" color="text.secondary">View and manage all users</Typography>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { 
                        boxShadow: 4,
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.main',
                      }
                    }}
                    onClick={() => setActiveSection('accounts')}
                  >
                    <AccountBalance sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Accounts</Typography>
                    <Typography variant="body2" color="text.secondary">Manage customer accounts</Typography>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { 
                        boxShadow: 4,
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.main',
                      }
                    }}
                    onClick={() => setActiveSection('transactions')}
                  >
                    <Receipt sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Transactions</Typography>
                    <Typography variant="body2" color="text.secondary">View all transactions</Typography>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { 
                        boxShadow: 4,
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.main',
                      }
                    }}
                    onClick={() => setActiveSection('loans')}
                  >
                    <CreditCard sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Loans</Typography>
                    <Typography variant="body2" color="text.secondary">Manage loan applications</Typography>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { 
                        boxShadow: 4,
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.main',
                      }
                    }}
                    onClick={() => setActiveSection('cards')}
                  >
                    <Payment sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Cards</Typography>
                    <Typography variant="body2" color="text.secondary">Manage customer cards</Typography>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { 
                        boxShadow: 4,
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.main',
                      }
                    }}
                    onClick={() => setActiveSection('chats')}
                  >
                    <Chat sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Chat Support</Typography>
                    <Typography variant="body2" color="text.secondary">Manage customer chats</Typography>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Box>
        );
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AdminSidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <Box sx={{ flexGrow: 1, bgcolor: '#f5f5f5', overflowY: 'scroll' }}>
        <AppBar position="static" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Toolbar sx={{ py: 1 }}>
            <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: '-0.5px' }}>
              Admin Dashboard
            </Typography>
            <Button 
              color="inherit" 
              onClick={handleLogout} 
              startIcon={<Logout />}
              sx={{ 
                textTransform: 'none',
                fontWeight: 600,
                transition: 'all 0.2s',
                '&:hover': {
                  bgcolor: alpha(theme.palette.error.main, 0.1),
                  color: 'error.main',
                }
              }}
            >
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ py: 4, minHeight: '100vh' }}>
          {renderContent()}
        </Container>
      </Box>
    </Box>
  );
};

export default AdminDashboard;