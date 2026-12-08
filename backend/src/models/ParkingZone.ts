
import mongoose, { Schema } from 'mongoose';

const parkingZoneSchema = new Schema(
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
    name: {
      type: String,
      required: true,
    },
    vehicleType: {
      type: String,
      enum: ['TWO_WHEELER', 'CAR', 'SUV', 'EV'],
      required: true,
    },
  },
  { timestamps: true }
);

export const ParkingZone =
  mongoose.models.ParkingZone ||
  mongoose.model('ParkingZone', parkingZoneSchema);
