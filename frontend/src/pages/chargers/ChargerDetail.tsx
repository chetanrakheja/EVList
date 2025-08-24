import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Paper, Button, Chip, CircularProgress, Alert } from '@mui/material';
import TextField from '@mui/material/TextField';
import { useParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { apiService } from '../../services/api';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

const ChargerDetail: React.FC = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  // const [duration, setDuration] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [charger, setCharger] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCharger() {
      try {
        setLoading(true);
        const data = await apiService.getChargerById(id!);
        setCharger(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load charger details');
      } finally {
        setLoading(false);
      }
    }
    fetchCharger();
  }, [id]);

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

  if (!charger) return null;

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          {charger.name}
        </Typography>
        <Paper sx={{ p: 4, mb: 4 }}>
          <Typography variant="h6" gutterBottom>Description</Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            {charger.description}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
            <Chip label={charger.chargerType} />
            <Chip label={`${charger.powerOutput} kW`} />
            <Chip label={`₹${charger.pricePerHour}/hr`} color="primary" />
            <Chip label={charger.isAvailable ? 'Available' : 'Unavailable'} color={charger.isAvailable ? 'success' : 'default'} />
          </Box>
          <Typography variant="subtitle1" gutterBottom>Location</Typography>
          <Typography variant="body2" color="text.secondary">
            {charger.location.address}, {charger.location.city}, {charger.location.state}, {charger.location.country} {charger.location.zipCode}
          </Typography>
          <Box sx={{ mt: 2, height: '300px', width: '100%' }}>
            <MapContainer
              center={[Number(charger.location.coordinates.lat), Number(charger.location.coordinates.lng)]}
              zoom={15}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <Marker position={[Number(charger.location.coordinates.lat), Number(charger.location.coordinates.lng)]}>
                <Popup>
                  {charger.name}
                </Popup>
              </Marker>
            </MapContainer>
          </Box>
          <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
            <Button variant="contained" color="primary" onClick={() => setBookingOpen(true)}>
              Book Now
            </Button>
            <Button variant="outlined" onClick={() => navigate(-1)}>
              Back
            </Button>
          </Box>
          <Dialog open={bookingOpen} onClose={() => setBookingOpen(false)}>
            <DialogTitle>Book Charger</DialogTitle>
            <DialogContent>
              {bookingError && <Alert severity="error" sx={{ mb: 2 }}>{bookingError}</Alert>}
              {bookingSuccess ? (
                <Alert severity="success">Booking successful!</Alert>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                  <TextField
                    label="Start Time"
                    type="datetime-local"
                    value={startTime}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStartTime(e.target.value)}
                    fullWidth
                    required
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    label="End Time"
                    type="datetime-local"
                    value={endTime}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEndTime(e.target.value)}
                    fullWidth
                    required
                    InputLabelProps={{ shrink: true }}
                  />
                  {/* Duration is now auto-calculated from start and end time */}
                </Box>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setBookingOpen(false)} disabled={bookingLoading}>Cancel</Button>
              <Button
                onClick={async () => {
                  setBookingLoading(true);
                  setBookingError(null);
                  try {
                    // Calculate duration in hours
                    const start = new Date(startTime);
                    const end = new Date(endTime);
                    const durationHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                    if (isNaN(durationHours) || durationHours <= 0) {
                      setBookingError('End time must be after start time.');
                      setBookingLoading(false);
                      return;
                    }
                    await apiService.createBooking({
                      chargerId: charger._id,
                      startTime,
                      endTime,
                      duration: durationHours
                    });
                    setBookingSuccess(true);
                    setTimeout(() => {
                      setBookingOpen(false);
                      setBookingSuccess(false);
                      setStartTime('');
                      setEndTime('');
                    }, 1500);
                  } catch (err: any) {
                    setBookingError(err.message || 'Failed to create booking');
                  } finally {
                    setBookingLoading(false);
                  }
                }}
                variant="contained"
                color="primary"
                disabled={bookingLoading || bookingSuccess}
              >
                {bookingLoading ? <CircularProgress size={20} /> : 'Book Now'}
              </Button>
            </DialogActions>
          </Dialog>
        </Paper>
      </Box>
    </Container>
  );
};

export default ChargerDetail;
