import { apiGet, apiPost, apiPatch } from './api';
import type {
  CreateProviderInput,
  ParkingProvider,
  ProviderKycStatus,
  UpdateProviderInput,
} from '../types/parking';

const BASE = 'providers';

export async function getProviders(): Promise<ParkingProvider[]> {
  return apiGet<ParkingProvider[]>(BASE);
}

export async function getProviderById(id: string): Promise<ParkingProvider | null> {
  return apiGet<ParkingProvider>(`${BASE}/${encodeURIComponent(id)}`);
}

export async function createProvider(
  input: CreateProviderInput
): Promise<ParkingProvider> {
  return apiPost<ParkingProvider>(BASE, input);
}

export async function updateProvider(
  id: string,
  input: UpdateProviderInput
): Promise<ParkingProvider> {
  return apiPatch<ParkingProvider>(`${BASE}/${encodeURIComponent(id)}`, input);
}

export async function updateProviderKyc(
  id: string,
  kycStatus: ProviderKycStatus
): Promise<ParkingProvider> {
  return apiPatch<ParkingProvider>(
    `${BASE}/${encodeURIComponent(id)}/kyc`,
    { kycStatus }
  );
}