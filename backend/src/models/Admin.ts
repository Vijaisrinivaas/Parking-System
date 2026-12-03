import mongoose, { Schema } from 'mongoose';

const adminSchema = new Schema({
  id: { type: String, required: true, unique: true },
  userId: { type: String, ref: 'User', required: true },
  name: String,
  phone: String,
  email: String,
  assignedAreas: [String],
  assignedSiteIds: [String],
  status: { type: String, enum: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' },
}, { timestamps: true });

export const Admin = (mongoose.models.Admin as mongoose.Model<any>) || mongoose.model<any>('Admin', adminSchema);
