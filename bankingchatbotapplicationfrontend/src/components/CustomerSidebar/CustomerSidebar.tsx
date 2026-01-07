import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Avatar,
  Divider,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Dashboard,
  Receipt,
  Person,
  AccountBalance,
  CreditCard,
  HelpOutline
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

interface CustomerSidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const menuItems = [
  { id: 'overview', label: 'Overview', icon: <Dashboard /> },
  { id: 'transactions', label: 'Transactions', icon: <Receipt /> },
  { id: 'cards', label: 'My Cards', icon: <CreditCard /> },
  { id: 'faq', label: 'FAQs', icon: <HelpOutline /> },
  { id: 'profile', label: 'Profile', icon: <Person /> }
];

const CustomerSidebar: React.FC<CustomerSidebarProps> = ({ activeView, onViewChange }) => {
  const { user } = useAuth();
  const theme = useTheme();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 280,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          bgcolor: 'white',
          borderRight: '1px solid',
          borderColor: 'divider',
          boxShadow: 2,
          pt: 3
        },
      }}
    >
      <Box sx={{ px: 3, py: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48, mr: 2 }}>
            <AccountBalance sx={{ fontSize: 28 }} />
          </Avatar>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '-0.5px' }}>
            SecureBank
          </Typography>
        </Box>
        
        <Box sx={{ 
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          borderRadius: 3,
          p: 2.5,
          boxShadow: 3,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <Box sx={{
            position: 'absolute',
            top: -20,
            right: -20,
            width: 80,
            height: 80,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.1)'
          }} />
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5, position: 'relative' }}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.25)', width: 44, height: 44, mr: 1.5, fontSize: '1.1rem', fontWeight: 700 }}>
              {user?.Name?.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="body1" sx={{ fontWeight: 700, color: 'white', lineHeight: 1.3 }}>
                {user?.Name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>
                Customer Account
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <Divider />

      <List sx={{ px: 2.5, py: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.id} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              selected={activeView === item.id}
              onClick={() => onViewChange(item.id)}
              sx={{
                borderRadius: 2.5,
                py: 1.5,
                transition: 'all 0.2s ease',
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'white',
                  boxShadow: 2,
                  '&:hover': {
                    bgcolor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'white'
                  }
                },
                '&:hover': {
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  transform: 'translateX(4px)',
                }
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: activeView === item.id ? 'white' : 'text.secondary', transition: 'transform 0.2s' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.label}
                slotProps={{
                  primary: {
                    fontSize: '0.95rem',
                    fontWeight: activeView === item.id ? 700 : 500
                  }
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default CustomerSidebar;
