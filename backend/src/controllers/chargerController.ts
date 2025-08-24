import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import Charger from '../models/Charger';

// @desc    Create new charger
// @route   POST /api/chargers
// @access  Private (Hosts only)
export const createCharger = async (req: Request, res: Response) => {
  try {
    console.log("/api/chargers" , req.body)
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log("/api/chargers got validation errors",errors)
      return res.status(400).json({ errors: errors.array() });
    }

    const chargerData = {
      ...req.body,
      host: (req as any).user._id
    };

    const charger = await Charger.create(chargerData);
    res.status(201).json(charger);
  } catch (error) {
    console.error('Create charger error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all chargers with filters
// @route   GET /api/chargers
// @access  Public
export const getChargers = async (req: Request, res: Response) => {
  try {
    const {
      lat,
      lng,
      radius = 10, // Default 10km radius
      chargerType,
      priceMin,
      priceMax,
      available
    } = req.query;

    let filter: any = {};

    // Location-based filtering
    if (lat && lng) {
      filter['location.coordinates'] = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng as string), parseFloat(lat as string)]
          },
          $maxDistance: parseFloat(radius as string) * 1000 // Convert km to meters
        }
      };
    }

    // Charger type filter
    if (chargerType) {
      filter.chargerType = chargerType;
    }

    // Price range filter
    if (priceMin || priceMax) {
      filter.pricePerHour = {};
      if (priceMin) filter.pricePerHour.$gte = parseFloat(priceMin as string);
      if (priceMax) filter.pricePerHour.$lte = parseFloat(priceMax as string);
    }

    // Availability filter
    if (available === 'true') {
      filter.isAvailable = true;
    }

    const chargers = await Charger.find(filter)
      .populate('host', 'firstName lastName rating')
      .sort({ rating: -1, totalBookings: -1 });

    res.json(chargers);
  } catch (error) {
    console.error('Get chargers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get charger by ID
// @route   GET /api/chargers/:id
// @access  Public
export const getChargerById = async (req: Request, res: Response) => {
  try {
    const charger = await Charger.findById(req.params.id)
      .populate('host', 'firstName lastName rating totalReviews');

    if (!charger) {
      return res.status(404).json({ message: 'Charger not found' });
    }

    res.json(charger);
  } catch (error) {
    console.error('Get charger error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update charger
// @route   PUT /api/chargers/:id
// @access  Private (Host only)
export const updateCharger = async (req: Request, res: Response) => {
  try {
    const charger = await Charger.findById(req.params.id);

    if (!charger) {
      return res.status(404).json({ message: 'Charger not found' });
    }

    // Check if user owns the charger
    if (charger.host.toString() !== (req as any).user._id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedCharger = await Charger.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedCharger);
  } catch (error) {
    console.error('Update charger error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete charger
// @route   DELETE /api/chargers/:id
// @access  Private (Host only)
export const deleteCharger = async (req: Request, res: Response) => {
  try {
    const charger = await Charger.findById(req.params.id);

    if (!charger) {
      return res.status(404).json({ message: 'Charger not found' });
    }

    // Check if user owns the charger
    if (charger.host.toString() !== (req as any).user._id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await charger.deleteOne();
    res.json({ message: 'Charger removed' });
  } catch (error) {
    console.error('Delete charger error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
