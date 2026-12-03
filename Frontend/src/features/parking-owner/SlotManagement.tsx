import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { getParkingSlots } from '../parking/parkingService';
import type { ParkingSlot } from '../parking/parkingTypes';

const SlotManagement: React.FC = () => {
  const { siteId } = useParams<{ siteId: string }>();
  const navigate = useNavigate();
  const [slots, setSlots] = useState<ParkingSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSlots = async () => {
      if (!siteId) { navigate('/super-admin/sites'); return; }
      try {
        setSlots(await getParkingSlots(siteId));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load slots');
      } finally {
        setLoading(false);
      }
    };
    void loadSlots();
  }, [siteId, navigate]);

  return (
    <DashboardLayout title={`Slots — ${siteId}`}>
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Code', 'Vehicle', 'Zone', 'Status'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-sm text-gray-500">Loading…</td></tr>
              ) : slots.map((s) => (
                <tr key={s.id}>
                  <td className="px-6 py-3 text-sm font-medium text-gray-900">{s.code}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{s.vehicleType}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{s.zoneId}</td>
                  <td className="px-6 py-3">
                    <Badge
                      variant={
                        s.status === 'AVAILABLE' ? 'success'
                        : s.status === 'OCCUPIED' ? 'info'
                        : s.status === 'RESERVED' ? 'warning'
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
    </DashboardLayout>
  );
};

export default SlotManagement;