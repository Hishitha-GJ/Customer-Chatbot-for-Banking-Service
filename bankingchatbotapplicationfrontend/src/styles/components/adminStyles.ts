import type { Theme } from '@mui/material/styles';

export const adminManagementStyles = (theme: Theme) => ({
  card: {
    elevation: 0,
    border: '1px solid',
    borderColor: theme.palette.divider,
    borderRadius: 2,
  },
  
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    mb: 2,
  },
  
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
  },
  
  headerIcon: {
    mr: 2,
  },
  
  searchBox: {
    mb: 2,
    display: 'flex',
    gap: 2,
  },
  
  searchField: {
    flexGrow: 1,
  },
  
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    p: 3,
  },
  
  tableContainer: {
    variant: 'outlined',
  },
  
  emptyState: {
    textAlign: 'center',
    py: 3,
  },
  
  statusChip: {
    size: 'small',
  },
  
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  
  userEmail: {
    variant: 'caption',
    color: 'text.secondary',
  },
});

export const dashboardStyles = (_theme: Theme) => ({
  container: {
    display: 'flex',
    minHeight: '100vh',
  },
  
  mainContent: {
    flexGrow: 1,
    bgcolor: '#f5f5f5',
  },
  
  appBar: {
    position: 'static',
    elevation: 0,
    bgcolor: 'white',
    color: 'text.primary',
  },
  
  toolbar: {
    px: 3,
  },
  
  title: {
    flexGrow: 1,
    fontWeight: 600,
  },
  
  logoutButton: {
    textTransform: 'none',
  },
  
  contentContainer: {
    py: 4,
  },
});

export const sidebarStyles = (_theme: Theme) => ({
  drawer: {
    width: 280,
    flexShrink: 0,
    '& .MuiDrawer-paper': {
      width: 280,
      boxSizing: 'border-box',
      bgcolor: '#f8f9fa',
      borderRight: '1px solid #e0e0e0',
    },
  },
  
  header: {
    p: 3,
  },
  
  title: {
    fontWeight: 600,
    color: '#1976d2',
  },
  
  menuList: {
    px: 2,
    py: 1,
  },
  
  menuItem: {
    mb: 0.5,
  },
  
  menuButton: {
    borderRadius: 2,
    '&.Mui-selected': {
      bgcolor: '#1976d2',
      color: 'white',
      '&:hover': {
        bgcolor: '#1565c0',
      },
      '& .MuiListItemIcon-root': {
        color: 'white',
      },
    },
  },
  
  menuIcon: {
    minWidth: 40,
  },
});