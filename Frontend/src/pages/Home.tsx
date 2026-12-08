import React, { useEffect, useState } from 'react';
import PublicNavbar from '../components/layout/PublicNavbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/useAuth';
import { getRoleDashboard } from '../utils/roleRoutes';
import { getParkingSites, getParkingSlots } from '../features/parking/parkingService';
import type { ParkingSite } from '../features/parking/parkingTypes';

interface ParkingPreviewSite extends ParkingSite {
  availableSlots: number;
  totalSlots: number;
}

// TEMPORARY: decorative chart bars only; financial figures are not backend data.
const EARNINGS_CHART_PREVIEW = [40, 55, 45, 70, 60, 85, 75, 95, 80, 100, 90, 110];

const Home: React.FC = () => {
  const [vehicleType, setVehicleType] = useState<'car' | 'bike'>('car');
  const [previewSites, setPreviewSites] = useState<ParkingPreviewSite[]>([]);
  const [previewError, setPreviewError] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    const loadPreview = async () => {
      try {
        const sites = await getParkingSites();
        const withAvailability = await Promise.all(sites.slice(0, 3).map(async (site) => {
          const slots = await getParkingSlots(site.id);
          return {
            ...site,
            totalSlots: slots.length,
            availableSlots: slots.filter((slot) => slot.status === 'AVAILABLE').length,
          };
        }));
        setPreviewSites(withAvailability);
      } catch (error) {
        setPreviewError(error instanceof Error ? error.message : 'Unable to load parking sites');
      }
    };

    void loadPreview();
  }, []);

  /**
   * Every "go somewhere requiring login" action calls this.
   * - If already logged in, send to the role dashboard.
   * - Otherwise send to /login.
   */
  const goToAuth = () => {
    if (isAuthenticated) {
      navigate(getRoleDashboard(user?.role));
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <PublicNavbar />

      {/* ─── HERO SECTION ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="absolute inset-0 opacity-[0.07]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>

        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <Badge variant="info" className="!bg-blue-500/20 !text-blue-200 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse" />
                Live in Taramani & Perungudi
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                Find parking before you{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  reach your destination
                </span>
              </h1>

              <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
                Book verified parking slots across Chennai. Or just drive in and pay at the gate.
                One platform for drivers, property owners, and parking operators.
              </p>

              {/* Search box */}
              <div className="mt-8 bg-white rounded-2xl p-2 shadow-2xl shadow-black/20 max-w-xl">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                    <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Enter area, landmark or site..."
                      className="flex-1 bg-transparent text-gray-900 placeholder-gray-400 text-sm focus:outline-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') navigate('/search');
                      }}
                    />
                  </div>
                  <Button size="md" className="shrink-0" onClick={() => navigate('/search')}>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Search
                  </Button>
                </div>
                <div className="flex items-center gap-4 px-4 pt-2 pb-1 flex-wrap">
                  <span className="text-xs text-gray-400 font-medium">Quick:</span>
                  {['Taramani', 'Perungudi', 'T. Nagar', 'Velachery'].map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => navigate('/search')}
                      className="text-xs text-gray-500 hover:text-blue-600 font-medium transition-colors"
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trust stats */}
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                {[
                  { value: '92L+', label: 'Vehicles in Chennai' },
                  { value: '3', label: 'Operating models' },
                  { value: '100%', label: 'Digital receipts' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: visual mockup */}
            <div className="relative hidden lg:block">
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">V</span>
                      </div>
                      <span className="text-white font-semibold text-sm">Find Parking</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20" />
                  </div>
                </div>

                <div className="px-6 pt-5">
                  <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setVehicleType('car')}
                      className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                        vehicleType === 'car' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'
                      }`}
                    >
                      🚗 Car
                    </button>
                    <button
                      type="button"
                      onClick={() => setVehicleType('bike')}
                      className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                        vehicleType === 'bike' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'
                      }`}
                    >
                      🏍️ Bike
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  {previewError ? (
                    <p className="text-sm text-gray-500">{previewError}</p>
                  ) : previewSites.map((site) => (
                    <button
                      type="button"
                      key={site.id}
                      onClick={() => navigate('/search')}
                      className="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-colors cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center shrink-0">
                        <span className="text-xl">P</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-gray-900 truncate">{site.name}</p>
                        </div>
                        <p className="text-xs text-gray-500">{site.area || site.address} · {site.availableSlots} available</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-gray-900">{site.availableSlots}</p>
                        <p className="text-[10px] text-gray-400">of {site.totalSlots} slots</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="px-6 pb-6">
                  <Button fullWidth size="md" onClick={() => navigate('/search')}>
                    Book Now
                  </Button>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Slot confirmed</p>
                  <p className="text-xs text-gray-500">QR sent to your phone</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OPERATING MODELS ─── */}
      <section id="how" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="info">Three operating models</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              One platform, every parking model
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Whether you have your own guards or want us to run everything, V-Accel adapts to your site.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                name: 'Network Partner',
                tag: 'Best for homes & small lots',
                desc: 'List your space, set your price, keep your staff. We bring discovery, bookings and payments.',
                features: ['Commission-based bookings', 'Owner-managed pricing', 'Optional POS tools', 'Low risk, quick setup'],
                accent: 'from-emerald-500 to-teal-600',
                badge: 'Low risk',
                badgeVariant: 'success' as const,
              },
              {
                name: 'Managed Partner',
                tag: 'Best for offices & hospitals',
                desc: 'Your staff, our SOPs. We provide software, monitoring, pricing and reconciliation.',
                features: ['Managed fee and collection terms', 'Platform-configured pricing', 'POS included', 'Medium risk'],
                accent: 'from-blue-500 to-indigo-600',
                badge: 'Best ROI',
                badgeVariant: 'info' as const,
                featured: true,
              },
              {
                name: 'Fully Managed',
                tag: 'Best for large commercial lots',
                desc: 'We run everything — staff, operations, pricing, collections. You just receive your share.',
                features: ['Revenue-share agreement', 'V-Accel staff & operations', 'Contract terms by agreement', 'High revenue potential'],
                accent: 'from-violet-500 to-purple-600',
                badge: 'Max revenue',
                badgeVariant: 'warning' as const,
              },
            ].map((model) => (
              <Card
                key={model.name}
                hover
                className={`p-8 relative overflow-hidden ${model.featured ? 'ring-2 ring-blue-500' : ''}`}
              >
                {model.featured && (
                  <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                    POPULAR
                  </div>
                )}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${model.accent} flex items-center justify-center mb-6`}>
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <Badge variant={model.badgeVariant}>{model.badge}</Badge>
                <h3 className="mt-4 text-xl font-bold text-gray-900">{model.name}</h3>
                <p className="text-sm text-gray-500 font-medium mt-1">{model.tag}</p>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{model.desc}</p>
                <ul className="mt-6 space-y-2.5">
                  {model.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm text-gray-700">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={model.featured ? 'primary' : 'outline'}
                  fullWidth
                  className="mt-8"
                  onClick={() => navigate('/#owners')}
                >
                  Learn More
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="find" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="success">Simple process</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Park in four simple steps
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              From search to slot confirmation, everything happens in under a minute.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                step: '01',
                title: 'Search',
                desc: 'Enter your destination or use your current location to see nearby verified parking.',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'Compare',
                desc: 'View live availability, hourly rates, photos, and reviews for each site.',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: 'Book',
                desc: 'Select your slot and duration, pay securely via UPI or card, and get a QR code.',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                ),
              },
              {
                step: '04',
                title: 'Park',
                desc: 'Drive in, scan your QR at the gate, and park. Extend anytime from the app.',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((item, idx) => (
              <div key={item.step} className="relative">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white">
                      {item.icon}
                    </div>
                    <span className="text-3xl font-bold text-gray-200">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 text-gray-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOR OWNERS / BUSINESS ─── */}
      <section id="owners" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <Badge variant="warning">For property owners</Badge>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
                Earn from idle parking space
              </h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Turn unused parking into recurring income. Get professional management without hiring a parking company — and stop cash leakage with digital reconciliation.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { title: 'Zero setup cost', desc: 'Start as a Network Partner with no upfront investment. Upgrade as you grow.' },
                  { title: 'Digital collections', desc: 'Every rupee recorded. Walk-ins via POS, app bookings via V-Accel. Weekly payouts.' },
                  { title: 'Professional SOPs', desc: 'Our procedures, training, and monitoring keep your site running smoothly.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-600 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button onClick={goToAuth}>List Your Space</Button>
                <Button variant="outline" onClick={() => navigate('/#business')}>
                  View Pricing
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-blue-200 text-sm font-medium">Monthly earnings</p>
                    <p className="text-white text-3xl font-bold mt-1">—</p>
                  </div>
                  <Badge variant="success" className="!bg-emerald-400/20 !text-emerald-200">
                    Preview
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-blue-200 text-xs font-medium">App bookings</p>
                    <p className="text-white text-xl font-bold mt-1">—</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-blue-200 text-xs font-medium">Walk-ins (POS)</p>
                    <p className="text-white text-xl font-bold mt-1">—</p>
                  </div>
                </div>

                <div className="flex items-end gap-2 h-24">
                  {EARNINGS_CHART_PREVIEW.map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-blue-400 to-cyan-300 rounded-t-md opacity-80"
                      style={{ height: `${(h / 110) * 100}%` }}
                    />
                  ))}
                </div>
                <p className="text-blue-200 text-xs mt-3 text-center">Illustrative preview</p>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 max-w-[200px]">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold text-gray-900">Settlement information</span>
                </div>
                <p className="text-xs text-gray-500">Available after account setup</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BUSINESS / CORPORATE ─── */}
      <section id="business" className="py-20 lg:py-28 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 25% 25%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 75% 75%, #06b6d4 0%, transparent 50%)',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="info" className="!bg-cyan-500/20 !text-cyan-200">
                For companies & fleets
              </Badge>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white tracking-tight">
                One contract. One GST invoice.
              </h2>
              <p className="mt-4 text-lg text-slate-300 leading-relaxed">
                Employee parking, visitor parking, and fleet slots — all under one corporate account with consolidated billing and cost-centre reports.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {[
                  { title: 'Corporate Passes', desc: 'Employer-paid parking with volume discounts' },
                  { title: 'Fleet Solutions', desc: 'Bulk night & day slots for cab and delivery fleets' },
                  { title: 'Campus Management', desc: 'Visitor parking for tech parks & hospitals' },
                  { title: 'API Access', desc: 'Integrate with HR and fleet management systems' },
                ].map((item) => (
                  <div key={item.title} className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button onClick={goToAuth}>Talk to Sales</Button>
                <Button
                  variant="outline"
                  className="!border-white/20 !text-white hover:!border-white/40 hover:!text-white"
                  onClick={() => navigate('/#business')}
                >
                  View Enterprise Plans
                </Button>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold">Corporate Dashboard</h3>
                <Badge variant="info" className="!bg-blue-400/20 !text-blue-200">Illustrative preview</Badge>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Active passes', value: '—', change: '' },
                  { label: 'Employee parking', value: '—', change: '' },
                  { label: 'Visitor passes', value: '—', change: '' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                    <span className="text-sm text-slate-300">{row.label}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-white font-semibold">{row.value}</span>
                      <span className="text-xs text-emerald-400">{row.change}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Invoice totals appear after backend billing integration</p>
                    <p className="text-white text-xl font-bold mt-1">—</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="!border-white/20 !text-white hover:!border-white/40"
                    onClick={goToAuth}
                  >
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRICING / RATES ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="info">Transparent pricing</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Simple rates for every driver
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Rates are configured per site and returned by the backend.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { type: 'Two-wheeler', icon: '🏍️' },
              { type: 'Car', icon: '🚗' },
              { type: 'SUV / Commercial', icon: '🚙' },
              { type: 'Night Pass', icon: '🌙' },
            ].map((rate) => (
              <Card key={rate.type} hover className="p-6 text-center">
                <div className="text-4xl mb-3">{rate.icon}</div>
                <h3 className="font-bold text-gray-900">{rate.type}</h3>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Hourly</span>
                    <span className="font-semibold text-gray-900">Site-defined</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Daily</span>
                    <span className="font-semibold text-gray-900">Site-defined</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Monthly</span>
                    <span className="font-semibold text-gray-900">Site-defined</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Any applicable booking fees and final prices are determined by the backend.
            </p>
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Ready to park smarter?
          </h2>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            Join thousands of drivers finding verified parking across Chennai. Or list your space and start earning today.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="!bg-white !text-blue-700 !font-semibold shadow-lg shadow-black/10 transition-all duration-200 hover:!bg-blue-50 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/20 active:translate-y-0 active:shadow-lg"
              onClick={goToAuth}
            >
              Find Parking Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="!border-white/40 !bg-transparent !text-white !font-semibold transition-all duration-200 hover:!bg-white/15 hover:!border-white/80 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:translate-y-0 active:scale-100 active:shadow-md"
              onClick={goToAuth}
            >
              List Your Space
            </Button>
          </div>
          <p className="mt-6 text-sm text-blue-200">
            No credit card required · Free for Network Partners · Cancel anytime
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;