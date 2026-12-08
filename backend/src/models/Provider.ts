
import mongoose, { Schema } from 'mongoose';

const providerSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: [
        'COMPANY',
        'PROPERTY_OWNER',
        'APARTMENT',
        'CONTRACTOR',
        'INDIVIDUAL',
      ],
      required: true,
    },
    ownerUserId: {
      type: String,
      default: null,
    },
    contactName: {
      type: String,
      required: true,
    },
    contactPhone: {
      type: String,
      required: true,
    },
    contactEmail: {
      type: String,
      lowercase: true,
      trim: true,
    },
    kycStatus: {
      type: String,
      enum: ['PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED'],
      default: 'PENDING',
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
      default: 'ACTIVE',
    },
  },
  { timestamps: true }
);

export const Provider =
  mongoose.models.Provider ||
  mongoose.model('Provider', providerSchema);
