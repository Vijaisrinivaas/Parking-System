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

interface NavSection {
  heading: string;
  items: NavItem[];
}

const icon = (path: string) => (
  <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
  providers: icon('M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5'),
  approvals: icon('M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'),
  pricing: icon('M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'),
  settings: icon('M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'),
  reports: icon('M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'),
  staff: icon('M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z'),
};

function getSectionsForRole(role: Role | undefined): NavSection[] {
  switch (role) {
    case 'SUPER_ADMIN':
      return [
        {
          heading: 'Overview',
          items: [{ label: 'Dashboard', to: '/super-admin', end: true, icon: ICONS.dashboard }],
        },
        {
          heading: 'User Management',
          items: [
            { label: 'Admins', to: '/super-admin/admins', icon: ICONS.users },
            { label: 'Drivers / Users', to: '/super-admin/users', icon: ICONS.profile },
            { label: 'Providers', to: '/super-admin/providers', icon: ICONS.providers },
          ],
        },
        {
          heading: 'Parking Management',
          items: [
            { label: 'All Parking Sites', to: '/super-admin/sites', icon: ICONS.sites },
            { label: 'Zones & Slots', to: '/super-admin/slots', icon: ICONS.slots },
            { label: 'Bookings', to: '/super-admin/bookings', icon: ICONS.bookings },
            { label: 'Staff', to: '/super-admin/staff', icon: ICONS.staff },
            { label: 'Pricing', to: '/super-admin/pricing', icon: ICONS.pricing },
          ],
        },
        {
          heading: 'Control Centre',
          items: [
            { label: 'Approvals', to: '/super-admin/approvals', icon: ICONS.approvals },
            { label: 'Reports & Analytics', to: '/super-admin/reports', icon: ICONS.reports },
            { label: 'Settings', to: '/super-admin/settings', icon: ICONS.settings },
          ],
        },
      ];

    case 'ADMIN':
      return [
        {
          heading: 'Overview',
          items: [{ label: 'Dashboard', to: '/admin', end: true, icon: ICONS.dashboard }],
        },
        {
          heading: 'Assigned Management',
          items: [
            { label: 'Assigned Sites', to: '/admin/sites', icon: ICONS.sites },
            { label: 'Providers', to: '/admin/providers', icon: ICONS.providers },
          ],
        },
        {
          heading: 'Parking Operations',
          items: [
            { label: 'Zones & Slots', to: '/admin/slots', icon: ICONS.slots },
            { label: 'Bookings', to: '/admin/bookings', icon: ICONS.bookings },
            { label: 'Staff', to: '/admin/staff', icon: ICONS.staff },
            { label: 'Pricing', to: '/admin/pricing', icon: ICONS.pricing },
          ],
        },
        {
          heading: 'Reports',
          items: [
            { label: 'Reports', to: '/admin/reports', icon: ICONS.reports },
            { label: 'Settings', to: '/admin/settings', icon: ICONS.settings },
          ],
        },
      ];

    case 'DRIVER':
      return [
        {
          heading: 'Overview',
          items: [{ label: 'Dashboard', to: '/dashboard', end: true, icon: ICONS.dashboard }],
        },
        {
          heading: 'Parking',
          items: [
            { label: 'Find Parking', to: '/search', icon: ICONS.search },
            { label: 'My Bookings', to: '/my-bookings', icon: ICONS.bookings },
            { label: 'My Vehicles', to: '/my-vehicles', icon: ICONS.vehicle },
          ],
        },
        {
          heading: 'Account',
          items: [{ label: 'Profile', to: '/profile', icon: ICONS.profile }],
        },
      ];

    default:
      return [];
  }
}

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const sections = getSectionsForRole(user?.role);

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-white border-r border-gray-100 min-h-screen">
      <nav className="flex-1 px-3 py-6 space-y-6 overflow-y-auto">
        {sections.map((section) => (
          <div key={section.heading}>
            <p className="px-3 pb-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              {section.heading}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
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
            </div>
          </div>
        ))}
      </nav>
      <div className="px-3 pb-6">
        <div className="border-t border-gray-100 pt-4 px-2">
          <p className="text-xs text-gray-400">Need help?</p>
          <a
            href="/"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 mt-1 inline-block"
          >
            Contact Support
          </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;