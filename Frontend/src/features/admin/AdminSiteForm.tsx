import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import {
  createParkingSite,
  getParkingSiteById,
  updateParkingSite,
} from '../../features/parking/parkingService';
import type { CreateParkingSiteInput, SiteStatus, VehicleType } from '../../features/parking/parkingTypes';

const AdminSiteForm: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState<CreateParkingSiteInput>({
    name: '',
    address: '',
    latitude: 0,
    longitude: 0,
    openingTime: '06:00',
    closingTime: '23:00',
    status: 'ACTIVE',
    description: '',
    providerId: '',
    area: '',
    city: '',
    operatingModel: 'NETWORK_PARTNER',
    vehicleTypes: ['CAR'],
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const site = await getParkingSiteById(id!);
        if (!site) {
          navigate('/admin/sites');
          return;
        }
        setForm({
          name: site.name,
          address: site.address,
          latitude: site.latitude,
          longitude: site.longitude,
          openingTime: site.openingTime,
          closingTime: site.closingTime,
          status: site.status,
          description: site.description || '',
          providerId: site.providerId || '',
          area: site.area || '',
          city: site.city || '',
          operatingModel: site.operatingModel || 'NETWORK_PARTNER',
          vehicleTypes: site.vehicleTypes || [],
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load parking site');
      }
    })();
  }, [id, isEdit, navigate]);

  const update = <K extends keyof CreateParkingSiteInput>(
    key: K,
    value: CreateParkingSiteInput[K]
  ) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim()) return setError('Parking name is required');
    if (!form.address.trim()) return setError('Address is required');
    if (!form.providerId.trim() || !form.area.trim() || !form.city.trim()) {
      return setError('Provider ID, area, and city are required');
    }
    if (form.vehicleTypes.length === 0) return setError('Select at least one vehicle type');
    setSaving(true);
    try {
      if (isEdit) {
        await updateParkingSite(id!, form);
      } else {
        await createParkingSite(form);
      }
      navigate('/admin/sites');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout title={isEdit ? 'Edit Parking Site' : 'Add Parking Site'}>
      <div className="max-w-3xl">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Parking Site' : 'Create Parking Site'}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            This information becomes available to drivers on the platform.
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Parking Name *"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="e.g. Tidel Park Parking"
            />
            <Input
              label="Address *"
              value={form.address}
              onChange={(e) => update('address', e.target.value)}
              placeholder="Full street address"
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Latitude"
                type="number"
                step="0.0001"
                value={form.latitude}
                onChange={(e) => update('latitude', Number(e.target.value))}
              />
              <Input
                label="Longitude"
                type="number"
                step="0.0001"
                value={form.longitude}
                onChange={(e) => update('longitude', Number(e.target.value))}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Opening Time"
                type="time"
                value={form.openingTime}
                onChange={(e) => update('openingTime', e.target.value)}
              />
              <Input
                label="Closing Time"
                type="time"
                value={form.closingTime}
                onChange={(e) => update('closingTime', e.target.value)}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Provider ID *"
                value={form.providerId}
                onChange={(e) => update('providerId', e.target.value)}
                placeholder="Backend provider ID"
              />
              <Input
                label="Area *"
                value={form.area}
                onChange={(e) => update('area', e.target.value)}
                placeholder="e.g. Taramani"
              />
              <Input
                label="City *"
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
                placeholder="e.g. Chennai"
              />
              <Select
                label="Operating Model"
                value={form.operatingModel}
                onChange={(e) => update('operatingModel', e.target.value as CreateParkingSiteInput['operatingModel'])}
                options={[
                  { value: 'NETWORK_PARTNER', label: 'Network Partner' },
                  { value: 'MANAGED_PARTNER', label: 'Managed Partner' },
                  { value: 'FULLY_MANAGED', label: 'Fully Managed' },
                ]}
              />
            </div>

            <fieldset>
              <legend className="block text-sm font-semibold text-gray-700 mb-2">Vehicle Types *</legend>
              <div className="flex flex-wrap gap-4">
                {(['TWO_WHEELER', 'CAR', 'SUV', 'EV'] as VehicleType[]).map((vehicleType) => (
                  <label key={vehicleType} className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={form.vehicleTypes.includes(vehicleType)}
                      onChange={(e) => update(
                        'vehicleTypes',
                        e.target.checked
                          ? [...form.vehicleTypes, vehicleType]
                          : form.vehicleTypes.filter((value) => value !== vehicleType)
                      )}
                    />
                    {vehicleType.replace('_', ' ')}
                  </label>
                ))}
              </div>
            </fieldset>

            <Select
              label="Status"
              value={form.status}
              onChange={(e) => update('status', e.target.value as SiteStatus)}
              options={[
                { value: 'ACTIVE', label: 'Active' },
                { value: 'INACTIVE', label: 'Inactive' },
              ]}
            />

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="Optional notes about this parking site"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Site'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/sites')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminSiteForm;