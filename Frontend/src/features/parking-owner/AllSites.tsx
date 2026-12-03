import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { getAllSites } from '../../services/siteApprovalService';
import type { ParkingSite } from '../parking/parkingTypes';

const AllSites: React.FC = () => {
  const [sites, setSites] = useState<ParkingSite[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    getAllSites().then(setSites).catch((err: unknown) => {
      setError(err instanceof Error ? err.message : 'Unable to load sites');
    });
  }, []);

  return (
    <DashboardLayout title="All Parking Sites">
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Site', 'Provider', 'Model', 'Status', 'Verification', ''].map((h, i) => (
                  <th key={i} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sites.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{s.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{s.providerId}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{s.operatingModel?.replace('_', ' ') || '—'}</td>
                  <td className="px-4 py-3">
                    <Badge variant={s.status === 'ACTIVE' ? 'success' : 'default'}>{s.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={s.verificationStatus === 'APPROVED' ? 'success' : 'warning'}>
                      {s.verificationStatus?.replace('_', ' ') || 'UNKNOWN'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link to={`/admin/sites/${s.id}`}>
                      <Button variant="outline" size="sm">Open</Button>
                    </Link>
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

export default AllSites;