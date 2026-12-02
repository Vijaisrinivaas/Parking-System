import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../features/auth/useAuth';
import type { Role } from '../../features/auth/authTypes';

interface NavItem {
  label: string;
  to: string;
  end?: boolean;
  icon: React.ReactNode;
}

const icon = (path: string) => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
);

const ICONS = {
  dashboard: icon('M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'),
  users: icon('M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'),
  sites: icon('M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'),
  slots: icon('M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z'),
  bookings: icon('M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'),
  profile: icon('M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'),
  vehicle: icon('M8 7h8m-8 5h8m-8 5h4M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z'),
  search: icon('M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'),
};

function getNavForRole(role: Role | undefined): NavItem[] {
  switch (role) {
    case 'SUPER_ADMIN':
      return [
        { label: 'Dashboard', to: '/super-admin', end: true, icon: ICONS.dashboard },
        { label: 'Admin Management', to: '/super-admin/admins', icon: ICONS.users },
      ];
    case 'ADMIN':
      return [
        { label: 'Dashboard', to: '/admin', end: true, icon: ICONS.dashboard },
        { label: 'Parking Sites', to: '/admin/sites', icon: ICONS.sites },
        { label: 'Slots', to: '/admin/slots', icon: ICONS.slots },
        { label: 'Bookings', to: '/admin/bookings', icon: ICONS.bookings },
      ];
    case 'DRIVER':
      return [
        { label: 'Dashboard', to: '/dashboard', end: true, icon: ICONS.dashboard },
        { label: 'Search Parking', to: '/search', icon: ICONS.search },
        { label: 'My Bookings', to: '/my-bookings', icon: ICONS.bookings },
        { label: 'My Vehicles', to: '/my-vehicles', icon: ICONS.vehicle },
        { label: 'Profile', to: '/profile', icon: ICONS.profile },
      ];
    default:
      return [];
  }
}

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const items = getNavForRole(user?.role);

  const sectionLabel =
    user?.role === 'SUPER_ADMIN'
      ? 'Super Admin'
      : user?.role === 'ADMIN'
      ? 'Administration'
      : 'My Account';

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-white border-r border-gray-100 min-h-screen">
      <div className="h-16 lg:h-20 px-6 flex items-center border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
            <span className="text-white font-bold text-lg">V</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-gray-900 font-bold text-sm">V-Accel</span>
            <span className="text-[9px] text-gray-500 font-medium tracking-widest uppercase">
              {sectionLabel}
            </span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-gray-100">
        <div className="px-3 py-2 rounded-xl bg-gray-50">
          <p className="text-xs text-gray-500">Signed in as</p>
          <p className="text-sm font-semibold text-gray-900 truncate">
            {user?.name}
          </p>
          <p className="text-[11px] text-blue-600 font-semibold mt-0.5">
            {user?.role.replace('_', ' ')}
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;