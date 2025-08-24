import React, { useState } from 'react';
import { Box, Button, Typography, Alert, Paper } from '@mui/material';
import apiService from '../services/api';

const ConnectionTest: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const testConnection = async () => {
    setStatus('testing');
    setMessage('Testing connection...');

    try {
      const health = await apiService.healthCheck();
      setStatus('success');
      setMessage(`✅ Backend is connected! Status: ${health.status}`);
    } catch (error) {
      setStatus('error');
      setMessage(`❌ Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const testAuth = async () => {
    setStatus('testing');
    setMessage('Testing authentication...');

    try {
      // Try to login with dummy credentials
      const result = await apiService.login('host@gmail.com', 'Chetan@123');
      setStatus('success');
      setMessage(`✅ Authentication working! User: ${result.firstName} ${result.lastName}`);
    } catch (error) {
      setStatus('error');
      setMessage(`❌ Authentication failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const testChargers = async () => {
    setStatus('testing');
    setMessage('Testing chargers API...');

    try {
      const chargers = await apiService.getChargers();
      setStatus('success');
      setMessage(`✅ Chargers API working! Found ${chargers.length} chargers`);
    } catch (error) {
      setStatus('error');
      setMessage(`❌ Chargers API failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  return (
    <Paper sx={{ p: 3, m: 2 }}>
      <Typography variant="h6" gutterBottom>
        Frontend-Backend Connection Test
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
        <Button 
          variant="outlined" 
          onClick={testConnection}
          disabled={status === 'testing'}
        >
          Test Connection
        </Button>
        
        <Button 
          variant="outlined" 
          onClick={testAuth}
          disabled={status === 'testing'}
        >
          Test Auth
        </Button>
        
        <Button 
          variant="outlined" 
          onClick={testChargers}
          disabled={status === 'testing'}
        >
          Test Chargers
        </Button>
      </Box>

      {status !== 'idle' && (
        <Alert 
          severity={status === 'success' ? 'success' : status === 'error' ? 'error' : 'info'}
          sx={{ mt: 2 }}
        >
          {message}
        </Alert>
      )}

      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Make sure your backend is running on port 5001 and MongoDB is connected.
      </Typography>
    </Paper>
  );
};

export default ConnectionTest;
