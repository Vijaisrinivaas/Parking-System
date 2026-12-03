// ============================================================================
// Centralized Parking Types — Phase 4
// Re-exports existing Phase 3 types so nothing duplicates.
// New Phase 4 types (Approval, Provider, Pricing, OperatingModel) live here.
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

// Operating models from the blueprint
export type OperatingModel =
  | 'NETWORK_PARTNER'
  | 'MANAGED_PARTNER'
  | 'FULLY_MANAGED';

// Site approval workflow
export type ApprovalStatus =
  | 'PENDING'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'SUSPENDED';

// Provider = a company, owner, operator, or contractor listing parking
export interface ParkingProvider {
  id: string;
  name: string;
  type: 'COMPANY' | 'PROPERTY_OWNER' | 'APARTMENT' | 'CONTRACTOR' | 'INDIVIDUAL';
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  kycStatus: ProviderKycStatus;
  createdAt: string;
}

export type ProviderKycStatus = 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';

// Pricing rule per blueprint (site + vehicle + time band + day type)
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