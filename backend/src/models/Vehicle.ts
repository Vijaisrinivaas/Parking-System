
import mongoose, { Schema } from 'mongoose';

const vehicleSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    userId: {
      type: String,
      required: true,
      ref: 'User',
    },
    vehicleNumber: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
    vehicleType: {
      type: String,
      enum: ['TWO_WHEELER', 'CAR', 'SUV', 'EV'],
      required: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    model: {
      type: String,
      trim: true,
    },
    color: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'],
      default: 'ACTIVE',
    },
  },
  { timestamps: true }
);

vehicleSchema.index(
  { userId: 1, vehicleNumber: 1 },
  { unique: true }
);

export const Vehicle =
  mongoose.models.Vehicle ||
  mongoose.model('Vehicle', vehicleSchema);
