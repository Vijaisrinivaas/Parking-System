export interface Admin {
  id: string;
  userId: string;
  assignedAreas: string[];
  assignedSiteIds: string[];
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
}
