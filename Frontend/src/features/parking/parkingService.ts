import { ApiError, apiGet, apiPatch, apiPost } from '../../services/api';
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
  const sites = await apiGet<ParkingSite[]>('sites');
  return sites.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getParkingSiteById(id: string): Promise<ParkingSite | null> {
  try {
    return await apiGet<ParkingSite>(`sites/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function createParkingSite(
  input: CreateParkingSiteInput
): Promise<ParkingSite> {
  return apiPost<ParkingSite>('sites', input);
}

export async function updateParkingSite(
  id: string,
  input: UpdateParkingSiteInput
): Promise<ParkingSite> {
  return apiPatch<ParkingSite>(`sites/${encodeURIComponent(id)}`, input);
}

export async function setParkingSiteStatus(
  id: string,
  status: 'ACTIVE' | 'INACTIVE'
): Promise<ParkingSite> {
  return apiPatch<ParkingSite>(`sites/${encodeURIComponent(id)}/status`, { status });
}

// ── Zones ───────────────────────────────────────────────────────────

export async function getZonesBySite(siteId: string): Promise<ParkingZone[]> {
  return apiGet<ParkingZone[]>(`sites/${encodeURIComponent(siteId)}/zones`);
}

export async function createParkingZone(
  input: CreateParkingZoneInput
): Promise<ParkingZone> {
  return apiPost<ParkingZone>('zones', input);
}

// ── Slots ───────────────────────────────────────────────────────────

export async function getParkingSlots(siteId: string): Promise<ParkingSlot[]> {
  return apiGet<ParkingSlot[]>(`sites/${encodeURIComponent(siteId)}/slots`);
}

export async function getParkingSlotById(id: string): Promise<ParkingSlot | null> {
  try {
    return await apiGet<ParkingSlot>(`slots/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function createParkingSlot(
  input: CreateParkingSlotInput
): Promise<ParkingSlot> {
  const { siteId, ...payload } = input;
  return apiPost<ParkingSlot>(`sites/${encodeURIComponent(siteId)}/slots`, payload);
}

export async function updateSlotStatus(
  id: string,
  status: SlotStatus
): Promise<ParkingSlot> {
  return apiPatch<ParkingSlot>(`slots/${encodeURIComponent(id)}/status`, { status });
}

// ── Stats ───────────────────────────────────────────────────────────

export async function getParkingStats(): Promise<ParkingSiteStats> {
  const sites = await getParkingSites();
  const slotGroups = await Promise.all(sites.map((site) => getParkingSlots(site.id)));
  const slots = slotGroups.flat();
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