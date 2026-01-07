import React from 'react';
import {
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
  InputAdornment,
  IconButton,
  Stack,
  Paper,
} from '@mui/material';
import { Email, Lock, Visibility, VisibilityOff, AccountBalance, Home } from '@mui/icons-material';
import { useLogin } from '../hooks/useLogin';
import { useNavigation } from '../hooks/useNavigation';

const LoginPage: React.FC = () => {
  const { formData, isLoading, handleInputChange, handleSubmit } = useLogin();
  const { goToHome } = useNavigation();
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Left Panel - Branding */}
      <Box
        sx={{
          flex: 1,
          background: 'linear-gradient(135deg, #42a5f5 0%, #2196f3 100%)',
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-50%',
            right: '-50%',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
            borderRadius: '50%',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <AccountBalance sx={{ fontSize: 40 }} />
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              SecureBank
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, lineHeight: 1.2 }}>
            Banking made
            <br />
            simple & secure
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 400, maxWidth: 480 }}>
            Access your accounts, manage transactions, and get instant support with our intelligent banking assistant.
          </Typography>
        </Box>

        <Typography variant="body2" sx={{ opacity: 0.7, position: 'relative', zIndex: 1 }}>
          © 2025 SecureBank. All rights reserved.
        </Typography>
      </Box>

      {/* Right Panel - Login Form */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 3,
          background: '#e8eaf6',
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 440 }}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 3,
              background: 'white',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: '#1a1a1a' }}>
                Welcome back
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Sign in to continue to your account
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit}>
              <Box sx={{ mb: 2.5 }}>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#424242' }}>
                  Email
                </Typography>
                <TextField
                  fullWidth
                  required
                  id="email"
                  placeholder="Enter your email"
                  name="email"
                  autoComplete="email"
                  autoFocus
                  value={formData.Email}
                  onChange={(e) => handleInputChange('Email', e.target.value)}
                  disabled={isLoading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: 'text.secondary', fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              <Box sx={{ mb: 4 }}>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#424242' }}>
                  Password
                </Typography>
                <TextField
                  fullWidth
                  required
                  name="password"
                  placeholder="Enter your password"
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  autoComplete="current-password"
                  value={formData.Password}
                  onChange={(e) => handleInputChange('Password', e.target.value)}
                  disabled={isLoading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: 'text.secondary', fontSize: 20 }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          disabled={isLoading}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={isLoading}
                sx={{
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  borderRadius: 2,
                  background: '#42a5f5',
                  boxShadow: '0 4px 12px rgba(66, 165, 245, 0.4)',
                  '&:hover': {
                    background: '#2196f3',
                    boxShadow: '0 6px 16px rgba(66, 165, 245, 0.5)',
                  },
                  '&:disabled': {
                    background: '#e0e0e0',
                  },
                }}
              >
                {isLoading ? (
                  <>
                    <CircularProgress size={20} sx={{ mr: 1, color: 'white' }} />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>
            </Box>
          </Paper>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button
              variant="outlined"
              onClick={goToHome}
              startIcon={<Home />}
              sx={{
                color: '#42a5f5',
                borderColor: '#42a5f5',
                textTransform: 'none',
                fontWeight: 500,
                px: 3,
                '&:hover': {
                  background: 'rgba(66, 165, 245, 0.08)',
                  borderColor: '#2196f3',
                },
              }}
            >
              Back to Home
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;