import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

interface AdminRow {
  id: string;
  name: string;
  phone: string;
  status: 'Active' | 'Inactive';
  role: 'ADMIN';
}

const SAMPLE_ADMINS: AdminRow[] = [
  { id: '1', name: 'Admin One', phone: '9876500011', status: 'Active', role: 'ADMIN' },
  { id: '2', name: 'Admin Two', phone: '9876500022', status: 'Active', role: 'ADMIN' },
  { id: '3', name: 'Admin Three', phone: '9876500033', status: 'Inactive', role: 'ADMIN' },
];

const AdminManagement: React.FC = () => {
  const [admins] = useState<AdminRow[]>(SAMPLE_ADMINS);

  return (
    <DashboardLayout title="Admin Management">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <Badge variant="warning">SUPER ADMIN</Badge>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            Manage Administrators
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Create, activate, or deactivate Admin accounts. Backend wiring
            comes in a later phase.
          </p>
        </div>
        <Button>+ Create Admin</Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">
                  Name
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">
                  Phone
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">
                  Role
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">
                  Status
                </th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {admins.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {a.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{a.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{a.role}</td>
                  <td className="px-6 py-4">
                    <Badge variant={a.status === 'Active' ? 'success' : 'default'}>
                      {a.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Button variant="ghost" size="sm">View</Button>
                    <Button variant="outline" size="sm">
                      {a.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="mt-4 text-xs text-gray-400">
        These are sample rows for UI purposes only. Real data will come from the backend.
      </p>
    </DashboardLayout>
  );
};

export default AdminManagement;