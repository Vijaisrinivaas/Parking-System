import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import { sendOTP } from './authService';
import { devLoginHints } from '../../seed/users';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isValidPhone = /^[6-9]\d{9}$/.test(phone);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPhone) {
      setError('Enter a valid 10-digit Indian mobile number');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await sendOTP({ phone });
      navigate('/otp', { state: { phone } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send OTP');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDevAccount = (p: string) => {
    setPhone(p);
    setError('');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left visual panel — unchanged */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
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

        <div className="relative flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <span className="text-white font-bold text-xl">V</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-white font-bold text-xl">V-Accel</span>
              <span className="text-[10px] text-blue-300 font-medium tracking-widest uppercase">
                Parking Network
              </span>
            </div>
          </Link>

          <div>
            <h1 className="text-4xl font-bold text-white leading-tight">
              Find parking before you reach your destination.
            </h1>
            <p className="mt-4 text-blue-200 text-lg max-w-md">
              Book verified slots across Chennai. Drive in and pay at the gate,
              or reserve ahead from the app.
            </p>

            <div className="mt-10 space-y-4">
              {[
                'Live availability at verified sites',
                'Secure UPI & card payments',
                'Digital receipts for every visit',
                'Extend your booking from the app',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-400/20 flex items-center justify-center">
                    <svg
                      className="w-3.5 h-3.5 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-blue-100 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-blue-300/60 text-xs">
            © {new Date().getFullYear()} V-Accel Parking Network · Chennai
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <span className="text-gray-900 font-bold text-lg">V-Accel</span>
          </Link>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Welcome back
          </h2>
          <p className="mt-2 text-gray-500">
            Sign in with your mobile number to continue.
          </p>

          <form onSubmit={handleSendOTP} className="mt-8">
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Mobile number
            </label>
            <div className="flex items-center rounded-xl border border-gray-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all overflow-hidden">
              <span className="px-4 py-3.5 bg-gray-50 text-gray-500 text-sm font-medium border-r border-gray-200">
                +91
              </span>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, ''));
                  setError('');
                }}
                placeholder="98765 43210"
                className="flex-1 px-4 py-3.5 text-gray-900 placeholder-gray-400 focus:outline-none bg-white"
                autoFocus
              />
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

            <Button
              type="submit"
              fullWidth
              size="lg"
              className="mt-6"
              disabled={phone.length !== 10 || submitting}
            >
              {submitting ? 'Sending OTP…' : 'Send OTP'}
            </Button>
          </form>

          {/* Dev-only quick-select accounts */}
          {import.meta.env.DEV && (
            <div className="mt-8 p-4 rounded-xl bg-amber-50 border border-amber-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-bold text-amber-700 bg-amber-200 px-2 py-0.5 rounded">
                  DEV
                </span>
                <p className="text-xs font-semibold text-amber-800">
                  Test accounts (OTP: 123456)
                </p>
              </div>
              <div className="space-y-1.5">
                {devLoginHints.map((u) => (
                  <button
                    key={u.phone}
                    type="button"
                    onClick={() => fillDevAccount(u.phone)}
                    className="w-full flex items-center justify-between text-left px-2.5 py-1.5 rounded-lg hover:bg-amber-100 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-amber-900 truncate">
                        {u.name}
                      </p>
                      <p className="text-[10px] text-amber-700">{u.phone}</p>
                    </div>
                    <span className="text-[10px] font-bold text-amber-800 bg-white px-2 py-0.5 rounded shrink-0">
                      {u.role.replace('_', ' ')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <Button variant="outline" fullWidth size="lg" className="mt-6">
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </Button>

          <p className="mt-8 text-center text-sm text-gray-500">
            New to V-Accel?{' '}
            <span className="text-blue-600 font-semibold">
              Your account is created automatically.
            </span>
          </p>

          <p className="mt-6 text-center text-xs text-gray-400 leading-relaxed">
            By continuing, you agree to our{' '}
            <a href="#" className="text-gray-600 underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-gray-600 underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;