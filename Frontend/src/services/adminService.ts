import { apiGet, apiPatch, apiPost } from './api';
import type { Admin, CreateAdminInput } from '../types/admin';

export async function getAdmins(): Promise<Admin[]> {
  return apiGet<Admin[]>('admins');
}

export async function getAdminById(id: string): Promise<Admin | null> {
  return apiGet<Admin>(`admins/${encodeURIComponent(id)}`);
}

export async function createAdmin(input: CreateAdminInput): Promise<Admin> {
  return apiPost<Admin>('admins', input);
}

export async function updateAdmin(id: string, patch: Partial<Admin>): Promise<Admin> {
  return apiPatch<Admin>(`admins/${encodeURIComponent(id)}`, patch);
}

export async function setAdminStatus(
  id: string,
  status: 'ACTIVE' | 'INACTIVE'
): Promise<Admin> {
  return apiPatch<Admin>(`admins/${encodeURIComponent(id)}/status`, { status });
}