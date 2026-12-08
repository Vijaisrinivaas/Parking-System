
import mongoose, { Schema } from 'mongoose';

const pricingRuleSchema = new Schema(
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
    vehicleType: {
      type: String,
      enum: ['TWO_WHEELER', 'CAR', 'SUV', 'EV'],
      required: true,
    },
    timeBand: {
      type: String,
      enum: [
        'MORNING',
        'AFTERNOON',
        'EVENING',
        'NIGHT',
        'FULL_DAY',
      ],
      required: true,
    },
    dayType: {
      type: String,
      enum: ['WEEKDAY', 'WEEKEND', 'HOLIDAY'],
      required: true,
    },
    hourlyRate: {
      type: Number,
      required: true,
      min: 0,
    },
    dailyRate: {
      type: Number,
      min: 0,
    },
    monthlyRate: {
      type: Number,
      min: 0,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'],
      default: 'ACTIVE',
    },
  },
  { timestamps: true }
);

export const PricingRule =
  mongoose.models.PricingRule ||
  mongoose.model('PricingRule', pricingRuleSchema);
