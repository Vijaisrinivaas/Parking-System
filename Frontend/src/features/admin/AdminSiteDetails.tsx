import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import {
  getParkingSiteById,
  getParkingSlots,
} from '../../features/parking/parkingService';
import type { ParkingSite, ParkingSlot } from '../../features/parking/parkingTypes';

const AdminSiteDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [site, setSite] = useState<ParkingSite | null>(null);
  const [slots, setSlots] = useState<ParkingSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSite = async () => {
      if (!id) return;
      try {
        const s = await getParkingSiteById(id);
        if (!s) {
          navigate('/admin/sites');
          return;
        }
        setSite(s);
        setSlots(await getParkingSlots(id));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load parking site');
      } finally {
        setLoading(false);
      }
    };
    void loadSite();
  }, [id, navigate]);

  if (loading || !site) {
    return (
      <DashboardLayout title="Parking Site">
        <Card className={`p-12 text-center text-sm ${error ? 'text-red-600' : 'text-gray-500'}`}>
          {error || 'Loading…'}
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={site.name}>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <Badge variant={site.status === 'ACTIVE' ? 'success' : 'default'}>
            {site.status}
          </Badge>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">{site.name}</h2>
          <p className="text-gray-500 text-sm mt-1">{site.address}</p>
        </div>
        <div className="flex gap-2">
          <Link to={`/admin/sites/${site.id}/slots`}>
            <Button>Manage Slots</Button>
          </Link>
          <Link to={`/admin/sites/${site.id}/edit`}>
            <Button variant="outline">Edit Site</Button>
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <Card className="p-5">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Operating Hours</p>
          <p className="text-lg font-semibold text-gray-900 mt-1">
            {site.openingTime} – {site.closingTime}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Total Slots</p>
          <p className="text-lg font-semibold text-gray-900 mt-1">{slots.length}</p>
        </Card>
      </div>

      {site.description && (
        <Card className="p-5 mb-6">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">Description</p>
          <p className="text-sm text-gray-700">{site.description}</p>
        </Card>
      )}

      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-900">Slots</h3>
        <Link to={`/admin/sites/${site.id}/slots`}>
          <Button variant="outline" size="sm">+ Add Slots</Button>
        </Link>
      </div>

      {slots.length === 0 ? (
        <Card className="p-8 text-center text-gray-500 text-sm">
          No slots configured yet. Use “Manage Slots” to create zones and slots.
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Code', 'Vehicle', 'Status'].map((h) => (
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
                {slots.map((s) => (
                  <tr key={s.id}>
                    <td className="px-6 py-3 text-sm font-medium text-gray-900">{s.code}</td>
                    <td className="px-6 py-3 text-sm text-gray-600">{s.vehicleType}</td>
                    <td className="px-6 py-3">
                      <Badge
                        variant={
                          s.status === 'AVAILABLE'
                            ? 'success'
                            : s.status === 'RESERVED'
                            ? 'warning'
                            : s.status === 'OCCUPIED'
                            ? 'info'
                            : 'default'
                        }
                      >
                        {s.status}
                      </Badge>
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

export default AdminSiteDetails;