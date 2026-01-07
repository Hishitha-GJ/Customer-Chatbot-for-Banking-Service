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
  Divider,
  Avatar
} from '@mui/material';
import {
  Dashboard,
  People,
  AccountBalance,
  Assessment,
  Security,
  Settings,
  Support,
  Notifications
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  open: boolean;
}

const iconMap = {
  Dashboard: <Dashboard />,
  People: <People />,
  AccountBalance: <AccountBalance />,
  Assessment: <Assessment />,
  Security: <Security />,
  Settings: <Settings />,
  Support: <Support />,
  Notifications: <Notifications />
};

const Sidebar: React.FC<SidebarProps> = ({ open }) => {
  const { user } = useAuth();

  const menuItems = [
    { text: 'Dashboard', icon: 'Dashboard', path: '/admin-dashboard' },
    { text: 'User Management', icon: 'People', path: '/admin/users' },
    { text: 'Accounts', icon: 'AccountBalance', path: '/admin/accounts' },
    { text: 'Reports', icon: 'Assessment', path: '/admin/reports' },
    { text: 'Security', icon: 'Security', path: '/admin/security' },
    { text: 'Notifications', icon: 'Notifications', path: '/admin/notifications' },
    { text: 'Settings', icon: 'Settings', path: '/admin/settings' },
    { text: 'Support', icon: 'Support', path: '/admin/support' }
  ];

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: 280,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          bgcolor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider'
        },
      }}
    >
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
            {user?.Name?.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {user?.Name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Administrator
            </Typography>
          </Box>
        </Box>
      </Box>
      
      <Divider />
      
      <List sx={{ px: 2, py: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: 2,
                '&:hover': {
                  bgcolor: 'action.hover'
                }
              }}
            >
              <ListItemIcon sx={{ color: 'text.secondary' }}>
                {iconMap[item.icon as keyof typeof iconMap]}
              </ListItemIcon>
              <ListItemText 
                primary={item.text}
                slotProps={{
                  primary: {
                    fontSize: '0.875rem',
                    fontWeight: 500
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

export default Sidebar;