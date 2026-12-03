import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { getAdmins, createAdmin, setAdminStatus } from '../../services/adminService';
import type { Admin } from '../../types/admin';

const AdminManagement: React.FC = () => {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', areas: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    try {
      setAdmins(await getAdmins());
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load admins');
    }
  };

  useEffect(() => {
    void getAdmins()
      .then(setAdmins)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unable to load admins'));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !/^\d{10}$/.test(form.phone)) {
      setError('Name and valid 10-digit phone required');
      return;
    }
    setSaving(true);
    try {
      await createAdmin({
        name: form.name.trim(),
        phone: form.phone,
        email: form.email.trim() || undefined,
        assignedAreas: form.areas.split(',').map((a) => a.trim()).filter(Boolean),
        assignedSiteIds: [],
      });
      setForm({ name: '', phone: '', email: '', areas: '' });
      setShowForm(false);
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create admin');
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (a: Admin) => {
    try {
      await setAdminStatus(a.id, a.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE');
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update admin status');
    }
  };

  return (
    <DashboardLayout title="Admin Management">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-gray-500">{admins.length} admin(s)</p>
        <Button onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Close' : '+ Create Admin'}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Create Admin</h3>
          <form onSubmit={handleCreate} className="grid sm:grid-cols-2 gap-3">
            <Input label="Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })} />
            <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input label="Assigned Areas (comma-separated)" value={form.areas} onChange={(e) => setForm({ ...form, areas: e.target.value })} placeholder="Taramani, Perungudi" />
            {error && <p className="sm:col-span-2 text-sm text-red-600">{error}</p>}
            <div className="sm:col-span-2 flex gap-2">
              <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Create'}</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Name', 'Phone', 'Assigned Areas', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {admins.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{a.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{a.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {a.assignedAreas.length ? a.assignedAreas.join(', ') : '—'}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={a.status === 'ACTIVE' ? 'success' : 'default'}>{a.status}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Button variant="outline" size="sm" onClick={() => toggleStatus(a)}>
                      {a.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                    </Button>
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

export default AdminManagement;