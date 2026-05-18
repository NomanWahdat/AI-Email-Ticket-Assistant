import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Sparkles, User, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password') || '';

  const strengthScore = (() => {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return Math.min(score, 4);
  })();

  const strengthLabel = ['Too weak', 'Weak', 'Okay', 'Strong', 'Very strong'][strengthScore];

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await registerUser({
        username: data.username,
        email: data.email,
        password: data.password,
      });
      setSuccess('Account created successfully. Redirecting...');
      setTimeout(() => navigate('/dashboard', { replace: true }), 800);
    } catch (err) {
      const responseData = err.response?.data;
      if (responseData) {
        const messages = [];
        for (const [field, value] of Object.entries(responseData)) {
          const items = Array.isArray(value) ? value : [value];
          messages.push(...items.map((v) => (typeof v === 'string' ? v : JSON.stringify(v))));
        }
        setError(messages.join(' ') || 'Registration failed.');
      } else {
        setError('Unable to connect to the server. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_28%),radial-gradient(circle_at_15%_18%,_rgba(34,197,94,0.12),_transparent_26%),linear-gradient(180deg,#020617_0%,#0f172a_100%)] px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-7rem] top-[10rem] h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-[-8rem] top-[-6rem] h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl gap-6 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.12),transparent_35%,rgba(14,165,233,0.08))]" />

          <div className="relative p-8 sm:p-10 lg:p-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.25em] text-cyan-100">
              <Sparkles className="h-4 w-4" />
              New workspace access
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20">
                <User className="h-6 w-6" />
              </div>

              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Create a polished support account.</h1>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                  Get started with a streamlined ticketing workspace built for clarity, consistency, and fast support operations.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ['Secure', 'Account setup'],
                  ['Fast', 'Ticket handling'],
                  ['Team', 'Shared access'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4">
                    <p className="text-2xl font-semibold text-white">{value}</p>
                    <p className="mt-2 text-sm text-slate-400">{label}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {['Secure onboarding', 'Fast ticket handling', 'Team-friendly access', 'Clear role handoff'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                    <p className="text-sm font-medium text-white">{item}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <ShieldCheck className="h-4 w-4 text-cyan-300" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Built for support teams</p>
                    <p className="mt-1 text-slate-400">Clean, secure, and easy to hand off across the team as your workflow grows.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-slate-950/88 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-200/70">Create account</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Register</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">Set up your credentials to start managing tickets.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-right">
              <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">Onboarding</p>
              <p className="mt-1 text-sm font-medium text-slate-200">Takes less than a minute</p>
            </div>
          </div>

          {error ? <div className="mb-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">{error}</div> : null}
          {success ? <div className="mb-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">{success}</div> : null}

          <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium text-slate-200">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  {...register('username', { required: 'Username is required' })}
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-4 text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400/40 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/10"
                  placeholder="support.agent"
                />
              </div>
              {errors.username ? <p className="text-xs text-rose-300">{errors.username.message}</p> : null}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium text-slate-200">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  {...register('email', { required: 'Email is required' })}
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-4 text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400/40 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/10"
                  placeholder="you@example.com"
                />
              </div>
              {errors.email ? <p className="text-xs text-rose-300">{errors.email.message}</p> : null}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium text-slate-200">Password</label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { required: 'Password is required' })}
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-11 text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400/40 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-slate-200"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password ? <p className="text-xs text-rose-300">{errors.password.message}</p> : null}

              <div className="mt-3">
                <div className="flex items-center gap-2">
                  <div className="flex w-full items-center gap-1">
                    {[0, 1, 2, 3].map((index) => (
                      <div key={index} className={`h-2 flex-1 rounded ${index < strengthScore ? (strengthScore <= 1 ? 'bg-rose-400' : strengthScore === 2 ? 'bg-amber-400' : strengthScore === 3 ? 'bg-cyan-400' : 'bg-emerald-400') : 'bg-white/5'}`} />
                    ))}
                  </div>
                  <div className="min-w-[100px] text-right text-xs text-slate-400">{strengthLabel}</div>
                </div>
              </div>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium text-slate-200">Confirm password</label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  {...register('confirmPassword', { required: 'Please confirm your password' })}
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-11 text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400/40 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-slate-200"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword ? <p className="text-xs text-rose-300">{errors.confirmPassword.message}</p> : null}
            </div>

            <div className="sm:col-span-2">
              <label className="inline-flex items-start gap-3 text-sm text-slate-300">
                <input {...register('agree', { required: true })} type="checkbox" className="mt-1 h-4 w-4 rounded border-white/10 bg-white/5 text-cyan-400 focus:ring-cyan-400/30" />
                <span>
                  I agree to the{' '}
                  <Link to="/privacy-policy" className="text-cyan-300 hover:text-cyan-200">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.agree ? <p className="mt-2 text-xs text-rose-300">You must accept the terms to continue.</p> : null}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="sm:col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:translate-y-[-1px] hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create account'}
              {!loading ? <ArrowRight className="h-4 w-4" /> : null}
            </button>
          </form>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-center text-sm text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-cyan-300 transition hover:text-cyan-200">Sign in</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;
