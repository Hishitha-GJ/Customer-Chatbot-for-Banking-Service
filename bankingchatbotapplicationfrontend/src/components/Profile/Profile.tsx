import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Button,
  Avatar,
  Grid,
  Divider,
  IconButton,
  CircularProgress
} from '@mui/material';
import { Person, Edit, Save, Cancel, PhotoCamera } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services/userService';
import { toast } from 'react-toastify';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [profileData, setProfileData] = useState({
    Name: user?.Name || '',
    Email: user?.Email || '',
    CustomerNo: user?.CustomerNo || '',
    ProfileImagePath: ''
  });

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'https://localhost:7181';

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const profile = await userService.getProfile();
      setProfileData({
        Name: profile.Name,
        Email: profile.Email,
        CustomerNo: profile.CustomerNo,
        ProfileImagePath: profile.ProfileImagePath || ''
      });
    } catch (error) {
      console.error('Failed to fetch profile');
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/gif'].includes(file.type)) {
      toast.error('Only JPG, PNG, and GIF images are allowed');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5MB');
      return;
    }

    setIsUploading(true);
    try {
      const result = await userService.uploadProfileImage(file);
      setProfileData({ ...profileData, ProfileImagePath: result.imagePath });
      toast.success('Profile image uploaded successfully');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteImage = async () => {
    setIsUploading(true);
    try {
      await userService.deleteProfileImage();
      setProfileData({ ...profileData, ProfileImagePath: '' });
      toast.success('Profile image deleted successfully');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to delete image');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await userService.updateProfile({ Name: profileData.Name });
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    fetchProfile();
    setIsEditing(false);
  };

  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="between" mb={3}>
          <Box display="flex" alignItems="center">
            <Person color="primary" sx={{ mr: 2 }} />
            <Typography variant="h5">Profile</Typography>
          </Box>
          {!isEditing ? (
            <IconButton onClick={() => setIsEditing(true)} color="primary">
              <Edit />
            </IconButton>
          ) : (
            <Box>
              <IconButton onClick={handleCancel} color="secondary">
                <Cancel />
              </IconButton>
              <IconButton onClick={handleSave} color="primary" disabled={isLoading}>
                {isLoading ? <CircularProgress size={20} /> : <Save />}
              </IconButton>
            </Box>
          )}
        </Box>

        <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
          <Box position="relative">
            <Avatar
              sx={{ width: 80, height: 80, mb: 2 }}
              src={profileData.ProfileImagePath ? `${API_BASE_URL}${profileData.ProfileImagePath}` : ''}
            >
              {profileData.Name.charAt(0)}
            </Avatar>
            {isEditing && (
              <>
                <IconButton
                  component="label"
                  sx={{
                    position: 'absolute',
                    bottom: 10,
                    right: -5,
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': { backgroundColor: 'primary.dark' },
                    width: 32,
                    height: 32
                  }}
                  disabled={isUploading}
                >
                  {isUploading ? <CircularProgress size={16} color="inherit" /> : <PhotoCamera sx={{ fontSize: 16 }} />}
                  <input
                    type="file"
                    hidden
                    accept="image/jpeg,image/jpg,image/png,image/gif"
                    onChange={handleImageUpload}
                  />
                </IconButton>
                {profileData.ProfileImagePath && (
                  <IconButton
                    onClick={handleDeleteImage}
                    sx={{
                      position: 'absolute',
                      bottom: 10,
                      left: -5,
                      backgroundColor: 'error.main',
                      color: 'white',
                      '&:hover': { backgroundColor: 'error.dark' },
                      width: 32,
                      height: 32
                    }}
                    disabled={isUploading}
                  >
                    <Cancel sx={{ fontSize: 16 }} />
                  </IconButton>
                )}
              </>
            )}
          </Box>
          <Typography variant="h6">{profileData.Name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.Role}
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Full Name"
              value={profileData.Name}
              onChange={(e) => setProfileData({...profileData, Name: e.target.value})}
              disabled={!isEditing}
              variant={isEditing ? "outlined" : "filled"}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Email"
              value={profileData.Email}
              disabled={true}
              variant="filled"
              helperText="Email cannot be changed"
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Customer Number"
              value={profileData.CustomerNo}
              disabled={true}
              variant="filled"
              helperText="Customer number is system generated"
            />
          </Grid>
        </Grid>

        {isEditing && (
          <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
            <Button variant="outlined" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              variant="contained" 
              onClick={handleSave}
              disabled={isLoading}
              startIcon={isLoading ? <CircularProgress size={20} /> : <Save />}
            >
              Save Changes
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default Profile;