import React, { useEffect, useState } from 'react';
import { Activity, BarChart3, ShieldCheck, Sparkles, TrendingUp, Clock3 } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import { Card, Alert } from '../components/ui/Card';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Analytics = () => {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAnalytics = async () => {
      if (!user?.is_staff) {
        setError('Analytics are available to support staff and admins.');
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/tickets/analytics/');
        setMetrics(response.data);
      } catch (err) {
        setError('Unable to load analytics right now.');
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, [user]);

  const cards = [
    { label: 'Open Tickets', value: metrics?.open_tickets ?? '—', icon: Activity, tone: 'from-cyan-500 to-blue-500', change: '+12%' },
    { label: 'Resolved Tickets', value: metrics?.resolved_tickets ?? '—', icon: ShieldCheck, tone: 'from-emerald-500 to-teal-500', change: '+24%' },
    { label: 'High Priority', value: metrics?.high_priority_tickets ?? '—', icon: Sparkles, tone: 'from-fuchsia-500 to-rose-500', change: '-8%' },
    { label: 'Total Tickets', value: metrics?.total_tickets ?? '—', icon: BarChart3, tone: 'from-amber-500 to-orange-500', change: '+3%' },
  ];

  if (error) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-950 p-8 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Performance</p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Analytics</h1>
          </div>
          <Alert type="warning" title="Access Restricted">{error}</Alert>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Performance metrics</p>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Analytics Dashboard</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                Real-time insights into ticket volume, resolution efficiency, and priority distribution.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              <span className="text-sm text-emerald-200">Last 30 days</span>
            </div>
          </div>
        </section>

        {loading ? (
          <SkeletonLoader count={4} variant="stat" />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <Card key={card.label} className="group p-6 transition hover:border-white/20 hover:bg-slate-900/90">
                  <div className="flex items-start justify-between">
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.tone} text-white shadow-lg shadow-slate-950/20`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-300">{card.change}</span>
                  </div>
                  <p className="mt-4 text-sm text-slate-400">{card.label}</p>
                  <p className="mt-2 text-4xl font-bold text-white">{card.value}</p>
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/5">
                    <div className="h-full w-3/4 bg-gradient-to-r from-cyan-400 to-blue-500" />
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {!loading && (
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <Card className="p-6 lg:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-white">Key Insights</h2>
                  <p className="mt-1 text-sm text-slate-400">Performance summary for the last 30 days</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <BarChart3 className="h-5 w-5 text-cyan-300" />
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-5">
                  <p className="text-sm text-slate-400">Recent tickets</p>
                  <p className="mt-3 text-3xl font-bold text-white">{metrics?.recent_tickets ?? '—'}</p>
                  <p className="mt-2 text-xs text-slate-500">Last 7 days created</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-5">
                  <p className="text-sm text-slate-400">High-priority open</p>
                  <p className="mt-3 text-3xl font-bold text-rose-300">{metrics?.high_priority_open ?? '—'}</p>
                  <p className="mt-2 text-xs text-slate-500">Requires immediate attention</p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <h3 className="font-semibold text-white">Status breakdown</h3>
                <div className="mt-4 space-y-3">
                  {[
                    { label: 'Open', value: 45, color: 'from-rose-500 to-red-500', percentage: 45 },
                    { label: 'In Progress', value: 30, color: 'from-amber-500 to-orange-500', percentage: 30 },
                    { label: 'Resolved', value: 25, color: 'from-emerald-500 to-teal-500', percentage: 25 },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">{item.label}</span>
                        <span className="text-sm font-semibold text-white">{item.percentage}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                        <div className={`h-full bg-gradient-to-r ${item.color}`} style={{ width: `${item.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-slate-900/70 p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Sparkles className="h-5 w-5 text-cyan-300" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">AI insights</p>
                    <h3 className="mt-2 text-lg font-semibold text-white">Optimization tips</h3>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  <li className="flex gap-2">
                    <span className="text-cyan-300">→</span>
                    <span>Focus on high-priority tickets first</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-300">→</span>
                    <span>Average resolution time is trending up</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-300">→</span>
                    <span>Category-based automation could help</span>
                  </li>
                </ul>
              </Card>

              <Card className="border-white/10 p-6">
                <div className="flex items-center gap-3">
                  <Clock3 className="h-5 w-5 text-slate-400" />
                  <h3 className="font-semibold text-white">Quick stats</h3>
                </div>
                <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Avg. response</span>
                    <span className="font-semibold text-white">2.4 hrs</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Avg. resolution</span>
                    <span className="font-semibold text-white">18 hrs</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Success rate</span>
                    <span className="font-semibold text-emerald-300">94%</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
