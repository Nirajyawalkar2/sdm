import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, User, Phone, MapPin, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';
import { MotionButton, MotionTab } from '../components/MotionPrimitives';

export default function AuthPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({
    name: '',
    email: '',
    contact_no: '',
    address: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { saveSession } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      const digits = form.contact_no.replace(/\D/g, '');
      if (digits.length === 0 || digits.length > 10) {
        setError('Contact number must be numeric and max 10 digits.');
        return;
      }
    }

    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload =
        mode === 'login'
          ? { email: form.email, password: form.password }
          : { ...form, contact_no: form.contact_no.replace(/\D/g, '').slice(0, 10) };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed');
        setLoading(false);
        return;
      }

      saveSession(data.user, data.token);
      navigate(data.user.role === 'admin' ? '/admin' : '/');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <SeoHead
        title={`${mode === 'login' ? 'Sign In' : 'Create Account'} — ny Gaming`}
        description="Sign in or register your ny Gaming account for fast global checkout and order tracking."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xl"
      >
        <div className="flex rounded-xl bg-slate-100 dark:bg-slate-950 p-1 mb-6 gap-1">
          <MotionTab
            active={mode === 'login'}
            layoutId="authModeTab"
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 rounded-xl py-2 text-sm font-semibold transition-colors ${
              mode === 'login' ? 'text-white' : 'text-slate-500'
            }`}
          >
            Sign In
          </MotionTab>
          <MotionTab
            active={mode === 'register'}
            layoutId="authModeTab"
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 rounded-xl py-2 text-sm font-semibold transition-colors ${
              mode === 'register' ? 'text-white' : 'text-slate-500'
            }`}
          >
            Register
          </MotionTab>
        </div>

        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-1">
          {mode === 'login' ? 'Welcome back, Gamer' : 'Join ny Global'}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          {mode === 'login'
            ? 'Access your orders, cart, or admin console (SHA1 secured).'
            : 'Create your account with a max 10-digit contact number.'}
        </p>

        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-4 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Mercer"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 pl-10 pr-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="gamer@example.com"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 pl-10 pr-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Contact No (Max 10 digits)</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    pattern="[0-9]{1,10}"
                    value={form.contact_no}
                    onChange={(e) =>
                      setForm({ ...form, contact_no: e.target.value.replace(/\D/g, '').slice(0, 10) })
                    }
                    placeholder="9876543210"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 pl-10 pr-4 py-2.5 text-sm font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Shipping Address</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <textarea
                    required
                    rows={2}
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Street, City, Postal Code, Country"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 pl-10 pr-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold mb-1.5">Password (SHA1 Protected)</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 pl-10 pr-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <MotionButton
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 cursor-pointer"
          >
            {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </MotionButton>
        </form>

        {mode === 'login' && (
          <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-1.5 font-semibold text-violet-600 dark:text-violet-400 mb-1">
              <ShieldCheck className="w-4 h-4" /> Admin Credentials
            </div>
            <p className="font-mono">Email: admn@gmail.com</p>
            <p className="font-mono">Pass: Admin@123</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
