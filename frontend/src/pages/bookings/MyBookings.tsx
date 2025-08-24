import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Paper, CircularProgress, Alert, Chip, Button } from '@mui/material';
import { apiService } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const MyBookings: React.FC = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchBookings() {
      try {
        setLoading(true);
        const data = await apiService.getUserBookings();
  setBookings(Array.isArray(data) ? data : []);
      } catch (err: any) {
        setError(err.message || 'Failed to load bookings');
      } finally {
        setLoading(false);
      }
    }
    fetchBookings();
  }, []);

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

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          My Bookings
        </Typography>
        {bookings.length === 0 ? (
          <Typography variant="body1" color="text.secondary">
            You have no bookings yet.
          </Typography>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {bookings.map((booking) => (
              <Paper key={booking._id} sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                  {booking.charger?.name || 'Charger'}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {booking.charger?.location?.address}, {booking.charger?.location?.city}, {booking.charger?.location?.state}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                  <Chip label={booking.status} color={booking.status === 'completed' ? 'success' : booking.status === 'cancelled' ? 'error' : 'primary'} />
                  <Chip label={`₹${booking.totalPrice}`} />
                  <Chip label={booking.startTime ? `Start: ${new Date(booking.startTime).toLocaleString()}` : ''} />
                  <Chip label={booking.endTime ? `End: ${new Date(booking.endTime).toLocaleString()}` : ''} />
                </Box>
                <Button variant="outlined" onClick={() => navigate(`/chargers/${booking.charger?._id}`)}>
                  View Charger
                </Button>
              </Paper>
            ))}
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default MyBookings;
