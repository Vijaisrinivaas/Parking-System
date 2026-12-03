import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { getAllSites, setSiteVerification } from '../../services/siteApprovalService';
import type { ParkingSite } from '../parking/parkingTypes';

const ApprovalDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [site, setSite] = useState<ParkingSite | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const all = await getAllSites();
        const found = all.find((s) => s.id === id) ?? null;
        if (!found) navigate('/super-admin/approvals');
        else setSite(found);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load site');
      }
    })();
  }, [id, navigate]);

  const handle = async (status: 'APPROVED' | 'REJECTED') => {
    if (!site) return;
    try {
      await setSiteVerification(site.id, status);
      navigate('/super-admin/approvals');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update site status');
    }
  };

  if (!site) return <DashboardLayout title="Approval"><Card className="p-8 text-gray-500">Loading…</Card></DashboardLayout>;

  return (
    <DashboardLayout title={`Review: ${site.name}`}>
      <Card className="p-6 space-y-3">
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">{site.name}</h2>
          <Badge variant="warning">{site.verificationStatus?.replace('_', ' ') || 'UNKNOWN'}</Badge>
        </div>
        <p className="text-sm text-gray-600">{site.address}</p>
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <div><span className="text-gray-500">Provider:</span> {site.providerId}</div>
          <div><span className="text-gray-500">Operating model:</span> {site.operatingModel?.replace('_', ' ') || '—'}</div>
          <div><span className="text-gray-500">Hours:</span> {site.openingTime} – {site.closingTime}</div>
          <div><span className="text-gray-500">Vehicle types:</span> {site.vehicleTypes?.join(', ') || '—'}</div>
        </div>
        <div className="pt-4 flex gap-2">
          <Button onClick={() => handle('APPROVED')}>Approve Site</Button>
          <Button variant="outline" onClick={() => handle('REJECTED')}>Reject</Button>
        </div>
      </Card>
    </DashboardLayout>
  );
};

export default ApprovalDetails;