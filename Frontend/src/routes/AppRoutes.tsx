import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import ForOwners from '../pages/ForOwners';
import ForBusiness from '../pages/ForBusiness';
import HowItWorks from '../pages/HowItWorks';

import SearchParking from '../pages/SearchParking';
import ParkingDetails from '../pages/ParkingDetails';
import SelectSlot from '../pages/SelectSlot';
// import BookingSummary from '../pages/BookingSummary';
// import Payment from '../pages/Payment';
// import BookingSuccess from '../pages/BookingSuccess';
// import MyBookings from '../pages/MyBookings';
// import BookingDetails from '../pages/BookingDetails';
// import Profile from '../pages/Profile';
// import MyVehicles from '../pages/MyVehicles';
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
import ProviderManagement from '../features/parking-owner/ProviderManagement';
import ApprovalQueue from '../features/parking-owner/ApprovalQueue';
import ApprovalDetails from '../features/parking-owner/ApprovalDetails';
import AllSites from '../features/parking-owner/AllSites';
import PricingManagement from '../features/parking-owner/PricingManagement';

const ADMIN_OR_SUPER = ['ADMIN', 'SUPER_ADMIN'] as const;

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/owners" element={<ForOwners />} />
      <Route path="/business" element={<ForBusiness />} />
      <Route path="/how-it-works" element={<HowItWorks />} />

      <Route path="/search" element={<SearchParking />} />
      <Route path="/parking/:id" element={<ParkingDetails />} />
      <Route path="/select-slot/:id" element={<SelectSlot />} />
      {/* <Route path="/booking-summary" element={<BookingSummary />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/booking-success" element={<BookingSuccess />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/otp" element={<OTP />} />
      <Route path="/403" element={<Forbidden />} />

      {/* Any role */}
      <Route path="/dashboard" element={<ProtectedRoute><DriverDashboard /></ProtectedRoute>} />
      {/* <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
      <Route path="/my-vehicles" element={<ProtectedRoute><MyVehicles /></ProtectedRoute>} />
      <Route path="/booking/:id" element={<ProtectedRoute><BookingDetails /></ProtectedRoute>} /> */}

      {/* Super Admin */}
      <Route path="/super-admin" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><SuperAdminDashboard /></RoleRoute>} />
      <Route path="/super-admin/admins" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><AdminManagement /></RoleRoute>} />
      <Route path="/super-admin/providers" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><ProviderManagement /></RoleRoute>} />
      <Route path="/super-admin/sites" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><AllSites /></RoleRoute>} />
      <Route path="/super-admin/approvals" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><ApprovalQueue /></RoleRoute>} />
      <Route path="/super-admin/approvals/:id" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><ApprovalDetails /></RoleRoute>} />
      <Route path="/super-admin/pricing" element={<RoleRoute allowedRoles={['SUPER_ADMIN']}><PricingManagement /></RoleRoute>} />

      {/* Admin (existing Phase 3 routes) */}
      <Route path="/admin" element={<RoleRoute allowedRoles={[...ADMIN_OR_SUPER]}><AdminDashboard /></RoleRoute>} />
      <Route path="/admin/sites" element={<RoleRoute allowedRoles={[...ADMIN_OR_SUPER]}><AdminSites /></RoleRoute>} />
      <Route path="/admin/sites/new" element={<RoleRoute allowedRoles={[...ADMIN_OR_SUPER]}><AdminSiteForm /></RoleRoute>} />
      <Route path="/admin/sites/:id" element={<RoleRoute allowedRoles={[...ADMIN_OR_SUPER]}><AdminSiteDetails /></RoleRoute>} />
      <Route path="/admin/sites/:id/edit" element={<RoleRoute allowedRoles={[...ADMIN_OR_SUPER]}><AdminSiteForm /></RoleRoute>} />
      <Route path="/admin/sites/:id/slots" element={<RoleRoute allowedRoles={[...ADMIN_OR_SUPER]}><AdminSlots /></RoleRoute>} />
      <Route path="/admin/bookings" element={<RoleRoute allowedRoles={[...ADMIN_OR_SUPER]}><AdminPlaceholder title="Bookings" /></RoleRoute>} />

      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;