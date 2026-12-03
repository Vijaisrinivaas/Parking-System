import type { Request, Response } from 'express';
import { z } from 'zod';
import { ParkingZone } from '../models/ParkingZone';
import { ParkingSlot } from '../models/ParkingSlot';
import { ApiError } from '../utils/ApiError';
import { serialize } from '../utils/serialize';

export const zoneCreateSchema = z.object({
  siteId: z.string(), name: z.string().min(1),
  vehicleType: z.enum(['TWO_WHEELER', 'CAR', 'SUV', 'EV']),
});
export const slotCreateSchema = z.object({
  zoneId: z.string(), code: z.string().min(1),
  vehicleType: z.enum(['TWO_WHEELER', 'CAR', 'SUV', 'EV']),
  status: z.enum(['AVAILABLE', 'OCCUPIED', 'RESERVED', 'BLOCKED', 'MAINTENANCE']).optional(),
});
export const slotStatusSchema = z.object({ status: z.enum(['AVAILABLE', 'OCCUPIED', 'RESERVED', 'BLOCKED', 'MAINTENANCE']) });

export async function getZones(req: Request, res: Response) {
  res.json((await ParkingZone.find({ siteId: req.params.siteId }).lean()).map((row) => serialize(row as any)));
}
export async function createZone(req: Request, res: Response) {
  const id = `zone-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const row = await ParkingZone.create({ id, ...req.body });
  res.status(201).json(serialize(row.toObject()));
}
export async function getSlots(req: Request, res: Response) {
  res.json((await ParkingSlot.find({ siteId: req.params.siteId }).lean()).map((row) => serialize(row as any)));
}
export async function getSlotById(req: Request, res: Response) {
  const row = await ParkingSlot.findOne({ id: req.params.id }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Slot not found');
  res.json(serialize(row as any));
}
export async function createSlot(req: Request, res: Response) {
  const id = `slot-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const row = await ParkingSlot.create({ id, siteId: req.params.siteId, ...req.body });
  res.status(201).json(serialize(row.toObject()));
}
export async function setSlotStatus(req: Request, res: Response) {
  const row = await ParkingSlot.findOneAndUpdate({ id: req.params.id }, { status: req.body.status }, { new: true, runValidators: true }).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Slot not found');
  res.json(serialize(row as any));
}
