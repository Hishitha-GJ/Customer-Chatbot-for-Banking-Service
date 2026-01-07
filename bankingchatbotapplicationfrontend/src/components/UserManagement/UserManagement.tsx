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
  InputAdornment,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { People, Refresh, Search, Block, CheckCircle } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { adminService } from '../../services/adminService';
import { formatDate } from '../../utils/formatters';
import { useUserManagementStyles } from '../../styles/components/userManagementStyles';
import { toast } from 'react-toastify';
import type { UserDto } from '../../types/authTypes';

const UserManagement: React.FC = () => {
  const theme = useTheme();
  const styles = useUserManagementStyles(theme);
  const [users, setUsers] = useState<UserDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'active' | 'inactive'>('all');
  const [confirmDialog, setConfirmDialog] = useState<{open: boolean, userId: number, action: 'activate' | 'deactivate', userName: string}>(
    {open: false, userId: 0, action: 'activate', userName: ''}
  );

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      let data;
      switch (filterType) {
        case 'active':
          data = await adminService.getActiveUsers();
          break;
        case 'inactive':
          data = await adminService.getInactiveUsers();
          break;
        default:
          data = await adminService.getAllUsers();
      }
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch users');
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filterType]);

  const handleUserAction = async () => {
    try {
      if (confirmDialog.action === 'activate') {
        await adminService.activateUser(confirmDialog.userId);
        toast.success('User activated successfully');
      } else {
        await adminService.deactivateUser(confirmDialog.userId);
        toast.success('User deactivated successfully');
      }
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    } finally {
      setConfirmDialog({open: false, userId: 0, action: 'activate', userName: ''});
    }
  };

  const openConfirmDialog = (userId: number, action: 'activate' | 'deactivate', userName: string) => {
    setConfirmDialog({open: true, userId, action, userName});
  };

  const filteredUsers = users.filter(user => 
    user.Name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.Email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.CustomerNo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            <People color="primary" sx={styles.headerIcon} />
            <Typography variant="h5">User Management</Typography>
          </Box>
          <Button sx={styles.refreshButton} onClick={fetchUsers} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        <Box sx={styles.searchBox}>
          <TextField
            placeholder="Search users..."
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
          <FormControl sx={styles.filterControlSmall}>
            <InputLabel>Filter</InputLabel>
            <Select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | 'active' | 'inactive')}
              label="Filter"
            >
              <MenuItem value="all">All Users</MenuItem>
              <MenuItem value="active">Active Only</MenuItem>
              <MenuItem value="inactive">Inactive Only</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <TableContainer component={Paper} sx={styles.tableContainer}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Customer No</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.Id}>
                  <TableCell>{user.Name}</TableCell>
                  <TableCell>{user.Email}</TableCell>
                  <TableCell>{user.CustomerNo}</TableCell>
                  <TableCell>
                    <Chip 
                      label={user.Role} 
                      color={user.Role === 'Admin' ? 'secondary' : 'primary'}
                      sx={styles.roleChip}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={user.IsActive ? 'Active' : 'Inactive'} 
                      color={user.IsActive ? 'success' : 'error'}
                      sx={styles.statusChip}
                    />
                  </TableCell>
                  <TableCell>{formatDate(user.CreatedAt)}</TableCell>
                  <TableCell>
                    <Box sx={styles.actionButtons}>
                      {user.IsActive ? (
                        <IconButton 
                          sx={styles.actionButton}
                          color="error"
                          onClick={() => openConfirmDialog(user.Id, 'deactivate', user.Name)}
                          title="Deactivate User"
                        >
                          <Block />
                        </IconButton>
                      ) : (
                        <IconButton 
                          sx={styles.actionButton}
                          color="success"
                          onClick={() => openConfirmDialog(user.Id, 'activate', user.Name)}
                          title="Activate User"
                        >
                          <CheckCircle />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {filteredUsers.length === 0 && (
          <Box sx={styles.emptyState}>
            <Typography variant="body2" color="text.secondary">
              No users found
            </Typography>
          </Box>
        )}
      </CardContent>

      <Dialog open={confirmDialog.open} onClose={() => setConfirmDialog({...confirmDialog, open: false})}>
        <DialogTitle sx={styles.dialogTitle}>
          {confirmDialog.action === 'activate' ? 'Activate User' : 'Deactivate User'}
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to {confirmDialog.action} user "{confirmDialog.userName}"?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog({...confirmDialog, open: false})} sx={styles.dialogButton}>
            Cancel
          </Button>
          <Button 
            onClick={handleUserAction} 
            color={confirmDialog.action === 'activate' ? 'success' : 'error'}
            variant="contained"
            sx={styles.dialogButton}
          >
            {confirmDialog.action === 'activate' ? 'Activate' : 'Deactivate'}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default UserManagement;