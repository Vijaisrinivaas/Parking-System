import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { getParkingSites, setParkingSiteStatus } from '../../features/parking/parkingService';
import type { ParkingSite } from '../../features/parking/parkingTypes';

const AdminSites: React.FC = () => {
  const navigate = useNavigate();
  const [sites, setSites] = useState<ParkingSite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      setSites(await getParkingSites());
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load parking sites');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void getParkingSites()
      .then(setSites)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unable to load parking sites'))
      .finally(() => setLoading(false));
  }, []);

  const handleToggleStatus = async (site: ParkingSite) => {
    try {
      await setParkingSiteStatus(
        site.id,
        site.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
      );
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update site status');
    }
  };

  return (
    <DashboardLayout title="Parking Sites">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <Badge variant="info">ADMIN</Badge>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">Parking Sites</h2>
          <p className="text-gray-500 text-sm mt-1">
            Create and manage parking locations dynamically.
          </p>
        </div>
        <Button onClick={() => navigate('/admin/sites/new')}>+ Add Parking Site</Button>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      {loading ? (
        <Card className="p-12 text-center text-gray-500 text-sm">Loading…</Card>
      ) : sites.length === 0 ? (
        <EmptyState
          title="No parking sites yet"
          description="Create your first parking location to get started."
          action={<Button onClick={() => navigate('/admin/sites/new')}>+ Add Parking Site</Button>}
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Name', 'Address', 'Hours', 'Slots', 'Status', 'Actions'].map((h) => (
                    <th
                      key={h}
                      className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sites.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{s.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{s.address}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                      {s.openingTime} – {s.closingTime}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">—</td>
                    <td className="px-6 py-4">
                      <Badge variant={s.status === 'ACTIVE' ? 'success' : 'default'}>
                        {s.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right space-x-1 whitespace-nowrap">
                      <Link to={`/admin/sites/${s.id}`}>
                        <Button variant="ghost" size="sm">View</Button>
                      </Link>
                      <Link to={`/admin/sites/${s.id}/edit`}>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </Link>
                      <Link to={`/admin/sites/${s.id}/slots`}>
                        <Button variant="outline" size="sm">Slots</Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleStatus(s)}
                      >
                        {s.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </DashboardLayout>
  );
};

export default AdminSites;