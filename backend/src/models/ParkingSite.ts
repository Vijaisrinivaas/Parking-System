
import mongoose, { Schema } from 'mongoose';

const parkingSiteSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    openingTime: {
      type: String,
      required: true,
    },
    closingTime: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'],
      default: 'INACTIVE',
    },
    description: String,
    providerId: {
      type: String,
      required: true,
      ref: 'Provider',
    },
    area: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    operatingModel: {
      type: String,
      enum: [
        'NETWORK_PARTNER',
        'MANAGED_PARTNER',
        'FULLY_MANAGED',
      ],
      required: true,
    },
    staffLimit: {
      type: Number,
      min: 0,
      default: null,
    },
    vehicleTypes: [
      {
        type: String,
        enum: ['TWO_WHEELER', 'CAR', 'SUV', 'EV'],
      },
    ],
    verificationStatus: {
      type: String,
      enum: [
        'PENDING',
        'UNDER_REVIEW',
        'APPROVED',
        'REJECTED',
        'SUSPENDED',
      ],
      default: 'PENDING',
    },
    submittedAt: Date,
  },
  { timestamps: true }
);

export const ParkingSite =
  mongoose.models.ParkingSite ||
  mongoose.model('ParkingSite', parkingSiteSchema);
