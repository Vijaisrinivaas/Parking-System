import type { Request, Response } from 'express';
import { z } from 'zod';
import { Provider } from '../models/Provider';
import { ApiError } from '../utils/ApiError';
import { serialize } from '../utils/serialize';

// ============================================================================
// Validation schemas
// ============================================================================

const providerTypeEnum = z.enum([
  'COMPANY',
  'PROPERTY_OWNER',
  'APARTMENT',
  'CONTRACTOR',
  'INDIVIDUAL',
]);

const kycStatusEnum = z.enum([
  'PENDING',
  'UNDER_REVIEW',
  'APPROVED',
  'REJECTED',
]);

const statusEnum = z.enum(['ACTIVE', 'INACTIVE', 'SUSPENDED']);

export const createProviderSchema = z.object({
  name: z.string().trim().min(1, 'Provider name is required'),
  type: providerTypeEnum,
  ownerUserId: z.string().trim().nullable().optional(),
  contactName: z.string().trim().min(1, 'Contact name is required'),
  contactPhone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, 'Contact phone must be 10 digits'),
  contactEmail: z
    .string()
    .trim()
    .email('Invalid contact email')
    .optional()
    .or(z.literal('')),
  kycStatus: kycStatusEnum.optional(),
  status: statusEnum.optional(),
});

export const updateProviderSchema = z.object({
  name: z.string().trim().min(1).optional(),
  type: providerTypeEnum.optional(),
  ownerUserId: z.string().trim().nullable().optional(),
  contactName: z.string().trim().min(1).optional(),
  contactPhone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, 'Contact phone must be 10 digits')
    .optional(),
  contactEmail: z
    .string()
    .trim()
    .email('Invalid contact email')
    .optional()
    .or(z.literal('')),
  kycStatus: kycStatusEnum.optional(),
  status: statusEnum.optional(),
});

export const providerKycSchema = z.object({
  kycStatus: kycStatusEnum,
});

// ============================================================================
// Controllers
// ============================================================================

/**
 * GET /api/providers
 * List all providers.
 */
export async function getProviders(_req: Request, res: Response) {
  const rows = await Provider.find().sort({ createdAt: -1 }).lean();
  res.json(rows.map((row) => serialize(row as any)));
}

/**
 * GET /api/providers/:id
 * Fetch one provider.
 */
export async function getProviderById(req: Request, res: Response) {
  const row = await Provider.findOne({ id: req.params.id } as any).lean();
  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Provider not found');
  res.json(serialize(row as any));
}

/**
 * POST /api/providers
 * Create a new provider.
 */
export async function createProvider(req: Request, res: Response) {
  const body = createProviderSchema.parse(req.body);

  const id = `provider-${Date.now()}`;

  const row = await Provider.create({
    id,
    name: body.name,
    type: body.type,
    ownerUserId: body.ownerUserId || null,
    contactName: body.contactName,
    contactPhone: body.contactPhone,
    contactEmail: body.contactEmail || undefined,
    kycStatus: body.kycStatus || 'PENDING',
    status: body.status || 'ACTIVE',
  });

  res.status(201).json(serialize(row.toObject() as any));
}

/**
 * PATCH /api/providers/:id
 * Update a provider's details (excluding KYC — that has its own endpoint).
 */
export async function updateProvider(req: Request, res: Response) {
  const parsed = updateProviderSchema.parse(req.body);

  // Build an update object explicitly, dropping `id` if the client sent it.
  // The schema already excludes `id`, so `parsed` has no `id` field — this
  // is safer than using `delete` on a typed object.
  const update = { ...parsed };

  const filter = { id: req.params.id } as any;

  const row = await Provider.findOneAndUpdate(
    filter,
    { $set: update },
    { new: true, runValidators: true } as any
  ).lean();

  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Provider not found');
  res.json(serialize(row as any));
}

/**
 * PATCH /api/providers/:id/kyc
 * Update only the KYC status.
 */
export async function updateProviderKyc(req: Request, res: Response) {
  const filter = { id: req.params.id } as any;
  const update = {
    kycStatus: req.body.kycStatus,
  };

  const row = await Provider.findOneAndUpdate(
    filter,
    { $set: update },
    { new: true, runValidators: true } as any
  ).lean();

  if (!row) throw new ApiError(404, 'NOT_FOUND', 'Provider not found');
  res.json(serialize(row as any));
}