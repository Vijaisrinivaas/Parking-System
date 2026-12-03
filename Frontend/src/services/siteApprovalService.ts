import { apiGet, apiPatch } from './api';
import type { ApprovalStatus } from '../types/parking';
import type { ParkingSite } from '../features/parking/parkingTypes';

export async function getPendingSites(): Promise<ParkingSite[]> {
  return apiGet<ParkingSite[]>('sites/pending');
}

export async function getAllSites(): Promise<ParkingSite[]> {
  return apiGet<ParkingSite[]>('sites');
}

export async function setSiteVerification(
  siteId: string,
  status: ApprovalStatus
): Promise<ParkingSite> {
  return apiPatch<ParkingSite>(`sites/${encodeURIComponent(siteId)}/verify`, { status });
}