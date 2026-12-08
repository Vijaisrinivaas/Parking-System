import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import FAQAccordion from '../components/common/FAQAccordion';
import type { FAQItem } from '../components/common/FAQAccordion';

// Lightweight scroll-reveal hook (no extra library)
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
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, shown };
}

const ForOwners: React.FC = () => {
  const navigate = useNavigate();
  const hero = useReveal<HTMLDivElement>();
  const opportunity = useReveal<HTMLDivElement>();
  const audience = useReveal<HTMLDivElement>();
  const how = useReveal<HTMLDivElement>();
  const benefits = useReveal<HTMLDivElement>();
  const timeline = useReveal<HTMLDivElement>();

  const faqs: FAQItem[] = [
    { q: 'Who can list a parking space?', a: 'Individual property owners, apartment associations, residential property managers and commercial property owners with eligible unused parking spaces.' },
    { q: 'Can I list more than one parking space?', a: 'Yes. Owners can submit multiple parking spaces across one or more properties, subject to verification.' },
    { q: 'Can I control parking availability?', a: 'Yes. Once onboarded, you can set and update availability for each parking space you have listed.' },
    { q: 'Does every parking space require approval?', a: 'Yes. Every submitted parking space goes through a verification step before it becomes visible to drivers.' },
    { q: 'How do drivers discover my parking space?', a: 'Approved and active parking spaces appear in the V-Accel network and can be found by drivers searching in the app.' },
    { q: 'How do payments and earnings work?', a: 'Payment terms and settlement details will be communicated during onboarding. There are no fixed income guarantees.' },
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
                PARKING SPACE OWNERS
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                Your Empty Parking Space{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Can Earn For You
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
                Have an unused parking space? Make it available to drivers and turn unused space into a valuable income opportunity.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" onClick={() => navigate('/login')}>
                  List Your Parking Space
                </Button>
                <Button size="lg" variant="outline"  className="!border-white/40 !bg-transparent !text-white !font-semibold transition-all duration-200 hover:!bg-white/15 hover:!border-white/80 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:translate-y-0 active:scale-100 active:shadow-md" 
                    onClick={() => navigate('/how-it-works')}>
                  See How It Works
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
                {['Simple registration', 'Flexible availability', 'Manage your space'].map((t) => (
                  <div key={t} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-xs text-slate-300">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual mock */}
            <div className="relative hidden lg:block">
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4 flex items-center justify-between">
                  <span className="text-white font-semibold text-sm">Owner Dashboard</span>
                  <span className="text-xs text-emerald-100 font-medium">Live</span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="p-4 rounded-xl border border-gray-100 bg-gray-50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500">Parking Activity</span>
                      <span className="text-xs text-emerald-600 font-bold">+ Active</span>
                    </div>
                    <div className="flex items-end gap-1.5 h-16">
                      {[30, 55, 40, 70, 60, 80, 75, 90].map((h, i) => (
                        <div key={i} className="flex-1 bg-emerald-400 rounded-t" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-blue-600 font-medium">Booking Confirmed</p>
                      <p className="text-sm font-bold text-gray-900 mt-0.5">Parking Space A01</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl border border-gray-100 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <span className="text-emerald-600 text-sm font-bold">P</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Available Slot</p>
                      <p className="text-xs text-gray-500">Space A01 · Ready</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center">
                  <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">New Booking</p>
                  <p className="text-[10px] text-gray-500">Received just now</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OPPORTUNITY ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div
          ref={opportunity.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            opportunity.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="success">The Opportunity</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Your Unused Space Has Potential
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Every empty parking space represents an opportunity — for you and for drivers looking for a place to park.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: 'Unused Parking',
                desc: 'Make an empty parking space available instead of leaving it unused.',
                gradient: 'from-emerald-500 to-teal-600',
                icon: (
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                ),
              },
              {
                title: 'Connect With Drivers',
                desc: 'Let drivers discover parking spaces through the V-Accel network.',
                gradient: 'from-blue-500 to-indigo-600',
                icon: (
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
              },
              {
                title: 'Manage With Ease',
                desc: 'Manage availability and monitor your parking activity.',
                gradient: 'from-violet-500 to-purple-600',
                icon: (
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
              },
            ].map((c) => (
              <Card key={c.title} hover className="p-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.gradient} flex items-center justify-center mb-6`}>
                  {c.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{c.title}</h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{c.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHO CAN BECOME OWNER ─── */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div
          ref={audience.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            audience.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="info">Who Can Join</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Who Can Become an Owner?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Individual Property Owners', desc: 'Own a private parking space? Make it available when you are not using it.', emoji: '🏠' },
              { title: 'Apartment Associations', desc: 'Manage unused parking capacity within your residential community.', emoji: '🏢' },
              { title: 'Residential Property Managers', desc: 'Organise available parking spaces across your properties.', emoji: '🗂️' },
              { title: 'Commercial Property Owners', desc: 'Make eligible unused parking spaces available to drivers.', emoji: '🏬' },
            ].map((c) => (
              <Card key={c.title} hover className="p-6 text-center">
                <div className="text-4xl mb-4">{c.emoji}</div>
                <h3 className="font-bold text-gray-900">{c.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{c.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW OWNERS EARN ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div
          ref={how.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            how.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="success">Simple Process</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              How Owners Earn
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Three simple steps from listing to receiving bookings.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { step: '01', title: 'List Your Space', desc: 'Submit your parking location, space details and availability.' },
              { step: '02', title: 'Get Discovered', desc: 'Once approved and published, drivers can find your parking space.' },
              { step: '03', title: 'Receive Bookings', desc: 'Manage incoming bookings and earn according to your agreed pricing and partnership terms.' },
            ].map((s, i) => (
              <div key={s.step} className="relative">
                <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      STEP {s.step}
                    </span>
                    <span className="text-3xl font-bold text-gray-200">{s.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{s.title}</h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 text-gray-300">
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

      {/* ─── BENEFITS ─── */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div
          ref={benefits.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            benefits.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="warning">Owner Benefits</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              What You Get
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Better Space Utilisation', desc: 'Put empty parking spaces to productive use.', icon: '📊' },
              { title: 'Flexible Availability', desc: 'Decide when your space is available.', icon: '📅' },
              { title: 'Digital Booking Management', desc: 'Handle bookings through one platform.', icon: '💻' },
              { title: 'Organised Parking Operations', desc: 'Keep your parking activity structured.', icon: '🗂️' },
              { title: 'Booking Visibility', desc: 'See incoming bookings in one view.', icon: '👁️' },
              { title: 'Centralised Management', desc: 'Manage all your parking in one place.', icon: '🎯' },
            ].map((b) => (
              <Card key={b.title} hover className="p-6">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-bold text-gray-900">{b.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{b.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REGISTRATION TIMELINE ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div
          ref={timeline.ref}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            timeline.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center mb-16">
            <Badge variant="info">Getting Started</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Owner Registration Process
            </h2>
          </div>

          <div className="space-y-4">
            {[
              'Register your account.',
              'Submit property details.',
              'Provide parking space information.',
              'Complete verification.',
              'Get approval.',
              'Start accepting bookings.',
            ].map((s, i) => (
              <div key={i} className="flex gap-4">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  {i < 5 && <div className="w-0.5 h-8 bg-blue-100 mt-1" />}
                </div>
                <div className="pb-4">
                  <p className="font-semibold text-gray-900">{s}</p>
                  {i === 3 && (
                    <p className="text-xs text-amber-600 mt-1 font-medium">
                      ⏳ Pending review before listing
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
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
            Have a Parking Space to Share?
          </h2>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            Put your unused parking space to better use with V-Accel Parking Network.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" 
                className="!bg-white !text-blue-700 !font-semibold shadow-lg shadow-black/10 transition-all duration-200 hover:!bg-blue-50 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/20 active:translate-y-0 active:shadow-lg" 
                onClick={() => navigate('/login')}>
              List Your Parking Space
            </Button>
            <Button size="lg" variant="outline"  
                className="!border-white/40 !bg-transparent !text-white !font-semibold transition-all duration-200 hover:!bg-white/15 hover:!border-white/80 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/20 active:translate-y-0 active:shadow-md" 
                onClick={() => navigate('/business')}>
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForOwners;