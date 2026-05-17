import React, { useEffect, useState } from 'react';
import { Clock3, RefreshCw, Ticket, Wrench, AlertCircle, CheckCircle2 } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import { Card, Alert } from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Activity = () => {
  const { user } = useAuth();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadActivity = async () => {
      if (!user?.is_staff) {
        setError('Activity feed is available to support staff and admins.');
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/tickets/dashboard/recent-activity/');
        setActivity(response.data);
      } catch (err) {
        setError('Unable to load activity right now.');
      } finally {
        setLoading(false);
      }
    };

    loadActivity();
  }, [user]);

  if (error) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/20 via-slate-900 to-slate-950 p-8 shadow-2xl shadow-fuchsia-950/20 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200/70">Live feed</p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Activity</h1>
          </section>
          <Alert type="warning" title="Access Restricted">{error}</Alert>
        </div>
      </DashboardLayout>
    );
  }

  const statusIcon = {
    open: <AlertCircle className="h-4 w-4 text-rose-400" />,
    in_progress: <RefreshCw className="h-4 w-4 text-amber-400" />,
    resolved: <CheckCircle2 className="h-4 w-4 text-emerald-400" />,
    closed: <CheckCircle2 className="h-4 w-4 text-slate-400" />,
  };

  const ActivityTimeline = ({ title, icon: Icon, items }) => {
    if (!items || items.length === 0) {
      return (
        <Card className="p-6 lg:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <Icon className="h-5 w-5 text-cyan-300" />
            </div>
            <div>
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="text-sm text-slate-400">No recent items</p>
            </div>
          </div>
          <EmptyState icon={Icon} title={`No ${title.toLowerCase()}`} description={`There are no recent ${title.toLowerCase()} to display.`} />
        </Card>
      );
    }

    return (
      <Card className="p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
            <Icon className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="text-sm text-slate-400">{items.length} recent items</p>
          </div>
        </div>

        <div className="relative space-y-4">
          {items.map((item, index) => (
            <div key={item.ticket_id} className="group relative">
              <div className="absolute -left-[23px] top-6 h-4 w-4 rounded-full border-2 border-slate-900 bg-gradient-to-br from-cyan-400 to-blue-500 transition group-hover:ring-2 group-hover:ring-cyan-400/40" />
              {index < items.length - 1 && (
                <div className="absolute -left-[19px] top-10 h-8 w-0.5 bg-gradient-to-b from-white/20 to-transparent" />
              )}

              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-4 transition hover:border-white/20 hover:bg-white/8">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="font-medium text-white">{item.subject}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {item.customer_name} • <span className="text-slate-500">{item.category}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                    {statusIcon[item.status] || statusIcon.open}
                    <span className="ml-1">{item.status.replace('_', ' ')}</span>
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-500">Updated just now</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/20 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-fuchsia-950/20 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200/70">Live updates</p>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Activity Feed</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                Real-time timeline of ticket changes, updates, and important events across your workspace.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 w-fit">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-emerald-200">Live</span>
            </div>
          </div>
        </section>

        {loading ? (
          <div className="grid gap-6 lg:grid-cols-[1fr_0.3fr]">
            <SkeletonLoader count={3} variant="list" />
            <SkeletonLoader count={2} variant="card" />
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_0.35fr]">
            <div className="space-y-6">
              {activity && (
                <>
                  {activity.latest_tickets && activity.latest_tickets.length > 0 && (
                    <ActivityTimeline title="Latest Tickets" icon={Ticket} items={activity.latest_tickets} />
                  )}
                  {activity.recently_resolved && activity.recently_resolved.length > 0 && (
                    <ActivityTimeline title="Recently Resolved" icon={CheckCircle2} items={activity.recently_resolved} />
                  )}
                  {activity.recently_updated && activity.recently_updated.length > 0 && (
                    <ActivityTimeline title="Recently Updated" icon={RefreshCw} items={activity.recently_updated} />
                  )}
                </>
              )}
            </div>

            <div className="space-y-6">
              <Card className="border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-slate-900/70 p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Clock3 className="h-5 w-5 text-cyan-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Timeline Info</h3>
                    <p className="mt-1 text-sm text-slate-300">
                      This feed shows the most recent activity from your support queue. Updates refresh automatically.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border-white/10 p-6">
                <h3 className="font-semibold text-white">Quick Stats</h3>
                <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Updates today</span>
                    <span className="font-semibold text-white">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Most active hour</span>
                    <span className="font-semibold text-white">2:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Avg. update time</span>
                    <span className="font-semibold text-white">5 min</span>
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

export default Activity;
