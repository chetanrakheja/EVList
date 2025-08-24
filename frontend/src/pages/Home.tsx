import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import ConnectionTest from '../components/ConnectionTest';

const Home: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to EVList
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Find and book EV chargers near you, or list your own charger to earn money.
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Button component={Link} to="/chargers" variant="contained" size="large" sx={{ mr: 2 }}>
            Find Chargers
          </Button>
          <Button component={Link} to="/register" variant="outlined" size="large">
            Get Started
          </Button>
        </Box>
      </Box>

      {/* Connection Test Component - Remove this after testing */}
      <ConnectionTest />
    </Container>
  );
};

export default Home;
