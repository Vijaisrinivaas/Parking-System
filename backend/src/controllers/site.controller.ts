import type { Request, Response } from 'express';
import { z } from 'zod';
import { ParkingSite } from '../models/ParkingSite';
import { ApiError } from '../utils/ApiError';
import { serialize } from '../utils/serialize';
import { verifyAccessToken } from '../services/token.service';

const vehicleEnum = z.enum(['TWO_WHEELER', 'CAR', 'SUV', 'EV']);
export const siteCreateSchema = z.object({
  name: z.string().min(1), address: z.string().min(1), latitude: z.number(), longitude: z.number(),
  openingTime: z.string(), closingTime: z.string(), status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
  description: z.string().optional(), providerId: z.string(), area: z.string(), city: z.string(),
  operatingModel: z.enum(['NETWORK_PARTNER', 'MANAGED_PARTNER', 'FULLY_MANAGED']),
  vehicleTypes: z.array(vehicleEnum),
});
export const siteUpdateSchema = siteCreateSchema.partial();
export const siteStatusSchema = z.object({ status: z.enum(['ACTIVE', 'INACTIVE']) });
export const siteVerifySchema = z.object({ status: z.enum(['PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'SUSPENDED']) });

function caller(req: Request): { role: 'SUPER_ADMIN' | 'ADMIN' | 'DRIVER' } | null {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return null;
  try { return verifyAccessToken(header.slice(7)) as any; } catch { return null; }
}

export async function getAllSites(req: Request, res: Response) {
  const user = caller(req);
  const filter = user && (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN')
    ? {}
    : { status: 'ACTIVE', verificationStatus: 'APPROVED' };
  res.json((await ParkingSite.find(filter).lean()).map((row) => serialize(row as any)));
}
export async function getPendingSites(_req: Request, res: Response) {
  res.json((await ParkingSite.find({ verificationStatus: { $in: ['PENDING', 'UNDER_REVIEW'] } }).lean()).map((row) => serialize(row as any)));
}
export async function getSiteById(req: Request, res: Response) {
  const row = await ParkingSite.findOne({ id: req.params.id }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Site not found');
  res.json(serialize(row as any));
}
export async function createSite(req: Request, res: Response) {
  const id = `site-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const row = await ParkingSite.create({ id, ...req.body, verificationStatus: 'PENDING', submittedAt: new Date() });
  res.status(201).json(serialize(row.toObject()));
}
export async function updateSite(req: Request, res: Response) {
  const row = await ParkingSite.findOneAndUpdate({ id: req.params.id }, req.body, { new: true, runValidators: true }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Site not found');
  res.json(serialize(row as any));
}
export async function setSiteStatus(req: Request, res: Response) {
  const row = await ParkingSite.findOneAndUpdate({ id: req.params.id }, { status: req.body.status }, { new: true, runValidators: true }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Site not found');
  res.json(serialize(row as any));
}
export async function setSiteVerification(req: Request, res: Response) {
  const row = await ParkingSite.findOneAndUpdate({ id: req.params.id }, { verificationStatus: req.body.status }, { new: true, runValidators: true }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Site not found');
  res.json(serialize(row as any));
}
