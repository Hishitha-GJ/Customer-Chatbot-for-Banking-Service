import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Paper,
  Chip,
  Divider,
  useTheme,
  alpha,
  AppBar,
  Toolbar,
  Link,
  Fade,
  Zoom,
} from '@mui/material';
import {
  AccountBalance,
  CreditCard,
  TrendingUp,
  Security,
  SmartToy,
  Login as LoginIcon,
  CheckCircle,
  Speed,
  SupportAgent,
  Phone,
  Email,
  LocationOn,
  Shield,
  People,
  AttachMoney,
  KeyboardArrowUp,
} from '@mui/icons-material';
import { useNavigation } from '../hooks/useNavigation';

const HomePage: React.FC = () => {
  const { goToLogin } = useNavigation();
  const theme = useTheme();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    {
      icon: <AccountBalance sx={{ fontSize: 48 }} />,
      title: 'Account Management',
      description: 'Complete control over your savings, checking, and investment accounts with real-time updates',
      features: ['Real-time Balance', 'Account Statements', 'Fund Transfers']
    },
    {
      icon: <CreditCard sx={{ fontSize: 48 }} />,
      title: 'Digital Cards',
      description: 'Modern card solutions with instant activation, spending controls, and reward programs',
      features: ['Instant Activation', 'Spending Limits', 'Reward Points']
    },
    {
      icon: <TrendingUp sx={{ fontSize: 48 }} />,
      title: 'Smart Investments',
      description: 'AI-powered investment recommendations and portfolio management for wealth growth',
      features: ['Portfolio Analysis', 'Market Insights', 'Auto-Investing']
    },
    {
      icon: <Security sx={{ fontSize: 48 }} />,
      title: 'Advanced Security',
      description: 'Bank-grade security with biometric authentication and fraud protection',
      features: ['Biometric Login', 'Fraud Detection', '256-bit Encryption']
    },
  ];

  const chatbotFeatures = [
    { icon: <Speed />, text: 'Instant account balance and transaction history' },
    { icon: <CreditCard />, text: 'Card management, blocking, and activation' },
    { icon: <TrendingUp />, text: 'Loan applications and investment guidance' },
    { icon: <Security />, text: 'Secure fund transfers and bill payments' },
    { icon: <SupportAgent />, text: '24/7 intelligent customer support' },
    { icon: <CheckCircle />, text: 'Account alerts and spending insights' },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Navigation Bar */}
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ py: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <AccountBalance sx={{ mr: 1.5, color: 'primary.main', fontSize: 32 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '-0.5px' }}>
              SecureBank
            </Typography>
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, mr: 4 }}>
            <Link href="#services" underline="none" color="text.primary" sx={{ fontWeight: 500, transition: 'all 0.2s', '&:hover': { color: 'primary.main', transform: 'translateY(-2px)' } }}>
              Services
            </Link>
            <Link href="#features" underline="none" color="text.primary" sx={{ fontWeight: 500, transition: 'all 0.2s', '&:hover': { color: 'primary.main', transform: 'translateY(-2px)' } }}>
              Features
            </Link>
            <Link href="#about" underline="none" color="text.primary" sx={{ fontWeight: 500, transition: 'all 0.2s', '&:hover': { color: 'primary.main', transform: 'translateY(-2px)' } }}>
              About
            </Link>
            <Link href="#contact" underline="none" color="text.primary" sx={{ fontWeight: 500, transition: 'all 0.2s', '&:hover': { color: 'primary.main', transform: 'translateY(-2px)' } }}>
              Contact
            </Link>
          </Box>
          <Button 
            variant="contained" 
            onClick={goToLogin} 
            startIcon={<LoginIcon />}
            sx={{ 
              boxShadow: 2,
              '&:hover': { 
                boxShadow: 4,
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.2s'
            }}
          >
            Login
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(circle at 30% 20%, ${alpha(theme.palette.secondary.main, 0.3)} 0%, transparent 50%)`,
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, alignItems: 'center' }}>
            <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
              <Chip
                label="Trusted by 1M+ Customers"
                sx={{ mb: 3, bgcolor: alpha('#ffffff', 0.2), color: 'white' }}
              />
              <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
                SecureBank
              </Typography>
              <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, fontWeight: 300 }}>
                Experience the future of banking with AI-powered assistance and unmatched security
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<LoginIcon />}
                  onClick={goToLogin}
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    px: 4,
                    py: 1.5,
                    '&:hover': { bgcolor: alpha('#ffffff', 0.9) }
                  }}
                >
                  Login to Account
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    px: 4,
                    py: 1.5,
                    '&:hover': { borderColor: 'white', bgcolor: alpha('#ffffff', 0.1) }
                  }}
                >
                  Learn More
                </Button>
              </Box>
            </Box>
            <Box sx={{ flex: 1, textAlign: 'center' }}>
              <AccountBalance sx={{ fontSize: { xs: 120, md: 200 }, opacity: 0.8 }} />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 6, mt: -8, position: 'relative', zIndex: 10 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {[
            { icon: <People sx={{ fontSize: 40 }} />, value: '1M+', label: 'Active Users' },
            { icon: <AttachMoney sx={{ fontSize: 40 }} />, value: '₹50B+', label: 'Assets Managed' },
            { icon: <Shield sx={{ fontSize: 40 }} />, value: '99.9%', label: 'Uptime' },
            { icon: <Security sx={{ fontSize: 40 }} />, value: '100%', label: 'Secure' },
          ].map((stat, index) => (
            <Zoom in={true} style={{ transitionDelay: `${index * 100}ms` }} key={index}>
              <Box sx={{ flex: '1 1 calc(25% - 24px)', minWidth: 200 }}>
                <Card sx={{ 
                  textAlign: 'center', 
                  p: 3, 
                  height: '100%',
                  boxShadow: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: 8,
                    transform: 'translateY(-8px)',
                  }
                }}>
                  <Box sx={{ color: 'primary.main', mb: 1 }}>{stat.icon}</Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5, background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>{stat.label}</Typography>
                </Card>
              </Box>
            </Zoom>
          ))}
        </Box>
      </Container>

      {/* About Us Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }} id="about">
        <Fade in={true} timeout={1000}>
          <Box textAlign="center" mb={4}>
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
              About SecureBank
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.8, fontWeight: 400 }}>
              Founded with a vision to revolutionize banking, SecureBank combines cutting-edge technology with personalized service. 
              We're committed to providing secure, innovative, and accessible financial solutions to millions of customers worldwide.
            </Typography>
          </Box>
        </Fade>
      </Container>

      {/* Services Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }} id="services">
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
            Banking Services
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', fontWeight: 400 }}>
            Comprehensive financial solutions designed for modern banking needs
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
          {services.map((service, index) => (
            <Fade in={true} timeout={800} style={{ transitionDelay: `${index * 150}ms` }} key={index}>
              <Box sx={{ flex: '1 1 250px', maxWidth: 300 }}>
                <Card
                  sx={{
                    height: '100%',
                    transition: 'all 0.3s ease',
                    boxShadow: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    '&:hover': {
                      transform: 'translateY(-12px)',
                      boxShadow: 8,
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <CardContent sx={{ p: 3, textAlign: 'center' }}>
                    <Box sx={{ 
                      color: 'primary.main', 
                      mb: 2,
                      transition: 'transform 0.3s ease',
                      '&:hover': { transform: 'scale(1.1) rotate(5deg)' }
                    }}>
                      {service.icon}
                    </Box>
                    <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 700 }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
                      {service.description}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                      {service.features.map((feature, idx) => (
                        <Chip
                          key={idx}
                          label={feature}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.75rem', fontWeight: 500 }}
                        />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </Fade>
          ))}
        </Box>
      </Container>

      {/* AI Chatbot Section */}
      <Box sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04), py: { xs: 4, md: 6 } }} id="features">
        <Container maxWidth="lg">
          <Paper
            elevation={3}
            sx={{
              p: { xs: 3, md: 6 },
              borderRadius: 4,
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: alpha(theme.palette.primary.main, 0.1),
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 6, alignItems: 'center' }}>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <SmartToy sx={{ fontSize: 48, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h3" component="h2" sx={{ fontWeight: 700 }}>
                    AI Banking Assistant
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary', lineHeight: 1.7, fontWeight: 400 }}>
                  Meet your intelligent banking companion that understands your needs and provides instant, secure assistance 24/7.
                </Typography>
                <Divider sx={{ my: 3 }} />
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                  Intelligent Features:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  {chatbotFeatures.map((feature, index) => (
                    <Box key={index} sx={{ flex: '1 1 45%', minWidth: 200 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Box sx={{ color: 'primary.main', mr: 2, minWidth: 24 }}>
                          {feature.icon}
                        </Box>
                        <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                          {feature.text}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Box
                  sx={{
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    color: 'white',
                    p: 4,
                    borderRadius: 3,
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -20,
                      right: -20,
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      bgcolor: alpha('#ffffff', 0.1),
                    }}
                  />
                  <SmartToy sx={{ fontSize: 64, mb: 2, opacity: 0.9 }} />
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                    Ready to Experience Smart Banking?
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
                    Join millions of satisfied customers and discover the power of AI-assisted banking.
                  </Typography>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={goToLogin}
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      px: 4,
                      py: 1.5,
                      fontWeight: 600,
                      '&:hover': { bgcolor: alpha('#ffffff', 0.9) }
                    }}
                  >
                    Start Banking Now
                  </Button>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: 'grey.900', color: 'white', py: 6 }} id="contact">
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            <Box sx={{ flex: '1 1 300px' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AccountBalance sx={{ mr: 1, fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 700 }}>SecureBank</Typography>
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
                Your trusted partner in modern banking. Secure, reliable, and innovative financial solutions.
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.6 }}>
                Licensed and regulated by financial authorities.
              </Typography>
            </Box>
            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>Quick Links</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Link href="#about" color="inherit" underline="hover" sx={{ opacity: 0.8, '&:hover': { opacity: 1 } }}>
                  About Us
                </Link>
                <Link href="#services" color="inherit" underline="hover" sx={{ opacity: 0.8, '&:hover': { opacity: 1 } }}>
                  Services
                </Link>
                <Link href="#features" color="inherit" underline="hover" sx={{ opacity: 0.8, '&:hover': { opacity: 1 } }}>
                  Features
                </Link>
                <Link href="#contact" color="inherit" underline="hover" sx={{ opacity: 0.8, '&:hover': { opacity: 1 } }}>
                  Contact
                </Link>
              </Box>
            </Box>
            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>Contact Us</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone sx={{ fontSize: 20 }} />
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>+91 80 1234 5678</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Email sx={{ fontSize: 20 }} />
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>support@securebank.com</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationOn sx={{ fontSize: 20 }} />
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>MG Road, Bangalore, Karnataka 560001</Typography>
                </Box>
              </Box>
            </Box>
          </Box>
          <Divider sx={{ my: 4, borderColor: alpha('#ffffff', 0.1) }} />
          <Box textAlign="center">
            <Typography variant="body2" sx={{ opacity: 0.6 }}>
              © 2024 SecureBank. All rights reserved. FDIC Insured • Equal Housing Lender
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Box
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            bgcolor: 'primary.main',
            color: 'white',
            width: 48,
            height: 48,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: 3,
            zIndex: 1000,
            transition: 'all 0.3s ease',
            '&:hover': {
              bgcolor: 'primary.dark',
              transform: 'translateY(-4px)',
              boxShadow: 6,
            },
          }}
        >
          <KeyboardArrowUp sx={{ fontSize: 28 }} />
        </Box>
      )}
    </Box>
  );
};

export default HomePage;