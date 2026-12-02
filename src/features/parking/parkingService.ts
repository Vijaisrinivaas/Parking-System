// ============================================================================
// Parking Service — V-Accel Parking Network
// Transport boundary. UI never touches devStore directly.
// Phase 3: dev store. Later: replace each function body with real API calls.
// ============================================================================

import { devStore, makeId } from './parkingStore';
import type {
  CreateParkingSiteInput,
  CreateParkingSlotInput,
  CreateParkingZoneInput,
  ParkingSite,
  ParkingSiteStats,
  ParkingSlot,
  ParkingZone,
  SlotStatus,
  UpdateParkingSiteInput,
} from './parkingTypes';

// ── Sites ───────────────────────────────────────────────────────────

export async function getParkingSites(): Promise<ParkingSite[]> {
  return [...devStore.sites].sort(
    (a, b) => a.name.localeCompare(b.name)
  );
}

export async function getParkingSiteById(id: string): Promise<ParkingSite | null> {
  return devStore.sites.find((s) => s.id === id) ?? null;
}

export async function createParkingSite(
  input: CreateParkingSiteInput
): Promise<ParkingSite> {
  const now = new Date().toISOString();
  const site: ParkingSite = {
    id: makeId('site'),
    ...input,
    createdAt: now,
    updatedAt: now,
  };
  devStore.sites.push(site);
  return site;
}

export async function updateParkingSite(
  id: string,
  input: UpdateParkingSiteInput
): Promise<ParkingSite> {
  const idx = devStore.sites.findIndex((s) => s.id === id);
  if (idx === -1) throw new Error('Site not found');
  const next = {
    ...devStore.sites[idx],
    ...input,
    updatedAt: new Date().toISOString(),
  };
  devStore.sites[idx] = next;
  return next;
}

export async function setParkingSiteStatus(
  id: string,
  status: 'ACTIVE' | 'INACTIVE'
): Promise<ParkingSite> {
  return updateParkingSite(id, { status });
}

// ── Zones ───────────────────────────────────────────────────────────

export async function getZonesBySite(siteId: string): Promise<ParkingZone[]> {
  return devStore.zones.filter((z) => z.siteId === siteId);
}

export async function createParkingZone(
  input: CreateParkingZoneInput
): Promise<ParkingZone> {
  const zone: ParkingZone = { id: makeId('zone'), ...input };
  devStore.zones.push(zone);
  return zone;
}

// ── Slots ───────────────────────────────────────────────────────────

export async function getParkingSlots(siteId: string): Promise<ParkingSlot[]> {
  return devStore.slots.filter((s) => s.siteId === siteId);
}

export async function getParkingSlotById(id: string): Promise<ParkingSlot | null> {
  return devStore.slots.find((s) => s.id === id) ?? null;
}

export async function createParkingSlot(
  input: CreateParkingSlotInput
): Promise<ParkingSlot> {
  const now = new Date().toISOString();
  const slot: ParkingSlot = {
    id: makeId('slot'),
    status: input.status ?? 'AVAILABLE',
    createdAt: now,
    updatedAt: now,
    ...input,
  };
  devStore.slots.push(slot);
  return slot;
}

export async function updateSlotStatus(
  id: string,
  status: SlotStatus
): Promise<ParkingSlot> {
  const idx = devStore.slots.findIndex((s) => s.id === id);
  if (idx === -1) throw new Error('Slot not found');
  devStore.slots[idx] = {
    ...devStore.slots[idx],
    status,
    updatedAt: new Date().toISOString(),
  };
  return devStore.slots[idx];
}

// ── Stats ───────────────────────────────────────────────────────────

export async function getParkingStats(): Promise<ParkingSiteStats> {
  const sites = devStore.sites;
  const slots = devStore.slots;
  return {
    totalSites: sites.length,
    activeSites: sites.filter((s) => s.status === 'ACTIVE').length,
    totalSlots: slots.length,
    availableSlots: slots.filter((s) => s.status === 'AVAILABLE').length,
    occupiedSlots: slots.filter((s) => s.status === 'OCCUPIED').length,
    reservedSlots: slots.filter((s) => s.status === 'RESERVED').length,
    maintenanceSlots: slots.filter((s) => s.status === 'MAINTENANCE').length,
  };
}