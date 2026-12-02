import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useAuth } from '../auth/useAuth';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Parking Locations', value: '—', hint: 'Managed in Phase 3' },
    { label: 'Parking Slots', value: '—', hint: 'Managed in Phase 3' },
    { label: 'Bookings', value: '—', hint: 'Wired in Phase 3' },
    { label: 'Occupancy', value: '—', hint: 'Wired in Phase 3' },
    { label: 'Earnings', value: '—', hint: 'Wired in Phase 3' },
  ];

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="mb-6">
        <Badge variant="info">ADMIN</Badge>
        <h2 className="mt-2 text-2xl font-bold text-gray-900">
          Welcome, {user?.name}
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          You'll manage parking locations, slots and operations from here in
          Phase 3.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm text-gray-500 font-medium">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.hint}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 p-8 text-center">
        <p className="text-gray-500 text-sm">
          Parking management UI will be implemented in Phase 3.
        </p>
      </Card>
    </DashboardLayout>
  );
};

export default AdminDashboard;