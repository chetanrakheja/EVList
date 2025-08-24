import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  // Grid,
  Card,
  CardContent,
  CardMedia,
  Rating,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Button,
  Paper
} from '@mui/material';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useCharger } from '../../contexts/ChargerContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import L from 'leaflet';
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const ChargerList: React.FC = () => {
  const { chargers, loading, filters, setFilters, clearFilters } = useCharger();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const handleFilterChange = (key: string, value: any) => {
    setFilters({ [key]: value });
  };

  const handleChargerClick = (chargerId: string) => {
    navigate(`/chargers/${chargerId}`);
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="h6">Loading chargers...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Find EV Chargers
        </Typography>

        {/* Filters */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'center' }}>
              <TextField
                sx={{ flex: '1 1 250px' }}
                label="Location"
                placeholder="Enter city or address"
                value={filters.lat ? 'Location set' : ''}
                onClick={() => {
                  // Get user location
                  if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                      (position) => {
                        setFilters({
                          lat: position.coords.latitude,
                          lng: position.coords.longitude
                        });
                      },
                      (error) => console.error('Error getting location:', error)
                    );
                  }
                }}
              />
              <FormControl sx={{ flex: '1 1 200px' }}>
                <InputLabel>Charger Type</InputLabel>
                <Select
                  value={filters.chargerType || ''}
                  onChange={(e) => handleFilterChange('chargerType', e.target.value)}
                >
                  <MenuItem value="">All Types</MenuItem>
                  <MenuItem value="Type 1">Type 1</MenuItem>
                  <MenuItem value="Type 2">Type 2</MenuItem>
                  <MenuItem value="CCS">CCS</MenuItem>
                  <MenuItem value="CHAdeMO">CHAdeMO</MenuItem>
                  <MenuItem value="Tesla">Tesla</MenuItem>
                </Select>
              </FormControl>
              <Box sx={{ flex: '1 1 200px' }}>
                <Typography gutterBottom>Price Range (₹/hr)</Typography>
                <Slider
                  value={[Number(filters.priceMin) || 0, Number(filters.priceMax) || 500]}
                  onChange={(_, value) => {
                    setFilters({
                      priceMin: (value as number[])[0].toString(),
                      priceMax: (value as number[])[1].toString()
                    });
                  }}
                  valueLabelDisplay="auto"
                  min={0}
                  max={500}
                />
              </Box>
              <FormControl sx={{ flex: '1 1 200px' }}>
                <InputLabel>Radius (km)</InputLabel>
                <Select
                  value={filters.radius}
                  onChange={(e) => handleFilterChange('radius', e.target.value)}
                >
                  <MenuItem value={5}>5 km</MenuItem>
                  <MenuItem value={10}>10 km</MenuItem>
                  <MenuItem value={25}>25 km</MenuItem>
                  <MenuItem value={50}>50 km</MenuItem>
                </Select>
              </FormControl>
              <Box sx={{ flex: '1 1 300px', display: 'flex', gap: 1 }}>
                <Button
                  variant="outlined"
                  onClick={clearFilters}
                >
                  Clear Filters
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
                >
                  {viewMode === 'list' ? 'Show Map' : 'Show List'}
                </Button>
              </Box>
            </Box>
          </Box>
        </Paper>

        {/* Results */}
        {viewMode === 'list' ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              {chargers.map((charger) => (
                <Box key={charger._id} sx={{ flex: '1 1 350px', maxWidth: '400px' }}>
                  <Card 
                    sx={{ cursor: 'pointer', height: '100%' }}
                    onClick={() => handleChargerClick(charger._id)}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image="/default-charger.jpg"
                      alt={charger.name}
                    />
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        {charger.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {charger.description}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="h6" color="primary">
                          ₹{charger.pricePerHour}/hr
                        </Typography>
                        <Rating value={0} readOnly size="small" />
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        <Chip label={charger.chargerType} size="small" />
                        <Chip label={`${charger.powerOutput}kW`} size="small" />
                        {charger.isAvailable && (
                          <Chip label="Available" color="success" size="small" />
                        )}
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {charger.location.city}, {charger.location.state}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>
          </Box>
        ) : (
          <Box sx={{ height: '600px', width: '100%' }}>
            <MapContainer
              center={[20.5937, 78.9629]} // India center
              zoom={5}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              {chargers.map((charger) => (
                <Marker
                  key={charger._id}
                  position={[charger.location.coordinates.lat, charger.location.coordinates.lng]}
                >
                  <Popup>
                    <Box>
                      <Typography variant="h6">{charger.name}</Typography>
                      <Typography variant="body2">₹{charger.pricePerHour}/hr</Typography>
                      <Button
                        size="small"
                        onClick={() => handleChargerClick(charger._id)}
                      >
                        View Details
                      </Button>
                    </Box>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </Box>
        )}

        {chargers.length === 0 && !loading && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No chargers found in your area
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your filters or expanding your search radius
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default ChargerList;
