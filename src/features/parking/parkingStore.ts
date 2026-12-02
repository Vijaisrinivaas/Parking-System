// ============================================================================
// Parking Store — DEV ONLY in-memory store
// Replace with real backend later. UI never imports this directly —
// it goes through parkingService.
// ============================================================================

import type { ParkingSite, ParkingZone, ParkingSlot } from './parkingTypes';

export const devStore: {
  sites: ParkingSite[];
  zones: ParkingZone[];
  slots: ParkingSlot[];
} = {
  sites: [
    {
      id: 'site-1',
      name: 'Tidel Park Parking',
      address: 'Tidel Park, CSIR Road, Taramani, Chennai',
      latitude: 12.9858,
      longitude: 80.2442,
      openingTime: '06:00',
      closingTime: '23:00',
      status: 'ACTIVE',
      description: 'Covered multi-level parking at Tidel Park.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'site-2',
      name: 'RMZ Millenia Parking',
      address: 'RMZ Millenia, OMR, Perungudi, Chennai',
      latitude: 12.9647,
      longitude: 80.2446,
      openingTime: '07:00',
      closingTime: '22:00',
      status: 'ACTIVE',
      description: 'Open-air parking at RMZ Millenia Business Park.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  zones: [
    { id: 'zone-1', siteId: 'site-1', name: 'Zone A', vehicleType: 'CAR' },
    { id: 'zone-2', siteId: 'site-1', name: 'Zone B', vehicleType: 'TWO_WHEELER' },
  ],
  slots: [
    { id: 'slot-1', siteId: 'site-1', zoneId: 'zone-1', code: 'A01', vehicleType: 'CAR', status: 'AVAILABLE', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'slot-2', siteId: 'site-1', zoneId: 'zone-1', code: 'A02', vehicleType: 'CAR', status: 'AVAILABLE', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'slot-3', siteId: 'site-1', zoneId: 'zone-1', code: 'A03', vehicleType: 'CAR', status: 'OCCUPIED',  createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'slot-4', siteId: 'site-1', zoneId: 'zone-2', code: 'B01', vehicleType: 'TWO_WHEELER', status: 'AVAILABLE', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'slot-5', siteId: 'site-1', zoneId: 'zone-2', code: 'B02', vehicleType: 'TWO_WHEELER', status: 'RESERVED',  createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ],
};

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}