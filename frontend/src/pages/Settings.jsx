import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BellRing, Eye, LockKeyhole, Palette, Sparkles, Shield, User, Volume2, X } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { Card, Alert } from '../components/ui/Card';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const defaultPreferences = {
  email_alerts: true,
  ai_suggestions: true,
  compact_mode: false,
  dark_mode: true,
  sound_notifications: false,
};

const Settings = () => {
  const { user, logout } = useAuth();
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordSubmitting, setPasswordSubmitting] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const response = await api.get('/auth/preferences/');
        setPreferences((current) => ({ ...current, ...response.data }));
      } catch (requestError) {
        setError('Unable to load your workspace preferences right now.');
      } finally {
        setLoading(false);
      }
    };

    loadPreferences();
  }, []);

  const savePreference = async (key, value) => {
    const previousValue = preferences[key];
    setPreferences((current) => ({ ...current, [key]: value }));
    setSavingKey(key);
    setError('');
    setSuccess('');

    try {
      const response = await api.put('/auth/preferences/', { [key]: value });
      setPreferences((current) => ({ ...current, ...response.data }));
      setSuccess('Preferences saved.');
    } catch (requestError) {
      setPreferences((current) => ({ ...current, [key]: previousValue }));
      setError('Unable to save that preference right now.');
    } finally {
      setSavingKey('');
    }
  };

  const togglePreference = (key) => savePreference(key, !preferences[key]);

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setPasswordSubmitting(true);
    setPasswordError('');

    try {
      await api.post('/auth/change-password/', passwordForm);
      setPasswordOpen(false);
      setPasswordForm({ current_password: '', new_password: '', confirm_password: '' });
      logout();
    } catch (requestError) {
      const responseData = requestError?.response?.data || {};
      setPasswordError(
        responseData.current_password ||
        responseData.confirm_password ||
        'Unable to change your password right now.'
      );
    } finally {
      setPasswordSubmitting(false);
    }
  };

  const SettingToggle = ({ icon: Icon, label, description, value, onChange, disabled }) => (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-4 transition hover:border-white/20 hover:bg-white/8">
      <div className="flex flex-1 items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
          <Icon className="h-5 w-5 text-cyan-300" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">{label}</p>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onChange}
        disabled={disabled}
        className={`relative h-6 w-11 shrink-0 rounded-full p-1 transition ${
          value ? 'bg-gradient-to-r from-cyan-400 to-blue-500' : 'bg-slate-700'
        } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
        role="switch"
        aria-checked={value}
      >
        <span
          className={`block h-4 w-4 rounded-full bg-white transition-transform ${
            value ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/20 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl sm:p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-200/70">Workspace preferences</p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Settings</h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Personalize your support workspace, control notifications, and manage your account preferences.
            </p>
          </div>
        </section>

        {error ? <Alert type="error" title="Settings">{error}</Alert> : null}
        {success ? <Alert type="success" title="Saved">{success}</Alert> : null}

        <Alert type="info" title="Account Status" icon={Shield}>
          <span>
            Signed in as <strong>{user?.username}</strong> • {user?.is_staff ? 'Support Staff' : 'Team Member'}
          </span>
        </Alert>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.4fr]">
          <div className="space-y-6">
            <Card className="p-6 lg:p-8">
              <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                  <User className="h-5 w-5 text-emerald-300" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Account</h2>
                  <p className="text-sm text-slate-400">Manage your profile and credentials</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Username</p>
                  <p className="mt-2 text-sm font-semibold text-white">{user?.username}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Email Address</p>
                  <p className="mt-2 text-sm font-semibold text-white">{user?.email || 'Not provided'}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Role</p>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1">
                    <Shield className="h-3 w-3 text-cyan-300" />
                    <span className="text-sm font-semibold text-cyan-200">
                      {user?.is_staff ? 'Support Staff' : 'Team Member'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="mb-4 text-sm text-slate-400">Security</p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setPasswordOpen(true)}
                    className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Change Password
                  </button>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  Two-factor authentication is not enabled in this build yet.
                </p>
              </div>
            </Card>

            <Card className="p-6 lg:p-8">
              <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                  <BellRing className="h-5 w-5 text-cyan-300" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Notifications</h2>
                  <p className="text-sm text-slate-400">Control how you receive alerts</p>
                </div>
              </div>

              <div className="space-y-3">
                <SettingToggle
                  icon={BellRing}
                  label="Email Alerts"
                  description="Get notifications for new tickets and updates"
                  value={preferences.email_alerts}
                  onChange={() => togglePreference('email_alerts')}
                  disabled={loading || savingKey === 'email_alerts'}
                />
                <SettingToggle
                  icon={Volume2}
                  label="Sound Notifications"
                  description="Play a sound when new tickets arrive"
                  value={preferences.sound_notifications}
                  onChange={() => togglePreference('sound_notifications')}
                  disabled={loading || savingKey === 'sound_notifications'}
                />
              </div>
            </Card>

            <Card className="p-6 lg:p-8">
              <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                  <Sparkles className="h-5 w-5 text-fuchsia-300" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">AI & Workspace</h2>
                  <p className="text-sm text-slate-400">Tune automation and workspace layout</p>
                </div>
              </div>

              <div className="space-y-3">
                <SettingToggle
                  icon={Sparkles}
                  label="AI Suggestions"
                  description="Show AI-assisted suggestions in the workspace"
                  value={preferences.ai_suggestions}
                  onChange={() => togglePreference('ai_suggestions')}
                  disabled={loading || savingKey === 'ai_suggestions'}
                />
                <SettingToggle
                  icon={Palette}
                  label="Dark Mode"
                  description="Use the dark workspace theme"
                  value={preferences.dark_mode}
                  onChange={() => togglePreference('dark_mode')}
                  disabled={loading || savingKey === 'dark_mode'}
                />
                <SettingToggle
                  icon={Eye}
                  label="Compact View"
                  description="Show condensed layouts for more content"
                  value={preferences.compact_mode}
                  onChange={() => togglePreference('compact_mode')}
                  disabled={loading || savingKey === 'compact_mode'}
                />
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-slate-900/70 p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Shield className="h-5 w-5 text-cyan-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Need Help?</h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Check the help center or contact support for account issues and questions.
                  </p>
                  <Link to="/help-center" className="mt-3 inline-block text-xs font-semibold text-cyan-300 transition hover:text-cyan-200">
                    View Help Center →
                  </Link>
                </div>
              </div>
            </Card>

            <Card className="border-white/10 p-6">
              <h3 className="font-semibold text-white">Session</h3>
              <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Status</span>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-xs font-semibold text-emerald-200">Active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Last activity</span>
                  <span className="text-sm font-semibold text-white">Just now</span>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="mt-4 w-full rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20"
                >
                  Sign Out
                </button>
              </div>
            </Card>

            <Card className="border-white/10 p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Privacy</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Your data is encrypted and stored securely. Review the details in the privacy policy page.
                {' '}
                <Link to="/privacy-policy" className="text-cyan-300 hover:text-cyan-200">
                  View privacy policy
                </Link>
                .
              </p>
            </Card>
          </div>
        </div>

        {passwordOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-2xl shadow-slate-950/60">
              <div className="flex items-start justify-between border-b border-white/10 px-6 py-5">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <LockKeyhole className="h-5 w-5 text-cyan-300" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">Change Password</h2>
                </div>
                <div>
                  <p className="mt-1 text-sm text-slate-400">Enter your current password and choose a new one.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPasswordOpen(false)}
                  className="rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close password dialog"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-4 p-6">
                {passwordError ? <Alert type="error" title="Password update failed">{passwordError}</Alert> : null}
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-200">Current password</span>
                  <input
                    type="password"
                    value={passwordForm.current_password}
                    onChange={(event) => setPasswordForm((current) => ({ ...current, current_password: event.target.value }))}
                    className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/10"
                    required
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-200">New password</span>
                  <input
                    type="password"
                    value={passwordForm.new_password}
                    onChange={(event) => setPasswordForm((current) => ({ ...current, new_password: event.target.value }))}
                    className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/10"
                    required
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-200">Confirm new password</span>
                  <input
                    type="password"
                    value={passwordForm.confirm_password}
                    onChange={(event) => setPasswordForm((current) => ({ ...current, confirm_password: event.target.value }))}
                    className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/10"
                    required
                  />
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setPasswordOpen(false)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={passwordSubmitting}
                    className="rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {passwordSubmitting ? 'Saving...' : 'Update Password'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : null}
      </div>
    </DashboardLayout>
  );
};

export default Settings;
