import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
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

const ForBusiness: React.FC = () => {
  const navigate = useNavigate();
  const hero = useReveal<HTMLDivElement>();
  const partners = useReveal<HTMLDivElement>();
  const models = useReveal<HTMLDivElement>();
  const caps = useReveal<HTMLDivElement>();
  const process = useReveal<HTMLDivElement>();
  const why = useReveal<HTMLDivElement>();

  // Enquiry form state
  const [form, setForm] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    businessType: 'Company',
    locations: '',
    capacity: '',
    city: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const update = <K extends keyof typeof form>(k: K, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.company.trim()) return setError('Company name is required');
    if (!form.contact.trim()) return setError('Contact person is required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setError('Enter a valid business email');
    if (!/^\d{10}$/.test(form.phone)) return setError('Enter a valid 10-digit phone');
    setSubmitted(true);
  };

  const faqs: FAQItem[] = [
    { q: 'What partnership models are available?', a: 'V-Accel offers three partnership models: Network Partner, Managed Partner and Fully Managed. The right model depends on how your parking operations are managed today.' },
    { q: 'Can I manage multiple parking locations?', a: 'Yes. Business partners can manage multiple parking facilities from one centralised platform.' },
    { q: 'Can business partners manage their own staff?', a: 'Staff management capabilities depend on the chosen partnership model. Discuss this during your partnership enquiry.' },
    { q: 'Does every parking location need approval?', a: 'Yes. Every parking location goes through a verification step before it becomes visible to drivers.' },
    { q: 'How does pricing management work?', a: 'Pricing rules per site, vehicle type, time band and day type are supported through the platform.' },
    { q: 'Can staff manage offline bookings?', a: 'Operational capabilities for staff, including offline bookings, are part of the platform and are configured during onboarding.' },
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
              <Badge variant="info" className="!bg-cyan-500/20 !text-cyan-200 mb-6">
                PARKING BUSINESS PARTNERS
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                Your Parking Operations.{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-300 bg-clip-text text-transparent">
                  Connected and Managed Smarter
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
                Bring your parking facilities into the V-Accel network. Manage locations, organise parking capacity and serve more drivers through one connected platform.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}>
                  Become a Business Partner
                </Button>
                <Button size="lg" variant="outline"  className="!border-white/40 !bg-transparent !text-white !font-semibold transition-all duration-200 hover:!bg-white/15 hover:!border-white/80 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:translate-y-0 active:scale-100 active:shadow-md" 
                    onClick={() => document.getElementById('models')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore Partnership Models
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
                {['Multi-location', 'Digital operations', 'Connected drivers'].map((t) => (
                  <div key={t} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-xs text-slate-300">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard mock */}
            <div className="relative hidden lg:block">
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4 flex items-center justify-between">
                  <span className="text-white font-semibold text-sm">Business Dashboard</span>
                  <span className="text-xs text-blue-100 font-medium">DEMO</span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: 'Sites', value: '12' },
                      { label: 'Slots', value: '540' },
                      { label: 'Staff', value: '28' },
                    ].map((k) => (
                      <div key={k.label} className="p-3 rounded-xl bg-gray-50 text-center">
                        <p className="text-xs text-gray-500">{k.label}</p>
                        <p className="text-lg font-bold text-gray-900">{k.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl border border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 mb-2">Activity</p>
                    <div className="flex items-end gap-1.5 h-20">
                      {[45, 60, 55, 75, 65, 85, 70, 90, 80, 95].map((h, i) => (
                        <div key={i} className="flex-1 bg-blue-500 rounded-t" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">P</div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Tidel Park</p>
                      <p className="text-xs text-gray-500">Available · 24 slots</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-3">
                <p className="text-[10px] font-bold text-blue-600">Demo data</p>
                <p className="text-xs text-gray-500">Illustrative only</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHO WE PARTNER WITH ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div
          ref={partners.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            partners.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="info">Who We Partner With</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Built for Parking Operations at Scale
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Corporate & IT Parks', desc: 'Manage parking facilities for office campuses and business parks.', emoji: '🏢' },
              { title: 'Commercial Properties', desc: 'Connect parking facilities at malls, shopping centres and commercial buildings.', emoji: '🏬' },
              { title: 'Parking Operators', desc: 'Bring professionally operated parking facilities into the V-Accel network.', emoji: '🅿️' },
              { title: 'Property Management', desc: 'Manage parking facilities across multiple properties.', emoji: '🗂️' },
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

      {/* ─── PARTNERSHIP MODELS ─── */}
      <section id="models" className="py-20 lg:py-28 bg-gray-50">
        <div
          ref={models.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            models.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="success">Partnership Models</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Choose the Right Fit
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Three partnership models — each designed for a different level of operational involvement.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                name: 'Network Partner',
                desc: 'Operate your parking facility while connecting it to the V-Accel platform.',
                features: [
                  'Partner manages daily operations',
                  'Partner provides staff',
                  'V-Accel provides platform',
                  'Bookings via the network',
                ],
                featured: false,
                accent: 'from-emerald-500 to-teal-600',
              },
              {
                name: 'Managed Partner',
                desc: 'A more structured operational arrangement.',
                features: [
                  'Partner provides facility',
                  'V-Accel supports operations',
                  'Staffing per agreement',
                  'Digital booking management',
                ],
                featured: true,
                accent: 'from-blue-500 to-indigo-600',
              },
              {
                name: 'Fully Managed',
                desc: 'Let V-Accel manage your parking operations under an agreed service arrangement.',
                features: [
                  'Owner provides facility',
                  'V-Accel manages operations',
                  'V-Accel deploys staff',
                  'Full operational visibility',
                ],
                featured: false,
                accent: 'from-violet-500 to-purple-600',
              },
            ].map((m) => (
              <Card
                key={m.name}
                hover
                className={`p-8 relative overflow-hidden ${m.featured ? 'ring-2 ring-blue-500' : ''}`}
              >
                {m.featured && (
                  <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                    POPULAR
                  </div>
                )}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${m.accent} flex items-center justify-center mb-6`}>
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{m.name}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{m.desc}</p>
                <ul className="mt-6 space-y-2.5">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm text-gray-700">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={m.featured ? 'primary' : 'outline'}
                  fullWidth
                  className="mt-8"
                  onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Discuss This Model
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CAPABILITIES ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div
          ref={caps.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            caps.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="info">Capabilities</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Everything Your Parking Operation Needs
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Multi-Location Management', desc: 'Organise multiple parking facilities from one system.', icon: '📍' },
              { title: 'Slot Management', desc: 'Manage zones, slots and availability.', icon: '🅿️' },
              { title: 'Staff Management', desc: 'Organise parking teams and site assignments.', icon: '👥' },
              { title: 'Booking Management', desc: 'Monitor online and offline bookings.', icon: '📅' },
              { title: 'Pricing Management', desc: 'Configure rates based on pricing rules.', icon: '💰' },
              { title: 'Operational Visibility', desc: 'Monitor site activity and parking operations.', icon: '📊' },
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

      {/* ─── PROCESS ─── */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div
          ref={process.ref}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            process.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center mb-16">
            <Badge variant="success">Getting Started</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              How Business Partnership Works
            </h2>
          </div>

          <div className="space-y-4">
            {[
              'Submit Partnership Enquiry',
              'Share Business and Property Details',
              'Discuss Partnership Model',
              'Complete Verification and Agreement',
              'Activate Parking Operations',
            ].map((s, i) => (
              <div key={i} className="flex gap-4">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  {i < 4 && <div className="w-0.5 h-8 bg-blue-100 mt-1" />}
                </div>
                <div className="pb-4">
                  <p className="font-semibold text-gray-900">{s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY V-ACCEL ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div
          ref={why.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
            why.shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="warning">Why V-Accel</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Why Partner With V-Accel?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Connected Network', desc: 'Reach drivers through one connected platform.', icon: '🌐' },
              { title: 'Centralised Management', desc: 'Manage all parking facilities from one system.', icon: '🎯' },
              { title: 'Digital Operations', desc: 'Digitise bookings and operations.', icon: '💻' },
              { title: 'Staff Management', desc: 'Organise parking teams effectively.', icon: '👥' },
              { title: 'Flexible Models', desc: 'Choose the partnership model that fits.', icon: '🔀' },
              { title: 'Visibility', desc: 'See operational activity across your facilities.', icon: '👁️' },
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

      {/* ─── ENQUIRY FORM ─── */}
      <section id="enquiry" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge variant="info">Get In Touch</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Submit a Partnership Enquiry
            </h2>
            <p className="mt-3 text-gray-600">
              Tell us about your parking operations and we'll get back to you.
            </p>
          </div>

          <Card className="p-8">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Enquiry received</h3>
                <p className="mt-2 text-sm text-gray-600">
                  We will review your enquiry and contact you regarding the next steps.
                </p>
                <p className="mt-3 text-xs text-amber-600">
                  Demo state — backend submission not yet wired.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ company: '', contact: '', email: '', phone: '', businessType: 'Company', locations: '', capacity: '', city: '', message: '' });
                  }}
                >
                  Submit Another Enquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Company / Organisation *" value={form.company} onChange={(e) => update('company', e.target.value)} />
                  <Input label="Contact Person *" value={form.contact} onChange={(e) => update('contact', e.target.value)} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Business Email *" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
                  <Input label="Phone Number *" type="tel" maxLength={10} value={form.phone} onChange={(e) => update('phone', e.target.value.replace(/\D/g, ''))} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Select
                    label="Business Type"
                    value={form.businessType}
                    onChange={(e) => update('businessType', e.target.value)}
                    options={[
                      { value: 'Company', label: 'Company' },
                      { value: 'Property Owner', label: 'Property Owner' },
                      { value: 'Apartment Association', label: 'Apartment Association' },
                      { value: 'Parking Operator', label: 'Parking Operator' },
                      { value: 'Contractor', label: 'Contractor' },
                      { value: 'Other', label: 'Other' },
                    ]}
                  />
                  <Input label="City" value={form.city} onChange={(e) => update('city', e.target.value)} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="No. of Parking Locations" type="number" value={form.locations} onChange={(e) => update('locations', e.target.value)} />
                  <Input label="Approx. Parking Capacity" type="number" value={form.capacity} onChange={(e) => update('capacity', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell us about your parking operations"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <Button type="submit" size="lg" fullWidth>Submit Partnership Enquiry</Button>
                <p className="text-xs text-center text-gray-400">
                  We will review your enquiry and contact you regarding the next steps.
                </p>
              </form>
            )}
          </Card>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-20 lg:py-28 bg-white">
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
      <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Let's Build Better Parking Operations Together
          </h2>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}>
              Become a Business Partner
            </Button>
            <Button size="lg" variant="outline"  className="!border-white/40 !bg-transparent !text-white !font-semibold transition-all duration-200 hover:!bg-white/15 hover:!border-white/80 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:translate-y-0 active:scale-100 active:shadow-md" 
                onClick={() => navigate('/owners')}>
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForBusiness;