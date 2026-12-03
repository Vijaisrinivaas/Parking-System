import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import {
  getParkingSiteById,
  getParkingSlots,
} from '../features/parking/parkingService';
import type { ParkingSite, ParkingSlot } from '../features/parking/parkingTypes';

const STATUS_STYLES: Record<ParkingSlot['status'], string> = {
  AVAILABLE: 'bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100 cursor-pointer',
  OCCUPIED: 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed',
  RESERVED: 'bg-amber-50 border-amber-200 text-amber-600 cursor-not-allowed',
  BLOCKED: 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed',
  MAINTENANCE: 'bg-red-50 border-red-200 text-red-500 cursor-not-allowed',
};

const SelectSlot: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [site, setSite] = useState<ParkingSite | null>(null);
  const [slots, setSlots] = useState<ParkingSlot[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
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
        setError(err instanceof Error ? err.message : 'Unable to load parking slots');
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

  const handleContinue = () => {
    if (!selected) return;
    // Booking flow is Phase 4. For now, just confirm the selection is preserved.
    navigate(`/booking-summary?siteId=${site.id}&slotId=${selected}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to={`/parking/${site.id}`}
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to {site.name}
        </Link>

        <h1 className="mt-3 text-2xl font-bold text-gray-900">Select a Slot</h1>
        <p className="text-gray-500 text-sm mt-1">{site.name}</p>

        <div className="mt-6 grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-3">
          {slots.map((s) => {
            const isSelected = selected === s.id;
            const base = STATUS_STYLES[s.status];
            const selectedRing = isSelected ? ' ring-2 ring-blue-500 ring-offset-2' : '';
            return (
              <button
                key={s.id}
                disabled={s.status !== 'AVAILABLE'}
                onClick={() => setSelected(s.id)}
                className={`rounded-xl border-2 p-4 text-center font-semibold transition-all ${base}${selectedRing}`}
              >
                <div className="text-base">{s.code}</div>
                <div className="text-[10px] mt-1 uppercase tracking-wide opacity-80">
                  {s.vehicleType}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-600">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-400" /> Available</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-gray-300" /> Occupied</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-400" /> Reserved</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-red-400" /> Maintenance</span>
        </div>

        <Card className="mt-8 p-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">Selected</p>
            <p className="text-lg font-bold text-gray-900">
              {selected
                ? slots.find((s) => s.id === selected)?.code
                : 'No slot selected'}
            </p>
          </div>
          <Button disabled={!selected} onClick={handleContinue}>
            Continue
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default SelectSlot;