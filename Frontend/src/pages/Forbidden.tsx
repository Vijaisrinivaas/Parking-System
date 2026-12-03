import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { useAuth } from '../features/auth/useAuth';
import { getRoleDashboard } from '../utils/roleRoutes';

const Forbidden: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleSwitch = async () => {
    try {
      await logout();
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Logout request failed');
    } finally {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md text-center">
        <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-amber-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m0 0v2m0-2h2m-2 0H10m2-9V4m0 4a5 5 0 100 10 5 5 0 000-10z"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Access Denied
        </h1>
        <p className="mt-3 text-gray-600">
          {user
            ? `You're signed in as ${user.role.replace('_', ' ')}, but this page requires different permissions.`
            : 'You do not have permission to view this page.'}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="outline"
            fullWidth
            onClick={() => navigate(getRoleDashboard(user?.role))}
          >
            Go to Dashboard
          </Button>
          <Button onClick={handleSwitch}>Switch Account</Button>
        </div>

        <p className="mt-6 text-xs text-gray-400">
          If you believe this is a mistake, contact your administrator.
        </p>
      </div>
    </div>
  );
};

export default Forbidden;