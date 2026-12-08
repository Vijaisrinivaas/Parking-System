// ============================================================================
// Centralized Parking Types — Phase 4
// ============================================================================

export type {
  VehicleType,
  SlotStatus,
  SiteStatus,
  ParkingSite,
  ParkingZone,
  ParkingSlot,
  CreateParkingSiteInput,
  UpdateParkingSiteInput,
  CreateParkingZoneInput,
  CreateParkingSlotInput,
  ParkingSiteStats,
} from '../features/parking/parkingTypes';

import type { VehicleType } from '../features/parking/parkingTypes';

export type OperatingModel =
  | 'NETWORK_PARTNER'
  | 'MANAGED_PARTNER'
  | 'FULLY_MANAGED';

export type ApprovalStatus =
  | 'PENDING'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'SUSPENDED';

export type ProviderKycStatus =
  | 'PENDING'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED';

export type ProviderStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export type ProviderType =
  | 'COMPANY'
  | 'PROPERTY_OWNER'
  | 'APARTMENT'
  | 'CONTRACTOR'
  | 'INDIVIDUAL';

// Full provider record (as returned by backend)
export interface ParkingProvider {
  id: string;
  name: string;
  type: ProviderType;
  ownerUserId?: string | null;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  kycStatus: ProviderKycStatus;
  status: ProviderStatus;
  createdAt: string;
  updatedAt?: string;
}

// Input for creating a provider (POST body)
export interface CreateProviderInput {
  name: string;
  type: ProviderType;
  ownerUserId?: string | null;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  kycStatus?: ProviderKycStatus;
  status?: ProviderStatus;
}

// Input for updating (PATCH body) — everything optional
export type UpdateProviderInput = Partial<CreateProviderInput>;

// Pricing
export type DayType = 'WEEKDAY' | 'WEEKEND' | 'HOLIDAY';
export type TimeBand = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT' | 'FULL_DAY';

export interface PricingRule {
  id: string;
  siteId: string;
  vehicleType: VehicleType;
  timeBand: TimeBand;
  dayType: DayType;
  hourlyRate: number;
  dailyRate?: number;
  monthlyRate?: number;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
}