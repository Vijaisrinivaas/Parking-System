import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { Link } from 'react-router-dom';
import { useAuth } from '../../features/auth/useAuth';

const DriverDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout title="Driver Dashboard">
      <div className="mb-6">
        <Badge variant="success">DRIVER</Badge>
        <h2 className="mt-2 text-2xl font-bold text-gray-900">
          Welcome, {user?.name}
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Find parking and manage your bookings here.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link to="/search">
          <Card hover className="p-6 h-full">
            <h3 className="font-bold text-gray-900">Search Parking</h3>
            <p className="text-sm text-gray-500 mt-1">
              Find verified parking near you.
            </p>
          </Card>
        </Link>
        <Link to="/my-bookings">
          <Card hover className="p-6 h-full">
            <h3 className="font-bold text-gray-900">My Bookings</h3>
            <p className="text-sm text-gray-500 mt-1">
              View current and past bookings.
            </p>
          </Card>
        </Link>
        <Link to="/my-vehicles">
          <Card hover className="p-6 h-full">
            <h3 className="font-bold text-gray-900">My Vehicles</h3>
            <p className="text-sm text-gray-500 mt-1">
              Manage your saved vehicles.
            </p>
          </Card>
        </Link>
      </div>
    </DashboardLayout>
  );
};

export default DriverDashboard;