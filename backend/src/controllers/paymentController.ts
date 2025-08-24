import { Request, Response } from 'express';
import Booking from '../models/Booking';
import { razorpay } from '../config/razorpay';

// @desc    Verify payment
// @route   POST /api/payments/verify
// @access  Private
export const verifyPayment = async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Verify payment signature
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const crypto = require('crypto');
    const signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(text)
      .digest('hex');

    if (signature !== razorpay_signature) {
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    // Update booking payment status
    const booking = await Booking.findOne({ razorpayOrderId: razorpay_order_id });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.paymentStatus = 'completed';
    booking.razorpayPaymentId = razorpay_payment_id;
    await booking.save();

    res.json({ message: 'Payment verified successfully', booking });
  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get payment details
// @route   GET /api/payments/:bookingId
// @access  Private
export const getPaymentDetails = async (req: Request, res: Response) => {
  try {
    const booking = await Booking.findById(req.params.bookingId)
      .populate('charger', 'name')
      .populate('user', 'firstName lastName');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check authorization
    if (booking.user._id.toString() !== (req as any).user._id && 
        booking.host.toString() !== (req as any).user._id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    res.json({
      booking,
      payment: {
        orderId: booking.razorpayOrderId,
        paymentId: booking.razorpayPaymentId,
        status: booking.paymentStatus,
        amount: booking.totalAmount
      }
    });
  } catch (error) {
    console.error('Get payment details error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
