import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Container,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  // Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert
} from '@mui/material';

import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

type OperatingHours = {
  open: string;
  close: string;
  days: string[];
};

type Coordinates = {
  lat: string;
  lng: string;
};

type Location = {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  coordinates: Coordinates;
};

type FormData = {
  name: string;
  description: string;
  chargerType: string;
  powerOutput: string;
  connectorType: string;
  pricePerHour: string;
  pricePerKWh: string;
  location: Location;
  amenities: string[];
  operatingHours: OperatingHours;
};

const AddCharger: React.FC = () => {
  // Default map center (India)
  const defaultPosition: [number, number] = [20.5937, 78.9629];

  // Map marker position state
  const [markerPosition, setMarkerPosition] = useState<[number, number] | null>(null);

  // Map click handler component
  function LocationSelector() {
    useMapEvents({
      click(e) {
        setMarkerPosition([e.latlng.lat, e.latlng.lng]);
        setFormData(prev => ({
          ...prev,
          location: {
            ...prev.location,
            coordinates: {
              lat: e.latlng.lat.toString(),
              lng: e.latlng.lng.toString()
            }
          }
        }));
      }
    });
    return markerPosition ? <Marker position={markerPosition} /> : null;
  }
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    chargerType: '',
    powerOutput: '',
    connectorType: '',
    pricePerHour: '',
    pricePerKWh: '',
    location: {
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      coordinates: { lat: '', lng: '' }
    },
    amenities: [] as string[],
    operatingHours: {
      open: '09:00',
      close: '18:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    }
  });

  const handleInputChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.') as ['location' | 'operatingHours', string];

      if (parent === 'location') {
        setFormData(prev => ({
          ...prev,
          location: {
            ...prev.location,
            [child]: value
          }
        }));
        return;
      }

      if (parent === 'operatingHours') {
        setFormData(prev => ({
          ...prev,
          operatingHours: {
            ...prev.operatingHours,
            [child]: value
          }
        }));
        return;
      }

      // If you add more nested parents later, handle them here.
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_API_URL}/chargers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => navigate('/dashboard'), 2000);
      } else {
        throw new Error(data.message || 'Failed to create charger');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Container maxWidth="md">
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Alert severity="success" sx={{ mb: 2 }}>
            Charger created successfully! Redirecting to dashboard...
          </Alert>
        </Box>
      </Container>
    );
  }

  return (
  <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Add New Charger
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          List your EV charger and start earning money by helping other EV owners.
        </Typography>

        <Paper sx={{ p: 4 }}>
          <form onSubmit={handleSubmit}>
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Basic Information */}
              <Box>
                <Typography variant="h6" gutterBottom>
                  Basic Information
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  <TextField
                    sx={{ flex: '1 1 300px' }}
                    label="Charger Name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />

                  <FormControl sx={{ flex: '1 1 300px' }} required>
                    <InputLabel>Charger Type</InputLabel>
                    <Select
                      value={formData.chargerType}
                      label="Charger Type"
                      onChange={(e) => handleInputChange('chargerType', e.target.value)}
                    >
                      <MenuItem value="Type 1">Type 1</MenuItem>
                      <MenuItem value="Type 2">Type 2</MenuItem>
                      <MenuItem value="CCS">CCS</MenuItem>
                      <MenuItem value="CHAdeMO">CHAdeMO</MenuItem>
                      <MenuItem value="Tesla">Tesla</MenuItem>
                    </Select>
                  </FormControl>
                </Box>

                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  <TextField
                    sx={{ flex: '1 1 300px' }}
                    label="Power Output (kW)"
                    type="number"
                    value={formData.powerOutput}
                    onChange={(e) => handleInputChange('powerOutput', e.target.value)}
                    required
                  />

                  <TextField
                    sx={{ flex: '1 1 300px' }}
                    label="Price per Hour (₹)"
                    type="number"
                    value={formData.pricePerHour}
                    onChange={(e) => handleInputChange('pricePerHour', e.target.value)}
                    required
                  />
                </Box>

                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  required
                />
              </Box>

              {/* Location */}
              <Box>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                  Location
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                  fullWidth
                  label="Street Address"
                  value={formData.location.address}
                  onChange={(e) => handleInputChange('location.address', e.target.value)}
                  required
                />

                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  <TextField
                    sx={{ flex: '1 1 200px' }}
                    label="City"
                    value={formData.location.city}
                    onChange={(e) => handleInputChange('location.city', e.target.value)}
                    required
                  />

                  <TextField
                    sx={{ flex: '1 1 200px' }}
                    label="State"
                    value={formData.location.state}
                    onChange={(e) => handleInputChange('location.state', e.target.value)}
                    required
                  />

                  <TextField
                    sx={{ flex: '1 1 200px' }}
                    label="ZIP Code"
                    value={formData.location.zipCode}
                    onChange={(e) => handleInputChange('location.zipCode', e.target.value)}
                    required
                  />
                </Box>

                {/* Map for selecting coordinates */}
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Select Location on Map
                  </Typography>
                  <MapContainer center={defaultPosition} zoom={5} style={{ height: '300px', width: '100%' }}>
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution="&copy; OpenStreetMap contributors"
                    />
                    <LocationSelector />
                  </MapContainer>
                  <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                    <TextField
                      label="Latitude"
                      value={formData.location.coordinates.lat}
                      onChange={(e) => handleInputChange('location.coordinates.lat', e.target.value)}
                      sx={{ flex: '1 1 200px' }}
                      required
                    />
                    <TextField
                      label="Longitude"
                      value={formData.location.coordinates.lng}
                      onChange={(e) => handleInputChange('location.coordinates.lng', e.target.value)}
                      sx={{ flex: '1 1 200px' }}
                      required
                    />
                  </Box>
                </Box>
              </Box>

              {/* Operating Hours */}
              <Box>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                  Operating Hours
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <TextField
                  sx={{ flex: '1 1 300px' }}
                  label="Open Time"
                  type="time"
                  value={formData.operatingHours.open}
                  onChange={(e) => handleInputChange('operatingHours.open', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />

                <TextField
                  sx={{ flex: '1 1 300px' }}
                  label="Close Time"
                  type="time"
                  value={formData.operatingHours.close}
                  onChange={(e) => handleInputChange('operatingHours.close', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Box>

              {/* Submit Button */}
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/dashboard')}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                >
                  {loading ? 'Creating...' : 'Create Charger'}
                </Button>
              </Box>
            </Box>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default AddCharger;