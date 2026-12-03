import { apiGet, apiPatch } from './api';
import type { ParkingProvider } from '../types/parking';

export async function getProviders(): Promise<ParkingProvider[]> {
  return apiGet<ParkingProvider[]>('providers');
}

export async function getProviderById(id: string): Promise<ParkingProvider | null> {
  return apiGet<ParkingProvider>(`providers/${encodeURIComponent(id)}`);
}

export async function updateProviderKyc(
  id: string,
  kycStatus: ParkingProvider['kycStatus']
): Promise<ParkingProvider> {
  return apiPatch<ParkingProvider>(`providers/${encodeURIComponent(id)}/kyc`, { kycStatus });
}