import type { Request, Response } from 'express';
import { z } from 'zod';
import { Provider } from '../models/Provider';
import { ApiError } from '../utils/ApiError';
import { serialize } from '../utils/serialize';

export const providerKycSchema = z.object({ kycStatus: z.enum(['PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED']) });
export async function getProviders(_req: Request, res: Response) {
  res.json((await Provider.find().lean()).map((row) => serialize(row as any)));
}
export async function getProviderById(req: Request, res: Response) {
  const row = await Provider.findOne({ id: req.params.id }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Provider not found');
  res.json(serialize(row as any));
}
export async function updateProviderKyc(req: Request, res: Response) {
  const row = await Provider.findOneAndUpdate({ id: req.params.id }, { kycStatus: req.body.kycStatus }, { new: true, runValidators: true }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Provider not found');
  res.json(serialize(row as any));
}
