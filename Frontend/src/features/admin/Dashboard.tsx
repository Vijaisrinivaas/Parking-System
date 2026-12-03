import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import { getParkingStats } from '../parking/parkingService';
import type { ParkingSiteStats } from '../parking/parkingTypes';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<ParkingSiteStats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getParkingStats()
      .then(setStats)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unable to load dashboard data'));
  }, []);

  const cards = [
    { label: 'Total Parking Sites', value: stats?.totalSites ?? '—' },
    { label: 'Active Sites', value: stats?.activeSites ?? '—' },
    { label: 'Total Slots', value: stats?.totalSlots ?? '—' },
    { label: 'Available Slots', value: stats?.availableSlots ?? '—' },
    { label: 'Occupied Slots', value: stats?.occupiedSlots ?? '—' },
    { label: 'Reserved Slots', value: stats?.reservedSlots ?? '—' },
  ];

  return (
    <DashboardLayout title="Admin Dashboard">
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <Card key={c.label} className="p-5">
            <p className="text-sm text-gray-500 font-medium">{c.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{c.value}</p>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;