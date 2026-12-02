import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';

const SuperAdminDashboard: React.FC = () => {
  const stats = [
    { label: 'Total Admins', value: '—' },
    { label: 'Active Admins', value: '—' },
    { label: 'Inactive Admins', value: '—' },
    { label: 'System Users', value: '—' },
  ];

  const shortcuts = [
    { label: 'Admin Management', hint: 'Create, activate, deactivate admin accounts' },
    { label: 'User Management', hint: 'All platform users (coming later)' },
    { label: 'System Overview', hint: 'Platform-wide statistics (coming later)' },
  ];

  return (
    <DashboardLayout title="Super Admin Overview">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm text-gray-500 font-medium">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        {shortcuts.map((s) => (
          <Card key={s.label} className="p-5">
            <h3 className="font-bold text-gray-900">{s.label}</h3>
            <p className="text-sm text-gray-500 mt-1">{s.hint}</p>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default SuperAdminDashboard;