import type { Request, Response } from 'express';
import { z } from 'zod';
import { Admin } from '../models/Admin';
import { ApiError } from '../utils/ApiError';
import { serialize } from '../utils/serialize';

export const adminCreateSchema = z.object({
  name: z.string().min(1), phone: z.string().min(10), email: z.string().email().optional(),
  assignedAreas: z.array(z.string()), assignedSiteIds: z.array(z.string()),
});
export const adminUpdateSchema = adminCreateSchema.partial();
export const adminStatusSchema = z.object({ status: z.enum(['ACTIVE', 'INACTIVE']) });

export async function getAdmins(_req: Request, res: Response) {
  const rows = await Admin.find().lean();
  res.json(rows.map((row) => serialize(row as any)));
}
export async function getAdminById(req: Request, res: Response) {
  const row = await Admin.findOne({ id: req.params.id }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Admin not found');
  res.json(serialize(row as any));
}
export async function createAdmin(req: Request, res: Response) {
  const body = req.body;
  const id = `admin-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const row = await Admin.create({ id, userId: body.phone, name: body.name, phone: body.phone, email: body.email, assignedAreas: body.assignedAreas, assignedSiteIds: body.assignedSiteIds, status: 'ACTIVE' });
  res.status(201).json(serialize(row.toObject()));
}
export async function updateAdmin(req: Request, res: Response) {
  const row = await Admin.findOneAndUpdate({ id: req.params.id }, req.body, { new: true, runValidators: true }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Admin not found');
  res.json(serialize(row as any));
}
export async function setAdminStatus(req: Request, res: Response) {
  const row = await Admin.findOneAndUpdate({ id: req.params.id }, { status: req.body.status }, { new: true, runValidators: true }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Admin not found');
  res.json(serialize(row as any));
}
