
import mongoose, { Schema } from 'mongoose';

const bookingSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    userId: {
      type: String,
      default: null,
      ref: 'User',
    },
    vehicleId: {
      type: String,
      default: null,
      ref: 'Vehicle',
    },
    siteId: {
      type: String,
      required: true,
      ref: 'ParkingSite',
    },
    slotId: {
      type: String,
      required: true,
      ref: 'ParkingSlot',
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
    bookingSource: {
      type: String,
      enum: ['ONLINE', 'OFFLINE'],
      required: true,
    },
    createdBy: {
      type: String,
      required: true,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: [
        'PENDING',
        'CONFIRMED',
        'ACTIVE',
        'COMPLETED',
        'CANCELLED',
        'NO_SHOW',
      ],
      default: 'PENDING',
    },
    paymentStatus: {
      type: String,
      enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED'],
      default: 'PENDING',
    },
    totalAmount: {
      type: Number,
      min: 0,
      default: 0,
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

// Useful for searching bookings by slot and time.
bookingSchema.index({
  slotId: 1,
  startTime: 1,
  endTime: 1,
  status: 1,
});

bookingSchema.index({
  siteId: 1,
  status: 1,
  bookingSource: 1,
});

bookingSchema.pre('validate', function () {
  if (this.endTime <= this.startTime) {
    throw new Error('Booking end time must be after start time');
  }
});

export const Booking =
  mongoose.models.Booking ||
  mongoose.model('Booking', bookingSchema);
