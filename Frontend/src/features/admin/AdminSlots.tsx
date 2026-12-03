import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import EmptyState from '../../components/common/EmptyState';
import {
  createParkingSlot,
  createParkingZone,
  getParkingSiteById,
  getParkingSlots,
  getZonesBySite,
  updateSlotStatus,
} from '../../features/parking/parkingService';
import type {
  ParkingSite,
  ParkingSlot,
  ParkingZone,
  SlotStatus,
  VehicleType,
} from '../../features/parking/parkingTypes';

const VEHICLE_OPTIONS = [
  { value: 'CAR', label: 'Car' },
  { value: 'TWO_WHEELER', label: 'Two Wheeler' },
  { value: 'SUV', label: 'SUV' },
  { value: 'EV', label: 'EV' },
];

const STATUS_OPTIONS: { value: SlotStatus; label: string }[] = [
  { value: 'AVAILABLE', label: 'Available' },
  { value: 'OCCUPIED', label: 'Occupied' },
  { value: 'RESERVED', label: 'Reserved' },
  { value: 'BLOCKED', label: 'Blocked' },
  { value: 'MAINTENANCE', label: 'Maintenance' },
];

const AdminSlots: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [site, setSite] = useState<ParkingSite | null>(null);
  const [zones, setZones] = useState<ParkingZone[]>([]);
  const [slots, setSlots] = useState<ParkingSlot[]>([]);
  const [loading, setLoading] = useState(true);

  // create-zone form
  const [zoneName, setZoneName] = useState('');
  const [zoneVehicle, setZoneVehicle] = useState<VehicleType>('CAR');

  // create-slot form
  const [slotZoneId, setSlotZoneId] = useState('');
  const [slotCode, setSlotCode] = useState('');
  const [slotVehicle, setSlotVehicle] = useState<VehicleType>('CAR');
  const [slotError, setSlotError] = useState('');
  const [operationError, setOperationError] = useState('');

  const load = async () => {
    if (!id) return;
    try {
      const s = await getParkingSiteById(id);
      if (!s) { navigate('/admin/sites'); return; }
      setSite(s);
      setZones(await getZonesBySite(id));
      setSlots(await getParkingSlots(id));
      setOperationError('');
    } catch (err) {
      setOperationError(err instanceof Error ? err.message : 'Unable to load slot data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    void getParkingSiteById(id)
      .then(async (currentSite) => {
        if (!currentSite) {
          navigate('/admin/sites');
          return;
        }
        const [currentZones, currentSlots] = await Promise.all([
          getZonesBySite(id),
          getParkingSlots(id),
        ]);
        setSite(currentSite);
        setZones(currentZones);
        setSlots(currentSlots);
      })
      .catch((err: unknown) => setOperationError(err instanceof Error ? err.message : 'Unable to load slot data'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleCreateZone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zoneName.trim() || !id) return;
    try {
      await createParkingZone({ siteId: id, name: zoneName.trim(), vehicleType: zoneVehicle });
      setZoneName('');
      await load();
    } catch (err) {
      setOperationError(err instanceof Error ? err.message : 'Unable to create zone');
    }
  };

  const handleCreateSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    setSlotError('');
    if (!id || !slotZoneId || !slotCode.trim()) {
      setSlotError('Zone and slot code are required');
      return;
    }
    try {
      await createParkingSlot({
        siteId: id,
        zoneId: slotZoneId,
        code: slotCode.trim().toUpperCase(),
        vehicleType: slotVehicle,
      });
      setSlotCode('');
      await load();
    } catch (err) {
      setSlotError(err instanceof Error ? err.message : 'Unable to create slot');
    }
  };

  const handleChangeStatus = async (slot: ParkingSlot, status: SlotStatus) => {
    try {
      await updateSlotStatus(slot.id, status);
      await load();
    } catch (err) {
      setOperationError(err instanceof Error ? err.message : 'Unable to update slot status');
    }
  };

  if (loading || !site) {
    return (
      <DashboardLayout title="Manage Slots">
        <Card className="p-12 text-center text-gray-500 text-sm">Loading…</Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={`Slots — ${site.name}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manage Slots</h2>
        <p className="text-gray-500 text-sm mt-1">{site.address}</p>
      </div>

      {operationError && <p className="mb-4 text-sm text-red-600">{operationError}</p>}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Create Zone */}
        <Card className="p-6">
          <h3 className="font-bold text-gray-900 mb-4">Create Zone</h3>
          <form onSubmit={handleCreateZone} className="space-y-3">
            <Input
              label="Zone Name"
              value={zoneName}
              onChange={(e) => setZoneName(e.target.value)}
              placeholder="e.g. Zone A"
            />
            <Select
              label="Vehicle Type"
              value={zoneVehicle}
              onChange={(e) => setZoneVehicle(e.target.value as VehicleType)}
              options={VEHICLE_OPTIONS}
            />
            <Button type="submit">Create Zone</Button>
          </form>
          {zones.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                Existing Zones
              </p>
              <ul className="space-y-1">
                {zones.map((z) => (
                  <li key={z.id} className="text-sm text-gray-700">
                    <span className="font-semibold">{z.name}</span> — {z.vehicleType}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        {/* Create Slot */}
        <Card className="p-6">
          <h3 className="font-bold text-gray-900 mb-4">Create Slot</h3>
          {zones.length === 0 ? (
            <p className="text-sm text-gray-500">
              Create a zone first, then add slots to it.
            </p>
          ) : (
            <form onSubmit={handleCreateSlot} className="space-y-3">
              <Select
                label="Zone"
                value={slotZoneId}
                onChange={(e) => setSlotZoneId(e.target.value)}
                options={[
                  { value: '', label: 'Select zone…' },
                  ...zones.map((z) => ({ value: z.id, label: z.name })),
                ]}
              />
              <Input
                label="Slot Code"
                value={slotCode}
                onChange={(e) => setSlotCode(e.target.value)}
                placeholder="e.g. A01"
              />
              <Select
                label="Vehicle Type"
                value={slotVehicle}
                onChange={(e) => setSlotVehicle(e.target.value as VehicleType)}
                options={VEHICLE_OPTIONS}
              />
              {slotError && <p className="text-xs text-red-600">{slotError}</p>}
              <Button type="submit">Create Slot</Button>
            </form>
          )}
        </Card>
      </div>

      <h3 className="font-bold text-gray-900 mb-3">All Slots ({slots.length})</h3>
      {slots.length === 0 ? (
        <EmptyState title="No slots yet" description="Create a zone above, then add slots." />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Code', 'Zone', 'Vehicle', 'Status', 'Change Status'].map((h) => (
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
                {slots.map((s) => {
                  const zone = zones.find((z) => z.id === s.zoneId);
                  return (
                    <tr key={s.id}>
                      <td className="px-6 py-3 text-sm font-medium text-gray-900">{s.code}</td>
                      <td className="px-6 py-3 text-sm text-gray-600">{zone?.name || '—'}</td>
                      <td className="px-6 py-3 text-sm text-gray-600">{s.vehicleType}</td>
                      <td className="px-6 py-3">
                        <Badge
                          variant={
                            s.status === 'AVAILABLE'
                              ? 'success'
                              : s.status === 'RESERVED'
                              ? 'warning'
                              : s.status === 'OCCUPIED'
                              ? 'info'
                              : 'default'
                          }
                        >
                          {s.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-3">
                        <select
                          value={s.status}
                          onChange={(e) => handleChangeStatus(s, e.target.value as SlotStatus)}
                          className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 bg-white"
                        >
                          {STATUS_OPTIONS.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </DashboardLayout>
  );
};

export default AdminSlots;