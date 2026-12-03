import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  email: String,
  role: { type: String, enum: ['SUPER_ADMIN', 'ADMIN', 'DRIVER'], required: true },
}, { timestamps: true });

export const User = (mongoose.models.User as mongoose.Model<any>) || mongoose.model<any>('User', userSchema);
