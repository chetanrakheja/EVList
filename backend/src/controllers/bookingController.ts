import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import Booking from '../models/Booking';
import Charger from '../models/Charger';
// import { razorpay } from '../config/razorpay';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req: Request, res: Response) => {
  try {
    console.log("/api/bookings req",req)
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { chargerId, startTime, endTime, duration } = req.body;

    // Check if charger exists and is available
    const charger = await Charger.findById(chargerId);
    if (!charger) {
      return res.status(404).json({ message: 'Charger not found' });
    }

    if (!charger.isAvailable) {
      return res.status(400).json({ message: 'Charger is not available' });
    }

    // Calculate amounts
    const totalAmount = charger.pricePerHour * duration;
    const commission = totalAmount * 0.15; // 15% commission
    const hostAmount = totalAmount - commission;

    // Create Razorpay order
    // if (!razorpay) {
    //   return res.status(500).json({ message: 'Payment service not configured' });
    // }

    // const razorpayOrder = await razorpay.orders.create({
    //   amount: Math.round(totalAmount * 100), // Convert to paise
    //   currency: 'INR',
    //   receipt: `booking_${Date.now()}`
    // });

    // Create booking
    const booking = await Booking.create({
      user: (req as any).user._id,
      charger: chargerId,
      host: charger.host,
      startTime,
      endTime,
      duration,
      totalAmount,
      commission,
      hostAmount,
      // razorpayOrderId: razorpayOrder.id
    });

    res.status(201).json({
      booking,
      // razorpayOrder: {
      //   id: razorpayOrder.id,
      //   amount: razorpayOrder.amount,
      //   currency: razorpayOrder.currency
      // }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
export const getUserBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await Booking.find({ user: (req as any).user._id })
      .populate('charger', 'name location photos')
      .populate('host', 'firstName lastName')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get host bookings
// @route   GET /api/bookings/host
// @access  Private (Hosts only)
export const getHostBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await Booking.find({ host: (req as any).user._id })
      .populate('charger', 'name location')
      .populate('user', 'firstName lastName')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error('Get host bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private
export const updateBookingStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check authorization
    if (booking.user.toString() !== (req as any).user._id && 
        booking.host.toString() !== (req as any).user._id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    booking.status = status;
    const updatedBooking = await booking.save();

    res.json(updatedBooking);
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
