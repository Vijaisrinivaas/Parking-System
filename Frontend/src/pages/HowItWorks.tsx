import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import FAQAccordion from '../components/common/FAQAccordion';
import type { FAQItem } from '../components/common/FAQAccordion';

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (e) => e.forEach((x) => x.isIntersecting && (setShown(true), io.disconnect())),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

const HowItWorks: React.FC = () => {
  const navigate = useNavigate();
  const hero = useReveal<HTMLDivElement>();
  const journeys = useReveal<HTMLDivElement>();
  const driver = useReveal<HTMLDivElement>();
  const owner = useReveal<HTMLDivElement>();
  const business = useReveal<HTMLDivElement>();
  const behind = useReveal<HTMLDivElement>();

  const faqs: FAQItem[] = [
    { q: 'Can I book parking in advance?', a: 'Yes. Drivers can search and book parking slots ahead of time through the platform.' },
    { q: 'How do I know whether a slot is available?', a: 'Availability is shown for each parking location, zone and slot before you book.' },
    { q: 'Can I manage multiple parking locations?', a: 'Yes. Business partners can manage multiple facilities from one platform.' },
    { q: 'How can I list my parking space?', a: 'Create an owner account, submit your property details and complete verification.' },
    { q: 'Does a parking location need approval?', a: 'Yes. Every location goes through verification before it becomes visible to drivers.' },
    { q: 'Can business partners manage their own staff?', a: 'Staff management capabilities depend on the chosen partnership model.' },
    { q: 'Can staff manage offline bookings?', a: 'Operational capabilities for staff, including offline bookings, are configured during onboarding.' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />

      {/* ─── HERO ─── */}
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

        <div
          ref={hero.ref}
          className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 transition-all duration-700 ${
            hero.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <Badge variant="info" className="!bg-blue-500/20 !text-blue-200 mb-6">
                HOW IT WORKS
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                Parking Made Simple.{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  From Discovery to Booking
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
                Find parking, share available spaces or manage parking facilities — all through one connected network.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" onClick={() => navigate('/search')}>Find Parking</Button>
                <Button size="lg" variant="outline"  className="!border-white/40 !bg-transparent !text-white !font-semibold transition-all duration-200 hover:!bg-white/15 hover:!border-white/80 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:translate-y-0 active:scale-100 active:shadow-md" 
                onClick={() => navigate('/business')}>
                  Become a Partner
                </Button>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-4">
                  <span className="text-white font-semibold text-sm">Network Overview</span>
                </div>
                <div className="p-6 space-y-3">
                  {[
                    { l: 'Driver', d: 'Searching parking', c: 'from-emerald-500 to-teal-600' },
                    { l: 'Location', d: 'Tidel Park · Taramani', c: 'from-blue-500 to-indigo-600' },
                    { l: 'Slots', d: '24 available', c: 'from-violet-500 to-purple-600' },
                    { l: 'Booking', d: 'Confirmed ✓', c: 'from-amber-500 to-orange-600' },
                  ].map((r) => (
                    <div key={r.l} className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.c} flex items-center justify-center shrink-0`}>
                        <span className="text-white font-bold text-sm">{r.l[0]}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{r.l}</p>
                        <p className="text-xs text-gray-500">{r.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── JOURNEY SELECTOR ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div
          ref={journeys.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            journeys.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="info">Choose Your Journey</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Three Ways to Use V-Accel
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "I'm a Driver", desc: 'Find and book parking spaces near your destination.', target: 'driver-journey', emoji: '🚗', accent: 'from-emerald-500 to-teal-600' },
              { title: "I'm a Parking Owner", desc: 'List your available parking space and connect with drivers.', target: 'owner-journey', emoji: '🏠', accent: 'from-blue-500 to-indigo-600' },
              { title: "I'm a Business Partner", desc: 'Connect and manage your parking facilities through V-Accel.', target: 'business-journey', emoji: '🏢', accent: 'from-violet-500 to-purple-600' },
            ].map((c) => (
              <button
                key={c.title}
                onClick={() => document.getElementById(c.target)?.scrollIntoView({ behavior: 'smooth' })}
                className="text-left"
              >
                <Card hover className="p-8 h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.accent} flex items-center justify-center mb-6 text-2xl`}>
                    {c.emoji}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{c.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{c.desc}</p>
                  <p className="mt-4 text-sm font-semibold text-blue-600">Explore →</p>
                </Card>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DRIVER JOURNEY ─── */}
      <section id="driver-journey" className="py-20 lg:py-28 bg-gray-50">
        <div
          ref={driver.ref}
          className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            driver.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="success">For Drivers</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Find Your Parking Space in Five Simple Steps
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-4 mb-10">
            {[
              { n: '01', t: 'Search', d: 'Search for parking locations based on your destination.' },
              { n: '02', t: 'Select', d: 'Explore approved and active parking locations.' },
              { n: '03', t: 'Choose', d: 'Select a suitable zone and available parking slot.' },
              { n: '04', t: 'Book & Pay', d: 'Choose your duration, confirm and pay.' },
              { n: '05', t: 'Park', d: 'Visit the location and park using your confirmed details.' },
            ].map((s) => (
              <Card key={s.n} className="p-5">
                <div className="text-xs font-bold text-blue-600 mb-2">STEP {s.n}</div>
                <h4 className="font-bold text-gray-900">{s.t}</h4>
                <p className="mt-1 text-xs text-gray-600 leading-relaxed">{s.d}</p>
              </Card>
            ))}
          </div>

          <Card className="p-6 bg-blue-50 border-blue-100">
            <p className="text-sm font-semibold text-gray-900 mb-2">Quick definitions</p>
            <div className="grid sm:grid-cols-3 gap-3 text-sm text-gray-700">
              <p><span className="font-semibold">Site</span> — parking location.</p>
              <p><span className="font-semibold">Zone</span> — group of spaces.</p>
              <p><span className="font-semibold">Slot</span> — individual space.</p>
            </div>
          </Card>
        </div>
      </section>

      {/* ─── OWNER JOURNEY ─── */}
      <section id="owner-journey" className="py-20 lg:py-28 bg-white">
        <div
          ref={owner.ref}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            owner.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center mb-16">
            <Badge variant="info">For Owners</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Turn Available Parking Into an Opportunity
            </h2>
          </div>

          <div className="space-y-4">
            {[
              'Register — Create your owner account.',
              'Submit — Provide your property and parking information.',
              'Verify — V-Accel reviews the submitted details.',
              'Set Up — Approved locations, zones and slots are configured.',
              'Publish — Make available parking discoverable to drivers.',
              'Manage — Monitor bookings and manage availability.',
            ].map((s, i) => (
              <div key={i} className="flex gap-4">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  {i < 5 && <div className="w-0.5 h-8 bg-blue-100 mt-1" />}
                </div>
                <div className="pb-4">
                  <p className="font-semibold text-gray-900">{s.split(' — ')[0]}</p>
                  <p className="text-sm text-gray-600 mt-0.5">{s.split(' — ')[1]}</p>
                  {i === 2 && (
                    <p className="text-xs text-amber-600 mt-1 font-medium">
                      ⏳ Approval required before public listing
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BUSINESS JOURNEY ─── */}
      <section id="business-journey" className="py-20 lg:py-28 bg-gray-50">
        <div
          ref={business.ref}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            business.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center mb-16">
            <Badge variant="warning">For Business</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Connect Your Parking Facility to a Smarter Network
            </h2>
          </div>

          <div className="space-y-4">
            {[
              'Enquire — Submit your partnership enquiry.',
              'Discuss — Choose the appropriate partnership model.',
              'Verify — Complete business and property verification.',
              'Configure — Set up sites, zones, slots and pricing.',
              'Operate — Manage staff, bookings and operations.',
              'Monitor — View operational activity across facilities.',
            ].map((s, i) => (
              <div key={i} className="flex gap-4">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold text-sm">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  {i < 5 && <div className="w-0.5 h-8 bg-violet-100 mt-1" />}
                </div>
                <div className="pb-4">
                  <p className="font-semibold text-gray-900">{s.split(' — ')[0]}</p>
                  <p className="text-sm text-gray-600 mt-0.5">{s.split(' — ')[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BEHIND THE NETWORK ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div
          ref={behind.ref}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            behind.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center mb-16">
            <Badge variant="info">Behind the Network</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              How the Platform Works
            </h2>
          </div>

          <div className="space-y-4">
            {[
              { role: 'Super Admin', desc: 'Manages the overall platform, users, providers, approvals and administration.' },
              { role: 'Admin', desc: 'Manages assigned locations, providers, parking facilities and operational activities.' },
              { role: 'Parking Facility', desc: 'Contains zones, parking slots, pricing rules and staff.' },
              { role: 'Driver', desc: 'Searches, selects and books available parking slots.' },
            ].map((r, i) => (
              <div key={r.role}>
                <Card className="p-5">
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-1">{r.role}</p>
                  <p className="text-sm text-gray-700">{r.desc}</p>
                </Card>
                {i < 3 && (
                  <div className="text-center py-1 text-gray-300">
                    <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-center text-gray-400">
            Super Admin, Admin and Driver are platform roles — not public registration options.
          </p>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="success">FAQ</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <FAQAccordion items={faqs} />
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
            Ready to Join the V-Accel Parking Network?
          </h2>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" className="!bg-white !text-blue-700 !font-semibold shadow-lg shadow-black/10 transition-all duration-200 hover:!bg-blue-50 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/20 active:translate-y-0 active:shadow-lg" 
                onClick={() => navigate('/search')}
            >
              Find Parking
            </Button>
            <Button size="lg" variant="outline"  className="!border-white/40 !bg-transparent !text-white !font-semibold transition-all duration-200 hover:!bg-white/15 hover:!border-white/80 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:translate-y-0 active:scale-100 active:shadow-md" 
                onClick={() => navigate('/owners')}>
              List Your Parking Space
            </Button>
            <Button size="lg" variant="outline"  className="!border-white/40 !bg-transparent !text-white !font-semibold transition-all duration-200 hover:!bg-white/15 hover:!border-white/80 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:translate-y-0 active:scale-100 active:shadow-md" 
                onClick={() => navigate('/business')}>
              Become a Partner
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorks;