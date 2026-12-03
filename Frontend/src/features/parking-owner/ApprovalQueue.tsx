import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { getPendingSites } from '../../services/siteApprovalService';
import type { ParkingSite } from '../parking/parkingTypes';

const ApprovalQueue: React.FC = () => {
  const [sites, setSites] = useState<ParkingSite[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    getPendingSites().then(setSites).catch((err: unknown) => {
      setError(err instanceof Error ? err.message : 'Unable to load pending sites');
    });
  }, []);

  return (
    <DashboardLayout title="Pending Approvals">
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      {sites.length === 0 ? (
        <Card className="p-8 text-center text-gray-500 text-sm">No pending approvals.</Card>
      ) : (
        <div className="space-y-3">
          {sites.map((s) => (
            <Card key={s.id} className="p-4 flex items-center justify-between">
              <div className="min-w-0">
                <p className="font-semibold text-gray-900">{s.name}</p>
                <p className="text-sm text-gray-500 truncate">{s.address}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant="warning">{s.verificationStatus?.replace('_', ' ') || 'UNKNOWN'}</Badge>
                <Link to={`/super-admin/approvals/${s.id}`}>
                  <Button variant="outline" size="sm">Review</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default ApprovalQueue;