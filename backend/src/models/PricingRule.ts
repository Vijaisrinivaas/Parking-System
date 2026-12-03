import mongoose, { Schema } from 'mongoose';

const pricingSchema = new Schema({
  id: { type: String, required: true, unique: true },
  siteId: { type: String, ref: 'ParkingSite', required: true },
  vehicleType: { type: String, enum: ['TWO_WHEELER', 'CAR', 'SUV', 'EV'], required: true },
  timeBand: { type: String, enum: ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT', 'FULL_DAY'], required: true },
  dayType: { type: String, enum: ['WEEKDAY', 'WEEKEND', 'HOLIDAY'], required: true },
  hourlyRate: { type: Number, required: true },
  dailyRate: Number,
  monthlyRate: Number,
  status: { type: String, enum: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' },
}, { timestamps: true });

export const PricingRule = (mongoose.models.PricingRule as mongoose.Model<any>) || mongoose.model<any>('PricingRule', pricingSchema);
