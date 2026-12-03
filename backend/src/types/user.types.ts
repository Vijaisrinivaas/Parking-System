export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'DRIVER';

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: Role;
  createdAt?: string;
  updatedAt?: string;
}
