// ============================================================================
// Parking Types — V-Accel Parking Network
// Centralized types for parking sites, zones, slots.
// These mirror the future backend/database schema.
// ============================================================================

export type VehicleType = 'TWO_WHEELER' | 'CAR' | 'SUV' | 'EV';

export type SlotStatus = 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'BLOCKED' | 'MAINTENANCE';

export type SiteStatus = 'ACTIVE' | 'INACTIVE';

export interface ParkingSite {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  openingTime: string; // "HH:MM" 24h
  closingTime: string; // "HH:MM" 24h
  status: SiteStatus;
  description?: string;
  verificationStatus?: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
  providerId?: string;
  area?: string;
  city?: string;
  operatingModel?: 'NETWORK_PARTNER' | 'MANAGED_PARTNER' | 'FULLY_MANAGED';
  vehicleTypes?: VehicleType[];
  submittedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ParkingZone {
  id: string;
  siteId: string;
  name: string;         // "Zone A"
  vehicleType: VehicleType;
}

export interface ParkingSlot {
  id: string;
  siteId: string;
  zoneId: string;
  code: string;         // "A01"
  vehicleType: VehicleType;
  status: SlotStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateParkingSiteInput {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  openingTime: string;
  closingTime: string;
  status: SiteStatus;
  description?: string;
  providerId: string;
  area: string;
  city: string;
  operatingModel: 'NETWORK_PARTNER' | 'MANAGED_PARTNER' | 'FULLY_MANAGED';
  vehicleTypes: VehicleType[];
}

export type UpdateParkingSiteInput = Partial<CreateParkingSiteInput>;

export interface CreateParkingZoneInput {
  siteId: string;
  name: string;
  vehicleType: VehicleType;
}

export interface CreateParkingSlotInput {
  siteId: string;
  zoneId: string;
  code: string;
  vehicleType: VehicleType;
  status?: SlotStatus;
}

export interface ParkingSiteStats {
  totalSites: number;
  activeSites: number;
  totalSlots: number;
  availableSlots: number;
  occupiedSlots: number;
  reservedSlots: number;
  maintenanceSlots: number;
}