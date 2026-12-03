// ============================================================================
// Admin Types — Phase 4
// ============================================================================

export interface Admin {
  id: string;
  name: string;
  phone: string;
  email?: string;
  status: 'ACTIVE' | 'INACTIVE';
  assignedAreas: string[]; // e.g. ['Taramani', 'Perungudi']
  assignedSiteIds: string[]; // optional explicit site scope
  createdAt: string;
}

export interface CreateAdminInput {
  name: string;
  phone: string;
  email?: string;
  assignedAreas: string[];
  assignedSiteIds: string[];
}