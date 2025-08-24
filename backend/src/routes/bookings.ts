/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Create a new booking
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               chargerId:
 *                 type: string
 *               startTime:
 *                 type: string
 *                 format: date-time
 *               endTime:
 *                 type: string
 *                 format: date-time
 *               duration:
 *                 type: number
 *     responses:
 *       201:
 *         description: Booking created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Get user bookings
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user bookings
 *       401:
 *         description: Unauthorized
 */
/**
 * @swagger
 * /bookings/host:
 *   get:
 *     summary: Get host bookings
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of host bookings
 *       401:
 *         description: Unauthorized
 */
/**
 * @swagger
 * /bookings/{id}/status:
 *   put:
 *     summary: Update booking status
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, confirmed, in-progress, completed, cancelled]
 *     responses:
 *       200:
 *         description: Booking status updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Booking not found
 */
import express from 'express';
import { body } from 'express-validator';
import { auth, requireRole } from '../middleware/auth';
import {
  createBooking,
  getUserBookings,
  getHostBookings,
  updateBookingStatus
} from '../controllers/bookingController';

const router = express.Router();

// Validation middleware
const bookingValidation = [
  body('chargerId').isMongoId(),
  body('startTime').isISO8601(),
  body('endTime').isISO8601(),
  body('duration').isFloat({ min: 0.5 })
];

const statusValidation = [
  body('status').isIn(['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'])
];

// Routes
router.post('/', auth, bookingValidation, createBooking);
router.get('/', auth, getUserBookings);
router.get('/host', auth, requireRole(['host']), getHostBookings);
router.put('/:id/status', auth, statusValidation, updateBookingStatus);

export default router;
