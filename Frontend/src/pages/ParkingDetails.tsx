import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import {
  getParkingSiteById,
  getParkingSlots,
} from '../features/parking/parkingService';
import type { ParkingSite, ParkingSlot } from '../features/parking/parkingTypes';

const ParkingDetails: React.FC = () => {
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
          navigate('/search');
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
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className={`max-w-4xl mx-auto p-8 text-sm ${error ? 'text-red-600' : 'text-gray-500'}`}>
          {error || 'Loading…'}
        </div>
      </div>
    );
  }

  const available = slots.filter((s) => s.status === 'AVAILABLE').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link to="/search" className="text-sm text-blue-600 hover:underline">
            ← Back to search
          </Link>
          <div className="mt-3 flex items-start justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{site.name}</h1>
              <p className="text-gray-500 mt-1">{site.address}</p>
            </div>
            <Badge variant={available > 0 ? 'success' : 'warning'}>
              {available > 0 ? `${available} slots available` : 'Full'}
            </Badge>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <Card className="p-5">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Operating Hours</p>
            <p className="text-lg font-semibold text-gray-900 mt-1">
              {site.openingTime} – {site.closingTime}
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Total Slots</p>
            <p className="text-lg font-semibold text-gray-900 mt-1">{slots.length}</p>
          </Card>
        </div>

        {site.description && (
          <Card className="p-5 mb-6">
            <p className="text-sm text-gray-700">{site.description}</p>
          </Card>
        )}

        <Card className="p-6">
          <h2 className="font-bold text-gray-900 mb-2">Ready to park?</h2>
          <p className="text-sm text-gray-500 mb-4">
            Select an available slot to continue with booking.
          </p>
          <Link to={`/select-slot/${site.id}`}>
            <Button disabled={available === 0}>
              {available === 0 ? 'No slots available' : 'Select a Slot'}
            </Button>
          </Link>
        </Card>
      </div>
    </div>
  );
};

export default ParkingDetails;