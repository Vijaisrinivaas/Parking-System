import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { useAuth } from '../../features/auth/useAuth';
import { getRoleDashboard } from '../../utils/roleRoutes';
import type { Role } from '../../features/auth/authTypes';

const roleBadgeVariant = (role: Role | undefined): 'info' | 'warning' | 'success' => {
  if (role === 'SUPER_ADMIN') return 'warning';
  if (role === 'ADMIN') return 'info';
  return 'success';
};

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const navigate = useNavigate();
  const goToAuth = () => navigate('/login');
  const { user, isAuthenticated, logout } = useAuth();

  const navLinks = [
    { label: 'Find Parking', href: '/search' },
    { label: 'For Owners', href: '/#owners' },
    { label: 'For Business', href: '/#business' },
    { label: 'How It Works', href: '/#how' },
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Logout request failed');
    } finally {
      setUserMenuOpen(false);
      setMobileMenuOpen(false);
      navigate('/');
    }
  };

  const dashboardLink = user ? getRoleDashboard(user.role) : null;

  return (
    <>
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-gray-900 font-bold text-lg tracking-tight">V-Accel</span>
              <span className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">
                Parking Network
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {dashboardLink && (
              <Link
                to={dashboardLink}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                Dashboard
              </Link>
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <Button variant="ghost" size="sm" onClick={goToAuth}>Sign In</Button>
                <Button size="sm" onClick={goToAuth}>Get Started</Button>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className="flex items-center gap-3 px-2.5 py-1.5 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-sm">
                    <span className="text-white font-bold text-sm">
                      {(user?.name?.[0] || 'U').toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                    {user?.role && (
                      <Badge variant={roleBadgeVariant(user.role)}>
                        {user.role.replace('_', ' ')}
                      </Badge>
                    )}
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                      {user?.role && (
                        <div className="mt-1">
                          <Badge variant={roleBadgeVariant(user.role)}>
                            {user.role.replace('_', ' ')}
                          </Badge>
                        </div>
                      )}
                    </div>
                    {dashboardLink && (
                      <Link
                        to={dashboardLink}
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Dashboard
                      </Link>
                    )}
                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      My Profile
                    </Link>
                    {user?.role === 'DRIVER' && (
                      <>
                        <Link
                          to="/my-vehicles"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          My Vehicles
                        </Link>
                        <Link
                          to="/my-bookings"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          My Bookings
                        </Link>
                      </>
                    )}
                    <div className="my-1 border-t border-gray-100" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {dashboardLink && (
                <Link
                  to={dashboardLink}
                  className="px-3 py-2.5 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
              )}
              {!isAuthenticated ? (
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                  <Button variant="outline" size="sm" fullWidth onClick={goToAuth}>Sign In</Button>
                  <Button size="sm" fullWidth onClick={goToAuth}>Get Started</Button>
                </div>
              ) : (
                <div className="mt-3 pt-3 border-t border-gray-100 space-y-1">
                  <div className="px-3 py-2.5 rounded-lg bg-gray-50 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shrink-0">
                      <span className="text-white font-bold text-sm">
                        {(user?.name?.[0] || 'U').toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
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
                    className="w-full text-left px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg"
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
    {logoutError && (
      <div role="alert" className="fixed bottom-4 right-4 z-50 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 shadow-lg">
        Logout request failed: {logoutError}
      </div>
    )}
    </>
  );
};

export default Header;