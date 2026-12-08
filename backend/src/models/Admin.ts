
import mongoose, { Schema } from 'mongoose';

const adminSchema = new Schema(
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
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    assignedAreas: {
      type: [String],
      default: [],
    },
    assignedSiteIds: {
      type: [String],
      default: [],
    },
    permissions: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'],
      default: 'ACTIVE',
    },
  },
  { timestamps: true }
);

export const Admin =
  mongoose.models.Admin ||
  mongoose.model('Admin', adminSchema);
