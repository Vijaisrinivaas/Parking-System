import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import EmptyState from '../components/common/EmptyState';
import { getParkingSites, getParkingSlots } from '../features/parking/parkingService';
import type { ParkingSite } from '../features/parking/parkingTypes';

interface SiteWithSlots extends ParkingSite {
  availableSlots: number;
  totalSlots: number;
}

const SearchParking: React.FC = () => {
  const [sites, setSites] = useState<SiteWithSlots[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSites = async () => {
      try {
        const raw = await getParkingSites();
        const enriched: SiteWithSlots[] = await Promise.all(
          raw
            .filter((s) => s.status === 'ACTIVE')
            .map(async (s) => {
              const slots = await getParkingSlots(s.id);
              return {
                ...s,
                totalSlots: slots.length,
                availableSlots: slots.filter((sl) => sl.status === 'AVAILABLE').length,
              };
            })
        );
        setSites(enriched);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load parking sites');
      } finally {
        setLoading(false);
      }
    };
    void loadSites();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sites.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q)
    );
  }, [sites, query]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all max-w-xl">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or address…"
              className="flex-1 bg-transparent text-gray-900 placeholder-gray-400 text-sm focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {filtered.length} parking {filtered.length === 1 ? 'site' : 'sites'}
        </h2>

        {error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : loading ? (
          <div className="text-gray-500 text-sm">Loading…</div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No parking sites available"
            description="Check back later or try a different search."
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-gray-900">{s.name}</h3>
                  {s.availableSlots > 0 ? (
                    <Badge variant="success">{s.availableSlots} free</Badge>
                  ) : (
                    <Badge variant="warning">Full</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-3">{s.address}</p>
                <p className="text-xs text-gray-400 mb-4">
                  {s.openingTime} – {s.closingTime} · {s.totalSlots} slots
                </p>
                <Link to={`/parking/${s.id}`}>
                  <Button fullWidth size="sm">View Details</Button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchParking;