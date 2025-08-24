import mongoose, { Document, Schema } from 'mongoose';

export interface ICharger extends Document {
  host: mongoose.Types.ObjectId;
  name: string;
  description: string;
  chargerType: 'Type 1' | 'Type 2' | 'CCS' | 'CHAdeMO' | 'Tesla';
  powerOutput: number; // in kW
  connectorType?: string;
  pricePerHour: number;
  pricePerKWh?: number;
  isAvailable: boolean;
  location: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    coordinates?: {
      lat?: number;
      lng?: number;
    };
  };
  photos: string[];
  amenities: string[];
  operatingHours: {
    open: string;
    close: string;
    days: string[];
  };
  rating: number;
  totalReviews: number;
  totalBookings: number;
  createdAt: Date;
  updatedAt: Date;
}

const chargerSchema = new Schema<ICharger>({
  host: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  chargerType: {
    type: String,
    enum: ['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla'],
    required: true
  },
  powerOutput: {
    type: Number,
    required: true,
    min: 0
  },
  connectorType: [{
    type: String,
    required: false
  }],
  pricePerHour: {
    type: Number,
    required: true,
    min: 0
  },
  pricePerKWh: {
    type: Number,
    min: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  location: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    country: { type: String, required: false },
    coordinates: {
      lat: { type: Number, required: false },
      lng: { type: Number, required: false }
    }
  },
  photos: [String],
  amenities: [String],
  operatingHours: {
    open: { type: String, required: true },
    close: { type: String, required: true },
    days: [{ type: String, required: true }]
  },
  rating: {
    type: Number,
    default: 0
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  totalBookings: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Create geospatial index for location-based queries
chargerSchema.index({ 'location.coordinates': '2dsphere' });

export default mongoose.model<ICharger>('Charger', chargerSchema);
