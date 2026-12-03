import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import type { PricingRule } from '../../types/parking';
import { getPricingRules } from '../../services/pricingService';

const PricingManagement: React.FC = () => {
  const [rules, setRules] = useState<PricingRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    getPricingRules()
      .then(setRules)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unable to load pricing'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout title="Pricing">
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Site', 'Vehicle', 'Band', 'Day', 'Hourly', 'Daily', 'Monthly', 'Status'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-sm text-gray-500">Loading…</td></tr>
              ) : rules.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-sm text-gray-500">No pricing rules found.</td></tr>
              ) : rules.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 text-sm text-gray-900">{r.siteId}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.vehicleType}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.timeBand.replace('_', ' ')}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.dayType}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">₹{r.hourlyRate}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.dailyRate ? `₹${r.dailyRate}` : '—'}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.monthlyRate ? `₹${r.monthlyRate}` : '—'}</td>
                  <td className="px-4 py-3">
                    <Badge variant={r.status === 'ACTIVE' ? 'success' : 'default'}>{r.status}</Badge>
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

export default PricingManagement;