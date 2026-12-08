import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import ProfileDropdown from './ProfileDropdown';
import { useAuth } from '../../features/auth/useAuth';
import { getRoleDashboard } from '../../utils/roleRoutes';

const PublicNavbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const goToAuth = () => navigate('/login');
  const { user, isAuthenticated } = useAuth();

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

  const dashboardLink = user ? getRoleDashboard(user.role) : '/';

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b transition-all duration-200 ${
        scrolled ? 'border-gray-200 shadow-sm' : 'border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Logo */}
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
              <span className="text-gray-900 font-bold text-lg tracking-tight">V-Accel</span>
              <span className="text-[10px] text-gray-500 font-semibold tracking-widest uppercase">
                Parking Network
              </span>
            </div>
          </Link>

          {/* Public nav — ALWAYS visible */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.href}
                className={({ isActive }) =>
                  `relative px-3 py-2 text-sm font-medium rounded-lg transition-colors group ${
                    isActive ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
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
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-2">
            {!isAuthenticated ? (
              <>
                <Button variant="ghost" size="sm" onClick={goToAuth} className="!font-semibold">
                  Sign In
                </Button>
                <Button size="sm" onClick={goToAuth} className="!font-semibold">
                  Get Started
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                {/* Dashboard button (exactly like your screenshot) */}
                <Link
                  to={dashboardLink}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  Dashboard
                </Link>
                {/* Avatar Dropdown */}
                <ProfileDropdown showDashboard={false} showVisitWebsite={false} />
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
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

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-1">
              {/* Public links always shown on mobile too */}
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.href}
                  className={({ isActive }) =>
                    `px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              
              {!isAuthenticated ? (
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                  <Button variant="outline" size="sm" fullWidth onClick={goToAuth}>Sign In</Button>
                  <Button size="sm" fullWidth onClick={goToAuth}>Get Started</Button>
                </div>
              ) : (
                <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                  <Link
                    to={dashboardLink}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2.5 text-sm font-semibold text-blue-600 bg-blue-50 rounded-lg"
                  >
                    Go to Dashboard
                  </Link>
                  <div className="px-1 py-1">
                    <ProfileDropdown showDashboard={false} showVisitWebsite={false} />
                  </div>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default PublicNavbar;