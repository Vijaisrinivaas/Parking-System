import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

interface AdminPlaceholderProps {
  title: string;
}

const AdminPlaceholder: React.FC<AdminPlaceholderProps> = ({ title }) => {
  return (
    <DashboardLayout title={title}>
      <div className="mb-6">
        <Badge variant="info">PHASE 3</Badge>
        <h2 className="mt-2 text-2xl font-bold text-gray-900">{title}</h2>
        <p className="text-gray-500 text-sm mt-1">
          This section will be implemented in Phase 3 — Dynamic Parking Management.
        </p>
      </div>
      <Card className="p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900">Coming in Phase 3</h3>
        <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
          The {title} module will let Admins create and manage parking data
          dynamically. Until then, this route is reserved and access-controlled.
        </p>
      </Card>
    </DashboardLayout>
  );
};

export default AdminPlaceholder;