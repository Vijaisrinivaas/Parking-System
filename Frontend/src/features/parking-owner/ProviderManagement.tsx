import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import ProviderFormModal from '../super-admin/ProviderFormModal';
import {
  createProvider,
  getProviders,
  updateProvider,
  updateProviderKyc,
} from '../../services/providerService';
import type {
  CreateProviderInput,
  ParkingProvider,
  ProviderKycStatus,
} from '../../types/parking';

const ProviderManagement: React.FC = () => {
  const [providers, setProviders] = useState<ParkingProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editing, setEditing] = useState<ParkingProvider | null>(null);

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
    void reload();
  }, []);

  const handleKyc = async (
    p: ParkingProvider,
    next: Extract<ProviderKycStatus, 'APPROVED' | 'REJECTED'>
  ) => {
    try {
      await updateProviderKyc(p.id, next);
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update provider');
    }
  };

  const openCreate = () => {
    setModalMode('create');
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (p: ParkingProvider) => {
    setModalMode('edit');
    setEditing(p);
    setModalOpen(true);
  };

  const handleSubmit = async (data: CreateProviderInput) => {
    if (modalMode === 'create') {
      await createProvider(data);
    } else if (editing) {
      await updateProvider(editing.id, data);
    }
    setModalOpen(false);
    setEditing(null);
    await reload();
  };

  return (
    <DashboardLayout title="Parking Providers">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          
          <p className="text-gray-500 text-sm mt-1">
            Companies, property owners, and contractors listing parking on the platform.
          </p>
        </div>
        <Button onClick={openCreate}>+ Create Provider</Button>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      {loading ? (
        <Card className="p-8 text-center text-gray-500 text-sm">Loading…</Card>
      ) : providers.length === 0 ? (
        <Card className="p-8 text-center text-gray-500 text-sm">
          No providers registered yet. Click “Create Provider” to add one.
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Provider', 'Type', 'Contact', 'KYC', 'Status', 'Actions'].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3"
                      >
                        {h}
                      </th>
                    )
                  )}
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
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          p.status === 'ACTIVE'
                            ? 'success'
                            : p.status === 'SUSPENDED'
                            ? 'warning'
                            : 'default'
                        }
                      >
                        {p.status}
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
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEdit(p)}
                      >
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {modalOpen && (
        <ProviderFormModal
          mode={modalMode}
          initial={editing}
          onSubmit={handleSubmit}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
        />
      )}
    </DashboardLayout>
  );
};

export default ProviderManagement;