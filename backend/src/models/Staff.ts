
import mongoose, { Schema } from 'mongoose';

const staffSchema = new Schema(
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
      unique: true,
    },
    providerId: {
      type: String,
      default: null,
      ref: 'Provider',
    },
    assignedSiteIds: {
      type: [String],
      default: [],
    },
    employmentType: {
      type: String,
      enum: ['PROVIDER_EMPLOYEE', 'V_ACCEL_EMPLOYEE'],
      required: true,
    },
    designation: {
      type: String,
      default: 'PARKING_ATTENDANT',
    },
    permissions: {
      type: [String],
      default: [
        'VIEW_BOOKINGS',
        'VIEW_SLOTS',
        'MANAGE_SLOTS',
        'CREATE_OFFLINE_BOOKING',
      ],
    },
    shift: {
      type: String,
      enum: ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT', 'ROTATIONAL'],
      default: 'ROTATIONAL',
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
      default: 'ACTIVE',
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const Staff =
  mongoose.models.Staff ||
  mongoose.model('Staff', staffSchema);
