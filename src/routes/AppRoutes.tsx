import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import SearchParking from '../pages/SearchParking';
import ParkingDetails from '../pages/ParkingDetails';
import SelectSlot from '../pages/SelectSlot';
import BookingSummary from '../pages/BookingSummary';
import Payment from '../pages/Payment';
import BookingSuccess from '../pages/BookingSuccess';
import MyBookings from '../pages/MyBookings';
import BookingDetails from '../pages/BookingDetails';
import Profile from '../pages/Profile';
import MyVehicles from '../pages/MyVehicles';
import Forbidden from '../pages/Forbidden';
import DriverDashboard from '../pages/driver/DriverDashboard';
import AdminPlaceholder from '../pages/admin/AdminPlaceholder';
import Login from '../features/auth/Login';
import OTP from '../features/auth/OTP';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
import AdminDashboard from '../features/admin/Dashboard';
import SuperAdminDashboard from '../features/super-admin/SuperAdminDashboard';
import AdminManagement from '../features/super-admin/AdminManagement';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* ── Public ─────────────────────────────────────────── */}
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<SearchParking />} />
      <Route path="/parking/:id" element={<ParkingDetails />} />
      <Route path="/select-slot/:id" element={<SelectSlot />} />
      <Route path="/booking-summary" element={<BookingSummary />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/booking-success" element={<BookingSuccess />} />
      <Route path="/login" element={<Login />} />
      <Route path="/otp" element={<OTP />} />
      <Route path="/403" element={<Forbidden />} />

      {/* ── Authenticated (any role) ──────────────────────── */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DriverDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-bookings"
        element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-vehicles"
        element={
          <ProtectedRoute>
            <MyVehicles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/booking/:id"
        element={
          <ProtectedRoute>
            <BookingDetails />
          </ProtectedRoute>
        }
      />

      {/* ── SUPER_ADMIN only ──────────────────────────────── */}
      <Route
        path="/super-admin"
        element={
          <RoleRoute allowedRoles={['SUPER_ADMIN']}>
            <SuperAdminDashboard />
          </RoleRoute>
        }
      />
      <Route
        path="/super-admin/admins"
        element={
          <RoleRoute allowedRoles={['SUPER_ADMIN']}>
            <AdminManagement />
          </RoleRoute>
        }
      />

      {/* ── ADMIN + SUPER_ADMIN ───────────────────────────── */}
      <Route
        path="/admin"
        element={
          <RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
            <AdminDashboard />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/sites"
        element={
          <RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
            <AdminPlaceholder title="Parking Sites" />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/slots"
        element={
          <RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
            <AdminPlaceholder title="Parking Slots" />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/bookings"
        element={
          <RoleRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
            <AdminPlaceholder title="Bookings" />
          </RoleRoute>
        }
      />

      {/* ── Fallback ──────────────────────────────────────── */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;