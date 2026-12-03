import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { getAdmins } from '../../services/adminService';
import { getProviders } from '../../services/providerService';
import { getAllSites, getPendingSites } from '../../services/siteApprovalService';
import type { ParkingSite } from '../parking/parkingTypes';

const SuperAdminDashboard: React.FC = () => {
  const [adminsCount, setAdminsCount] = useState(0);
  const [providersCount, setProvidersCount] = useState(0);
  const [sitesCount, setSitesCount] = useState(0);
  const [activeSites, setActiveSites] = useState(0);
  const [pending, setPending] = useState<ParkingSite[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const [admins, providers, sites, pend] = await Promise.all([
          getAdmins(),
          getProviders(),
          getAllSites(),
          getPendingSites(),
        ]);
        setAdminsCount(admins.length);
        setProvidersCount(providers.length);
        setSitesCount(sites.length);
        setActiveSites(sites.filter((s) => s.status === 'ACTIVE').length);
        setPending(pend);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load dashboard data');
      }
    })();
  }, []);

  const stats = [
    { label: 'Total Admins', value: adminsCount },
    { label: 'Parking Providers', value: providersCount },
    { label: 'Pending Approvals', value: pending.length },
    { label: 'Active Parking Sites', value: activeSites },
    { label: 'Total Sites', value: sitesCount },
    { label: 'Active Bookings', value: '—' },
  ];

  return (
    <DashboardLayout title="Super Admin Overview">
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm text-gray-500 font-medium">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
          </Card>
        ))}
      </div>

      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Pending Approvals
          </h2>
          <Link
            to="/super-admin/approvals"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View all →
          </Link>
        </div>
        {pending.length === 0 ? (
          <Card className="p-6 text-center text-gray-500 text-sm">
            No pending approvals.
          </Card>
        ) : (
          <div className="space-y-2">
            {pending.map((site) => (
              <Card key={site.id} className="p-4 flex items-center justify-between">
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{site.name}</p>
                  <p className="text-sm text-gray-500 truncate">{site.address}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={site.verificationStatus === 'UNDER_REVIEW' ? 'info' : 'warning'}>
                    {site.verificationStatus?.replace('_', ' ') || 'UNKNOWN'}
                  </Badge>
                  <Link to={`/super-admin/approvals/${site.id}`}>
                    <Button variant="outline" size="sm">Review</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Quick Links
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Manage Admins', to: '/super-admin/admins' },
            { label: 'Parking Providers', to: '/super-admin/providers' },
            { label: 'All Parking Sites', to: '/super-admin/sites' },
            { label: 'Pricing', to: '/super-admin/pricing' },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="bg-white rounded-xl border border-gray-100 p-4 hover:border-blue-200 hover:shadow-sm transition-all"
            >
              <p className="font-semibold text-gray-900">{l.label}</p>
              <p className="text-xs text-gray-500 mt-1">Go to →</p>
            </Link>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
};

export default SuperAdminDashboard;