import type { Request, Response } from 'express';
import { z } from 'zod';
import { PricingRule } from '../models/PricingRule';
import { Admin } from '../models/Admin';
import { ApiError } from '../utils/ApiError';
import { serialize } from '../utils/serialize';

export const pricingCreateSchema = z.object({
  siteId: z.string(), vehicleType: z.enum(['TWO_WHEELER', 'CAR', 'SUV', 'EV']),
  timeBand: z.enum(['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT', 'FULL_DAY']),
  dayType: z.enum(['WEEKDAY', 'WEEKEND', 'HOLIDAY']), hourlyRate: z.number().nonnegative(),
  dailyRate: z.number().nonnegative().optional(), monthlyRate: z.number().nonnegative().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
});
export const pricingUpdateSchema = pricingCreateSchema.partial();

export async function getPricing(req: Request, res: Response) {
  let filter: Record<string, unknown> = {};
  if (req.user?.role === 'ADMIN') {
    const admin = await Admin.findOne({ $or: [{ userId: req.user.id }, { phone: req.user.id }] }).lean();
    if (admin?.assignedSiteIds?.length) filter = { siteId: { $in: admin.assignedSiteIds } };
    else filter = { siteId: { $in: [] } };
  }
  if (req.user?.role === 'DRIVER') {
    filter = { status: 'ACTIVE' };
  }
  res.json((await PricingRule.find(filter).lean()).map((row) => serialize(row as any)));
}
export async function createPricing(req: Request, res: Response) {
  const id = `pr-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const row = await PricingRule.create({ id, ...req.body });
  res.status(201).json(serialize(row.toObject()));
}
export async function updatePricing(req: Request, res: Response) {
  const row = await PricingRule.findOneAndUpdate({ id: req.params.id }, req.body, { new: true, runValidators: true }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Pricing rule not found');
  res.json(serialize(row as any));
}
