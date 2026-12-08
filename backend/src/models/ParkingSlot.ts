
import mongoose, { Schema } from 'mongoose';

const parkingSlotSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    siteId: {
      type: String,
      required: true,
      ref: 'ParkingSite',
    },
    zoneId: {
      type: String,
      required: true,
      ref: 'ParkingZone',
    },
    code: {
      type: String,
      required: true,
    },
    vehicleType: {
      type: String,
      enum: ['TWO_WHEELER', 'CAR', 'SUV', 'EV'],
      required: true,
    },
    status: {
      type: String,
      enum: [
        'AVAILABLE',
        'OCCUPIED',
        'RESERVED',
        'BLOCKED',
        'MAINTENANCE',
      ],
      default: 'AVAILABLE',
    },
  },
  { timestamps: true }
);

export const ParkingSlot =
  mongoose.models.ParkingSlot ||
  mongoose.model('ParkingSlot', parkingSlotSchema);
