/**
 * @swagger
 * /chargers:
 *   post:
 *     summary: Create a new charger (host only)
 *     tags:
 *       - Chargers
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               chargerType:
 *                 type: string
 *                 enum: [Type 1, Type 2, CCS, CHAdeMO, Tesla]
 *               powerOutput:
 *                 type: number
 *               connectorType:
 *                 type: string
 *               pricePerHour:
 *                 type: number
 *               location:
 *                 type: object
 *                 properties:
 *                   address:
 *                     type: string
 *                   city:
 *                     type: string
 *                   state:
 *                     type: string
 *                   zipCode:
 *                     type: string
 *                   country:
 *                     type: string
 *               operatingHours:
 *                 type: object
 *                 properties:
 *                   open:
 *                     type: string
 *                   close:
 *                     type: string
 *                   days:
 *                     type: array
 *                     items:
 *                       type: string
 *     responses:
 *       201:
 *         description: Charger created
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
/**
 * @swagger
 * /chargers:
 *   get:
 *     summary: Get all chargers
 *     tags:
 *       - Chargers
 *     responses:
 *       200:
 *         description: List of chargers
 */
/**
 * @swagger
 * /chargers/{id}:
 *   get:
 *     summary: Get charger by ID
 *     tags:
 *       - Chargers
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Charger details
 *       404:
 *         description: Charger not found
 */
/**
 * @swagger
 * /chargers/{id}:
 *   put:
 *     summary: Update charger (host only)
 *     tags:
 *       - Chargers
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
 *     responses:
 *       200:
 *         description: Charger updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Charger not found
 */
/**
 * @swagger
 * /chargers/{id}:
 *   delete:
 *     summary: Delete charger (host only)
 *     tags:
 *       - Chargers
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
 *         description: Charger deleted
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Charger not found
 */
import express from 'express';
import { body } from 'express-validator';
import { auth, requireRole } from '../middleware/auth';
import {
  createCharger,
  getChargers,
  getChargerById,
  updateCharger,
  deleteCharger
} from '../controllers/chargerController';

const router = express.Router();

// Validation middleware
const chargerValidation = [
  body('name').trim().notEmpty(),
  body('description').trim().notEmpty(),
  body('chargerType').isIn(['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla']),
  body('powerOutput').isFloat({ min: 0 }),
  body('connectorType').trim(),
  body('pricePerHour').isFloat({ min: 0 }),
  body('location.address').trim().notEmpty(),
  body('location.city').trim().notEmpty(),
  body('location.state').trim().notEmpty(),
  body('location.zipCode').trim().notEmpty(),
  body('location.country').trim(),
  // body('location.coordinates.lat').isFloat(),
  // body('location.coordinates.lng').isFloat(),
  body('operatingHours.open').trim().notEmpty(),
  body('operatingHours.close').trim().notEmpty(),
  body('operatingHours.days').isArray({ min: 1 })
];

// Routes
router.post('/', auth, requireRole(['host']), chargerValidation, createCharger);
router.get('/', getChargers);
router.get('/:id', getChargerById);
router.put('/:id', auth, requireRole(['host']), chargerValidation, updateCharger);
router.delete('/:id', auth, requireRole(['host']), deleteCharger);

export default router;
