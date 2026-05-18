import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(true);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      await login(data);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) {
      const data = err.response?.data;
      if (data) {
        const msg = data.error || data.detail || (typeof data === 'object' ? Object.values(data).flat().join(' ') : String(data));
        setError(msg);
      } else {
        setError('Unable to connect to the server. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(8,145,178,0.18),_transparent_28%),radial-gradient(circle_at_85%_20%,_rgba(59,130,246,0.18),_transparent_24%),linear-gradient(180deg,#020617_0%,#0f172a_100%)] px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-8rem] top-[-8rem] h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-[-6rem] top-[18rem] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.14),transparent_35%,rgba(59,130,246,0.08))]" />
          <div className="absolute right-8 top-8 h-28 w-28 rounded-full border border-white/10 bg-white/5 blur-[1px]" />

          <div className="relative h-full p-8 sm:p-10 lg:p-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.25em] text-cyan-100">
              <Sparkles className="h-4 w-4" />
              Support operations
            </div>

            <div className="mt-8 max-w-2xl space-y-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20">
                <ShieldCheck className="h-6 w-6" />
              </div>

              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Calm, secure access for your support desk.</h1>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                  Sign in to manage tickets, review AI suggestions, and keep customer responses organized in a workspace that feels sharp and efficient.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ['99.9%', 'Workspace uptime'],
                  ['2 min', 'Average triage start'],
                  ['AI', 'Priority suggestions'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                    <p className="text-2xl font-semibold text-white">{value}</p>
                    <p className="mt-2 text-sm text-slate-400">{label}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {[
                  'Role-based access',
                  'Faster response times',
                  'AI-assisted triage',
                  'Focused ticket workflow',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                    <p className="text-sm font-medium text-white">{item}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Mail className="h-4 w-4 text-cyan-300" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Designed for focus</p>
                    <p className="mt-1 text-slate-400">Minimal distractions, clear actions, and a modern support-first layout with better visual hierarchy.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-slate-950/88 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-200/70">Welcome back</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Sign in</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">Use your support account credentials to continue.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-right">
              <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">Workspace</p>
              <p className="mt-1 text-sm font-medium text-slate-200">Protected access</p>
            </div>
          </div>

          {error ? <div className="mb-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">{error}</div> : null}

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <label htmlFor="username" className="text-sm font-medium text-slate-200">Username</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="username"
                  type="text"
                  {...register('username', { required: 'Username is required' })}
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-4 text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400/40 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/10"
                  placeholder="support.agent"
                />
              </div>
              {errors.username ? <p className="text-xs text-rose-300">{errors.username.message}</p> : null}
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-slate-200">Password</label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="password"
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
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember((value) => !value)}
                  className="mr-2 h-4 w-4 rounded border-white/10 bg-white/5 text-cyan-400 focus:ring-cyan-400/30"
                />
                Remember me
              </label>
              <Link to="#" className="text-sm text-cyan-300 transition hover:text-cyan-200">Forgot password?</Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:translate-y-[-1px] hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading ? <ArrowRight className="h-4 w-4" /> : null}
            </button>
          </form>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-center text-sm text-slate-400">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="font-medium text-cyan-300 transition hover:text-cyan-200">Create one</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;