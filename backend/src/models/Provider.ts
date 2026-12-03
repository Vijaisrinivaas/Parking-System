import mongoose, { Schema } from 'mongoose';

const providerSchema = new Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['COMPANY', 'PROPERTY_OWNER', 'APARTMENT', 'CONTRACTOR', 'INDIVIDUAL'], required: true },
  contactName: { type: String, required: true },
  contactPhone: { type: String, required: true },
  contactEmail: String,
  kycStatus: { type: String, enum: ['PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED'], default: 'PENDING' },
}, { timestamps: true });

export const Provider = (mongoose.models.Provider as mongoose.Model<any>) || mongoose.model<any>('Provider', providerSchema);
