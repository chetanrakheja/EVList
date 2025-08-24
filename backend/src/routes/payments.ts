import express from 'express';
import { auth } from '../middleware/auth';
import {
  verifyPayment,
  getPaymentDetails
} from '../controllers/paymentController';

const router = express.Router();

// Routes
router.post('/verify', auth, verifyPayment);
router.get('/:bookingId', auth, getPaymentDetails);

export default router;
