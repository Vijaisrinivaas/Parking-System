import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { useAuth } from '../../features/auth/useAuth';
import { getRoleDashboard } from '../../utils/roleRoutes';
import type { Role } from '../../features/auth/authTypes';

const roleBadgeVariant = (
  role: Role | undefined
): 'info' | 'warning' | 'success' => {
  if (role === 'SUPER_ADMIN') return 'warning';
  if (role === 'ADMIN') return 'info';
  return 'success';
};

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const goToAuth = () => navigate('/login');
  const { user, isAuthenticated, logout } = useAuth();

  const navLinks = [
    { label: 'Find Parking', href: '/search' },
    { label: 'For Owners', href: '/owners' },
    { label: 'For Business', href: '/business' },
    { label: 'How It Works', href: '/how-it-works' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setUserMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Auto-dismiss logout toast
  useEffect(() => {
    if (!logoutError) return;
    const t = setTimeout(() => setLogoutError(''), 5000);
    return () => clearTimeout(t);
  }, [logoutError]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : 'Logout request failed'
      );
    } finally {
      setUserMenuOpen(false);
      setMobileMenuOpen(false);
      navigate('/');
    }
  };

  const dashboardLink = user ? getRoleDashboard(user.role) : null;

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b transition-all duration-200 ${
          scrolled
            ? 'border-gray-200 shadow-sm'
            : 'border-gray-100 shadow-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* ─── Logo ─── */}
            <Link
              to="/"
              className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-xl"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 blur-md group-hover:opacity-60 transition-opacity duration-300" />
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
                  <span className="text-white font-bold text-lg">V</span>
                </div>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-gray-900 font-bold text-lg tracking-tight">
                  V-Accel
                </span>
                <span className="text-[10px] text-gray-500 font-semibold tracking-widest uppercase">
                  Parking Network
                </span>
              </div>
            </Link>

            {/* ─── Desktop nav ─── */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.href}
                  className={({ isActive }) =>
                    `relative px-3 py-2 text-sm font-medium rounded-lg transition-colors group ${
                      isActive
                        ? 'text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={`absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-blue-600 transition-transform origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
              {dashboardLink && (
                <NavLink
                  to={dashboardLink}
                  className={({ isActive }) =>
                    `ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-blue-600 hover:bg-blue-50'
                    }`
                  }
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  Dashboard
                </NavLink>
              )}
            </nav>

            {/* ─── Desktop actions ─── */}
            <div className="hidden lg:flex items-center gap-2">
              {!isAuthenticated ? (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={goToAuth}
                    className="!font-semibold"
                  >
                    Sign In
                  </Button>
                  <Button size="sm" onClick={goToAuth} className="!font-semibold">
                    Get Started
                  </Button>
                </>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen((v) => !v)}
                    aria-haspopup="menu"
                    aria-expanded={userMenuOpen}
                    className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-xl hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors"
                  >
                    <div className="relative">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center shadow-sm ring-2 ring-white">
                        <span className="text-white font-bold text-sm">
                          {(user?.name?.[0] || 'U').toUpperCase()}
                        </span>
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-900 max-w-[120px] truncate">
                        {user?.name}
                      </p>
                      {user?.role && (
                        <Badge variant={roleBadgeVariant(user.role)}>
                          {user.role.replace('_', ' ')}
                        </Badge>
                      )}
                    </div>
                    <svg
                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                        userMenuOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {userMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setUserMenuOpen(false)}
                        aria-hidden="true"
                      />
                      <div
                        role="menu"
                        className="absolute right-0 mt-2 w-64 z-50 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-1"
                      >
                        {/* Header block */}
                        <div className="px-4 py-3.5 bg-gradient-to-br from-blue-50 to-indigo-50 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center shrink-0">
                              <span className="text-white font-bold text-sm">
                                {(user?.name?.[0] || 'U').toUpperCase()}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate">
                                {user?.name}
                              </p>
                              {user?.role && (
                                <div className="mt-0.5">
                                  <Badge variant={roleBadgeVariant(user.role)}>
                                    {user.role.replace('_', ' ')}
                                  </Badge>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Main links */}
                        <div className="py-1.5">
                          {dashboardLink && (
                            <Link
                              to={dashboardLink}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                              <svg
                                className="w-4 h-4 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                />
                              </svg>
                              Dashboard
                            </Link>
                          )}
                          <Link
                            to="/profile"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          >
                            <svg
                              className="w-4 h-4 text-gray-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                              />
                            </svg>
                            My Profile
                          </Link>
                          {user?.role === 'DRIVER' && (
                            <>
                              <Link
                                to="/my-vehicles"
                                onClick={() => setUserMenuOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                              >
                                <svg
                                  className="w-4 h-4 text-gray-400"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7h8m-8 5h8m-8 5h4M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                                  />
                                </svg>
                                My Vehicles
                              </Link>
                              <Link
                                to="/my-bookings"
                                onClick={() => setUserMenuOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                              >
                                <svg
                                  className="w-4 h-4 text-gray-400"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                  />
                                </svg>
                                My Bookings
                              </Link>
                            </>
                          )}
                        </div>

                        {/* Logout */}
                        <div className="border-t border-gray-100 p-1.5">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                              />
                            </svg>
                            Logout
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* ─── Mobile toggle ─── */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* ─── Mobile menu ─── */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-100">
              <nav className="flex flex-col gap-1">
                <p className="px-3 pt-1 pb-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Menu
                </p>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.href}
                    className={({ isActive }) =>
                      `px-3 py-2.5 text-sm font-medium rounded-lg transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                ))}
                {dashboardLink && (
                  <NavLink
                    to={dashboardLink}
                    className={({ isActive }) =>
                      `px-3 py-2.5 text-sm font-semibold rounded-lg flex items-center gap-2 transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-blue-600 hover:bg-blue-50'
                      }`
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                    Dashboard
                  </NavLink>
                )}

                {!isAuthenticated ? (
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                    <Button variant="outline" size="sm" fullWidth onClick={goToAuth}>
                      Sign In
                    </Button>
                    <Button size="sm" fullWidth onClick={goToAuth}>
                      Get Started
                    </Button>
                  </div>
                ) : (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="px-3 pb-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      Account
                    </p>
                    <div className="px-3 py-2.5 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center gap-3 mb-1">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center shrink-0 ring-2 ring-white">
                        <span className="text-white font-bold text-sm">
                          {(user?.name?.[0] || 'U').toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {user?.name}
                        </p>
                        {user?.role && (
                          <div className="mt-0.5">
                            <Badge variant={roleBadgeVariant(user.role)}>
                              {user.role.replace('_', ' ')}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                    >
                      My Profile
                    </Link>
                    {user?.role === 'DRIVER' && (
                      <>
                        <Link
                          to="/my-vehicles"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                        >
                          My Vehicles
                        </Link>
                        <Link
                          to="/my-bookings"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                        >
                          My Bookings
                        </Link>
                      </>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* ─── Logout error toast ─── */}
      {logoutError && (
        <div
          role="alert"
          className="fixed bottom-4 right-4 z-[60] flex items-start gap-3 rounded-xl bg-white border border-red-200 px-4 py-3 shadow-xl max-w-sm animate-in fade-in slide-in-from-bottom-2"
        >
          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
            <svg
              className="w-4 h-4 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900">Logout failed</p>
            <p className="text-xs text-gray-600 mt-0.5 break-words">{logoutError}</p>
          </div>
          <button
            onClick={() => setLogoutError('')}
            className="text-gray-400 hover:text-gray-600 shrink-0"
            aria-label="Dismiss"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}
    </>
  );
};

export default Header;