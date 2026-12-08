import React, { useEffect, useState } from 'react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import type {
  CreateProviderInput,
  ParkingProvider,
  ProviderKycStatus,
  ProviderStatus,
  ProviderType,
} from '../../types/parking';

interface ProviderFormModalProps {
  mode: 'create' | 'edit';
  initial?: ParkingProvider | null;
  onSubmit: (data: CreateProviderInput) => Promise<void>;
  onClose: () => void;
}

const PROVIDER_TYPES: { value: ProviderType; label: string }[] = [
  { value: 'COMPANY', label: 'Company' },
  { value: 'PROPERTY_OWNER', label: 'Property Owner' },
  { value: 'APARTMENT', label: 'Apartment / Association' },
  { value: 'CONTRACTOR', label: 'Parking Contractor' },
  { value: 'INDIVIDUAL', label: 'Individual' },
];

const KYC_OPTIONS: { value: ProviderKycStatus; label: string }[] = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'UNDER_REVIEW', label: 'Under Review' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
];

const STATUS_OPTIONS: { value: ProviderStatus; label: string }[] = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'INACTIVE', label: 'Inactive' },
  { value: 'SUSPENDED', label: 'Suspended' },
];

const emptyForm: CreateProviderInput = {
  name: '',
  type: 'COMPANY',
  ownerUserId: '',
  contactName: '',
  contactPhone: '',
  contactEmail: '',
  kycStatus: 'PENDING',
  status: 'ACTIVE',
};

const ProviderFormModal: React.FC<ProviderFormModalProps> = ({
  mode,
  initial,
  onSubmit,
  onClose,
}) => {
  const [form, setForm] = useState<CreateProviderInput>(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (mode === 'edit' && initial) {
      setForm({
        name: initial.name,
        type: initial.type,
        ownerUserId: initial.ownerUserId ?? '',
        contactName: initial.contactName,
        contactPhone: initial.contactPhone,
        contactEmail: initial.contactEmail ?? '',
        kycStatus: initial.kycStatus,
        status: initial.status ?? 'ACTIVE',
      });
    } else {
      setForm(emptyForm);
    }
  }, [mode, initial]);

  const update = <K extends keyof CreateProviderInput>(
    key: K,
    value: CreateProviderInput[K]
  ) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) return setError('Provider name is required');
    if (!form.contactName.trim()) return setError('Contact name is required');
    if (!/^\d{10}$/.test(form.contactPhone)) {
      return setError('Contact phone must be 10 digits');
    }
    if (form.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) {
      return setError('Enter a valid contact email');
    }

    setSaving(true);
    try {
      await onSubmit({
        ...form,
        name: form.name.trim(),
        contactName: form.contactName.trim(),
        contactPhone: form.contactPhone.trim(),
        contactEmail: form.contactEmail?.trim() || undefined,
        ownerUserId: form.ownerUserId?.trim() || null,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <h3 className="text-lg font-bold text-gray-900">
            {mode === 'create' ? 'Create Parking Provider' : 'Edit Parking Provider'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Provider Name *"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. Tidel Park Management"
          />

          <Select
            label="Provider Type *"
            value={form.type}
            onChange={(e) => update('type', e.target.value as ProviderType)}
            options={PROVIDER_TYPES}
          />

          <Input
            label="Owner User ID (optional)"
            value={form.ownerUserId ?? ''}
            onChange={(e) => update('ownerUserId', e.target.value)}
            placeholder="user-001 (link to a User account)"
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Contact Name *"
              value={form.contactName}
              onChange={(e) => update('contactName', e.target.value)}
              placeholder="Sundar R."
            />
            <Input
              label="Contact Phone *"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={form.contactPhone}
              onChange={(e) =>
                update('contactPhone', e.target.value.replace(/\D/g, ''))
              }
              placeholder="9100000010"
            />
          </div>

          <Input
            label="Contact Email"
            type="email"
            value={form.contactEmail ?? ''}
            onChange={(e) => update('contactEmail', e.target.value)}
            placeholder="ops@provider.dev"
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Select
              label="KYC Status"
              value={form.kycStatus ?? 'PENDING'}
              onChange={(e) =>
                update('kycStatus', e.target.value as ProviderKycStatus)
              }
              options={KYC_OPTIONS}
            />
            <Select
              label="Account Status"
              value={form.status ?? 'ACTIVE'}
              onChange={(e) => update('status', e.target.value as ProviderStatus)}
              options={STATUS_OPTIONS}
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-2 pt-2">
            <Button type="submit" disabled={saving}>
              {saving
                ? 'Saving…'
                : mode === 'create'
                ? 'Create Provider'
                : 'Save Changes'}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProviderFormModal;