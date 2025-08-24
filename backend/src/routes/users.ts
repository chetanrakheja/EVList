/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users (admin only)
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 *       401:
 *         description: Unauthorized
 */
/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User details
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 */
import express from 'express';
import { auth, requireRole } from '../middleware/auth';

const router = express.Router();

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private (Admin only)
router.get('/', auth, requireRole(['admin']), async (req, res) => {
  try {
    // Implementation for admin to get all users
    res.json({ message: 'Get all users - Admin only' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    // Implementation to get user by ID
    res.json({ message: 'Get user by ID' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
