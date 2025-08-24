import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, TextField, Button, CircularProgress, Alert } from '@mui/material';
import { apiService } from '../services/api';

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        setLoading(true);
        const data = await apiService.getProfile();
        setProfile(data);
        setFormData(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      await apiService.updateProfile(formData);
      setProfile(formData);
    } catch (err: any) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      </Container>
    );
  }

  if (!profile) return null;

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, maxWidth: 500 }}>
        <Typography variant="h4" gutterBottom>
          Profile
        </Typography>
        <TextField
          label="First Name"
          value={formData.firstName || ''}
          onChange={e => handleInputChange('firstName', e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Last Name"
          value={formData.lastName || ''}
          onChange={e => handleInputChange('lastName', e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Email"
          value={formData.email || ''}
          disabled
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Phone"
          value={formData.phone || ''}
          onChange={e => handleInputChange('phone', e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="User Type"
          value={formData.userType ? String(formData.userType).toUpperCase() : ''}
          disabled
          fullWidth
          sx={{ mb: 2 }}
        />
        {/* <TextField
          label="Verified"
          value={formData.isVerified ? 'Yes' : 'No'}
          disabled
          fullWidth
          sx={{ mb: 2 }}
        /> */}
        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Button variant="contained" color="primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Profile;
