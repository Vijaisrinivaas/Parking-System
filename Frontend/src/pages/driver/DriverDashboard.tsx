import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import QuickActionCard from '../../components/dashboard/QuickActionCard';
import { useAuth } from '../../features/auth/useAuth';
import {
  getParkingSites,
  getParkingSlots,
} from '../../features/parking/parkingService';
import type { ParkingSite } from '../../features/parking/parkingTypes';

interface NearbySite extends ParkingSite {
  availableSlots: number;
  totalSlots: number;
}

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

const DriverDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [nearby, setNearby] = useState<NearbySite[]>([]);
  const [nearbyLoading, setNearbyLoading] = useState(true);
  const [nearbyError, setNearbyError] = useState('');

  useEffect(() => {
    const loadNearby = async () => {
      try {
        const sites = await getParkingSites();
        const enriched = await Promise.all(
          sites
            .filter((s) => s.status === 'ACTIVE')
            .slice(0, 6)
            .map(async (s) => {
              const slots = await getParkingSlots(s.id);
              return {
                ...s,
                totalSlots: slots.length,
                availableSlots: slots.filter((sl) => sl.status === 'AVAILABLE').length,
              };
            })
        );
        setNearby(enriched);
      } catch (err) {
        setNearbyError(err instanceof Error ? err.message : 'Unable to load nearby parking');
      } finally {
        setNearbyLoading(false);
      }
    };
    void loadNearby();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <DashboardLayout>
      {/* ── Welcome + Search ───────────────────────────────── */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          {greeting()}, {user?.name?.split(' ')[0] || 'Driver'} 👋
        </h1>
        <p className="text-gray-500 mt-1.5">
          Find a parking space quickly and continue your journey.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-2 flex flex-col sm:flex-row gap-2 max-w-3xl"
        >
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
            <svg
              className="w-5 h-5 text-gray-400 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Where do you want to park? Area, landmark, or site…"
              className="flex-1 bg-transparent text-gray-900 placeholder-gray-400 text-sm focus:outline-none"
            />
          </div>
          <Button type="submit" size="md" className="shrink-0">
            <svg
              className="w-5 h-5 sm:mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span className="hidden sm:inline">Search</span>
          </Button>
        </form>
      </div>

      {/* ── Quick Actions ──────────────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Quick Actions
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <QuickActionCard
            to="/search"
            title="Find Parking"
            description="Search nearby"
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            }
          />
          <QuickActionCard
            to="/my-bookings"
            title="My Bookings"
            description="View bookings"
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            }
          />
          <QuickActionCard
            to="/my-vehicles"
            title="My Vehicles"
            description="Manage vehicles"
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7h8m-8 5h8m-8 5h4M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                />
              </svg>
            }
          />
        </div>
      </section>

      {/* ── Upcoming Booking ───────────────────────────────── */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Upcoming Booking
          </h2>
        </div>

        {/* No upcoming booking → polished empty state */}
        <Card className="p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="font-bold text-gray-900">No upcoming bookings</h3>
          <p className="text-sm text-gray-500 mt-1">
            Find a parking space and make your first booking.
          </p>
          <Link to="/search">
            <Button className="mt-4">Find Parking</Button>
          </Link>
        </Card>
      </section>

      {/* ── Parking Near You ───────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Parking Near You
          </h2>
          <Link
            to="/search"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View all →
          </Link>
        </div>

        {nearbyLoading ? (
          <Card className="p-8 text-center text-gray-500 text-sm">Loading…</Card>
        ) : nearbyError ? (
          <Card className="p-8 text-center text-red-600 text-sm">{nearbyError}</Card>
        ) : nearby.length === 0 ? (
          <Card className="p-8 text-center text-gray-500 text-sm">
            No parking sites available right now.
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearby.map((site) => (
              <Card key={site.id} hover className="p-5 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-bold text-gray-900 leading-tight">{site.name}</h3>
                  {site.availableSlots > 0 ? (
                    <Badge variant="success">Available</Badge>
                  ) : (
                    <Badge variant="warning">Full</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-3 truncate">{site.address}</p>
                <div className="text-xs text-gray-400 mb-4 space-y-0.5">
                  <p>
                    {site.openingTime} – {site.closingTime}
                  </p>
                  <p>
                    {site.availableSlots} of {site.totalSlots} slots free
                  </p>
                </div>
                <div className="mt-auto">
                  <Link to={`/parking/${site.id}`}>
                    <Button variant="outline" size="sm" fullWidth>
                      View Parking →
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
};

export default DriverDashboard;