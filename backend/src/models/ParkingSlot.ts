import mongoose, { Schema } from 'mongoose';

const slotSchema = new Schema({
  id: { type: String, required: true, unique: true },
  siteId: { type: String, ref: 'ParkingSite', required: true },
  zoneId: { type: String, ref: 'ParkingZone', required: true },
  code: { type: String, required: true },
  vehicleType: { type: String, enum: ['TWO_WHEELER', 'CAR', 'SUV', 'EV'], required: true },
  status: { type: String, enum: ['AVAILABLE', 'OCCUPIED', 'RESERVED', 'BLOCKED', 'MAINTENANCE'], default: 'AVAILABLE' },
}, { timestamps: true });

export const ParkingSlot = (mongoose.models.ParkingSlot as mongoose.Model<any>) || mongoose.model<any>('ParkingSlot', slotSchema);
