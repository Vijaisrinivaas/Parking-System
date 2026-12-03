import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { getProviders, updateProviderKyc } from '../../services/providerService';
import type { ParkingProvider } from '../../types/parking';

const ProviderManagement: React.FC = () => {
  const [providers, setProviders] = useState<ParkingProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = async () => {
    setLoading(true);
    try {
      setProviders(await getProviders());
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load providers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void getProviders()
      .then(setProviders)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unable to load providers'))
      .finally(() => setLoading(false));
  }, []);

  const handleKyc = async (p: ParkingProvider, next: 'APPROVED' | 'REJECTED') => {
    try {
      await updateProviderKyc(p.id, next);
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update provider');
    }
  };

  return (
    <DashboardLayout title="Parking Providers">
      <div className="mb-6">
        
        <p className="text-gray-500 text-sm mt-1">
          Companies, property owners, and contractors listing parking on the platform.
        </p>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      {loading ? (
        <Card className="p-8 text-center text-gray-500 text-sm">Loading…</Card>
      ) : providers.length === 0 ? (
        <Card className="p-8 text-center text-gray-500 text-sm">
          No providers registered yet.
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Provider', 'Type', 'Contact', 'KYC Status', 'Actions'].map((h) => (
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
                {providers.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {p.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {p.type.replace('_', ' ')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div>{p.contactName}</div>
                      <div className="text-xs text-gray-400">{p.contactPhone}</div>
                      {p.contactEmail && (
                        <div className="text-xs text-gray-400">{p.contactEmail}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          p.kycStatus === 'APPROVED'
                            ? 'success'
                            : p.kycStatus === 'REJECTED'
                            ? 'default'
                            : p.kycStatus === 'UNDER_REVIEW'
                            ? 'info'
                            : 'warning'
                        }
                      >
                        {p.kycStatus.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 space-x-1 whitespace-nowrap">
                      {p.kycStatus !== 'APPROVED' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleKyc(p, 'APPROVED')}
                        >
                          Approve
                        </Button>
                      )}
                      {p.kycStatus !== 'REJECTED' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleKyc(p, 'REJECTED')}
                        >
                          Reject
                        </Button>
                      )}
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

export default ProviderManagement;