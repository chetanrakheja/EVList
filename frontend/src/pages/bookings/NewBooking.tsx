export {};
import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, TextField, Button, Alert, CircularProgress } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { apiService } from '../../services/api';

const NewBooking: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const chargerId = params.get('chargerId') || '';

  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [duration, setDuration] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [charger, setCharger] = useState<any>(null);
  const [chargerLoading, setChargerLoading] = useState(true);

  useEffect(() => {
    async function fetchCharger() {
      if (!chargerId) return;
      try {
        setChargerLoading(true);
        const data = await apiService.getChargerById(chargerId);
        setCharger(data);
      } catch (err) {
        setCharger(null);
      } finally {
        setChargerLoading(false);
      }
    }
    fetchCharger();
  }, [chargerId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await apiService.createBooking({
        chargerId,
        startTime,
        endTime,
        duration: parseFloat(duration)
      });
      setSuccess(true);
      setTimeout(() => navigate('/bookings'), 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Book Charger
        </Typography>
        {chargerLoading ? (
          <CircularProgress />
        ) : charger ? (
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6">{charger.name}</Typography>
            <Typography variant="body2" color="text.secondary">{charger.location?.address}, {charger.location?.city}</Typography>
            <Typography variant="body2" color="text.secondary">Type: {charger.chargerType}, Power: {charger.powerOutput} kW</Typography>
            <Typography variant="body2" color="primary">₹{charger.pricePerHour}/hr</Typography>
          </Box>
        ) : null}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success ? (
          <Alert severity="success">Booking successful! Redirecting...</Alert>
        ) : (
          <form onSubmit={handleSubmit}>
            <TextField
              label="Start Time"
              type="datetime-local"
              value={startTime}
              onChange={e => setStartTime(e.target.value)}
              fullWidth
              sx={{ mb: 2 }}
              required
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="End Time"
              type="datetime-local"
              value={endTime}
              onChange={e => setEndTime(e.target.value)}
              fullWidth
              sx={{ mb: 2 }}
              required
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Duration (hours)"
              type="number"
              value={duration}
              onChange={e => setDuration(e.target.value)}
              fullWidth
              sx={{ mb: 2 }}
              required
              inputProps={{ min: 0.5, step: 0.1 }}
            />
            <Button type="submit" variant="contained" color="primary" disabled={loading} fullWidth>
              {loading ? <CircularProgress size={24} /> : 'Book Now'}
            </Button>
          </form>
        )}
      </Box>
    </Container>
  );
};

export default NewBooking;
export {};
