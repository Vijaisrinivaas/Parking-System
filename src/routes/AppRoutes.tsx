import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from '../pages/Home';
import SearchParking from '../pages/SearchParking';
import ParkingDetails from '../pages/ParkingDetails';
import SelectSlot from '../pages/SelectSlot';
import Forbidden from '../pages/Forbidden';
import DriverDashboard from '../pages/driver/DriverDashboard';
import AdminPlaceholder from '../features/admin/AdminPlaceholder';
import AdminSites from '../features/admin/AdminSites';
import AdminSiteForm from '../features/admin/AdminSiteForm';
import AdminSiteDetails from '../features/admin/AdminSiteDetails';
import AdminSlots from '../features/admin/AdminSlots';
import Login from '../features/auth/Login';
import OTP from '../features/auth/OTP';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
import AdminDashboard from '../features/admin/Dashboard';
import SuperAdminDashboard from '../features/super-admin/SuperAdminDashboard';
import AdminManagement from '../features/super-admin/AdminManagement';

const RoutePlaceholder: React.FC<{ title: string }> = ({ title }) => (
  <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
    <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
    <p className="mt-2 text-gray-500">This page is not available yet.</p>
    <Link to="/" className="mt-6 text-blue-600 hover:underline">
      Return home
    </Link>
  </main>
);

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* ── Public ─────────────────────────────────────────── */}
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<SearchParking />} />
      <Route path="/parking/:id" element={<ParkingDetails />} />
      <Route path="/select-slot/:id" element={<SelectSlot />} />
      <Route path="/booking-summary" element={<RoutePlaceholder title="Booking summary" />} />
      <Route path="/payment" element={<RoutePlaceholder title="Payment" />} />
      <Route path="/booking-success" element={<RoutePlaceholder title="Booking complete" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/otp" element={<OTP />} />
      <Route path="/403" element={<Forbidden />} />

      {/* ── Authenticated (any role) ──────────────────────── */}
      <Route path="/dashboard" element={<ProtectedRoute><DriverDashboard /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><RoutePlaceholder title="Profile" /></ProtectedRoute>} />
      <Route path="/my-bookings" element={<ProtectedRoute><RoutePlaceholder title="My bookings" /></ProtectedRoute>} />
      <Route path="/my-vehicles" element={<ProtectedRoute><RoutePlaceholder title="My vehicles" /></ProtectedRoute>} />
      <Route path="/booking/:id" element={<ProtectedRoute><RoutePlaceholder title="Booking details" /></ProtectedRoute>} />

      {/* ── SUPER_ADMIN only ──────────────────────────────── */}
      <Route path="/super-admin" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><SuperAdminDashboard /></RoleRoute>} />
      <Route path="/super-admin/admins" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><AdminManagement /></RoleRoute>} />

      {/* ── ADMIN + SUPER_ADMIN — parking management ──────── */}
      <Route path="/admin" element={<RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}><AdminDashboard /></RoleRoute>} />

      <Route path="/admin/sites" element={<RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}><AdminSites /></RoleRoute>} />
      <Route path="/admin/sites/new" element={<RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}><AdminSiteForm /></RoleRoute>} />
      <Route path="/admin/sites/:id" element={<RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}><AdminSiteDetails /></RoleRoute>} />
      <Route path="/admin/sites/:id/edit" element={<RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}><AdminSiteForm /></RoleRoute>} />
      <Route path="/admin/sites/:id/slots" element={<RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}><AdminSlots /></RoleRoute>} />

      <Route path="/admin/bookings" element={<RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}><AdminPlaceholder title="Bookings" /></RoleRoute>} />

      {/* ── Fallback ──────────────────────────────────────── */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;