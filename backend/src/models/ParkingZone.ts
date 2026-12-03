import mongoose, { Schema } from 'mongoose';

const zoneSchema = new Schema({
  id: { type: String, required: true, unique: true },
  siteId: { type: String, ref: 'ParkingSite', required: true },
  name: { type: String, required: true },
  vehicleType: { type: String, enum: ['TWO_WHEELER', 'CAR', 'SUV', 'EV'], required: true },
}, { timestamps: true });

export const ParkingZone = (mongoose.models.ParkingZone as mongoose.Model<any>) || mongoose.model<any>('ParkingZone', zoneSchema);
