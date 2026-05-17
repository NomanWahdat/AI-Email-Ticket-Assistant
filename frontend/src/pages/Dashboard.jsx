import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Clock3, Loader2, Sparkles, Ticket, CheckCircle2, AlertTriangle, MessageSquareMore } from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';

const Dashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const response = await api.get('/tickets/');
        setTickets(response.data.results || response.data || []);
      } catch (err) {
        setError('Unable to load ticket data right now.');
      } finally {
        setLoading(false);
      }
    };

    loadTickets();
  }, []);

  const stats = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((ticket) => ticket.status === 'open').length;
    const resolved = tickets.filter((ticket) => ticket.status === 'resolved').length;
    const urgent = tickets.filter((ticket) => ticket.priority === 'high').length;

    return [
      { label: 'Total tickets', value: total, icon: Ticket, tone: 'from-cyan-400 to-blue-500' },
      { label: 'Open tickets', value: open, icon: AlertTriangle, tone: 'from-rose-400 to-orange-500' },
      { label: 'Resolved', value: resolved, icon: CheckCircle2, tone: 'from-emerald-400 to-teal-500' },
      { label: 'High priority', value: urgent, icon: MessageSquareMore, tone: 'from-fuchsia-400 to-violet-500' },
    ];
  }, [tickets]);

  const recentTickets = tickets.slice(0, 5);

  const statusClasses = (status) => {
    switch (status) {
      case 'open':
        return 'border-rose-500/20 bg-rose-500/10 text-rose-200';
      case 'in_progress':
        return 'border-amber-500/20 bg-amber-500/10 text-amber-200';
      case 'resolved':
        return 'border-emerald-500/20 bg-emerald-500/10 text-emerald-200';
      case 'closed':
        return 'border-slate-500/20 bg-slate-500/10 text-slate-200';
      default:
        return 'border-slate-500/20 bg-slate-500/10 text-slate-200';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Support overview</p>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Your ticket workspace at a glance</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                Track load, spot urgent issues, and jump into the newest tickets without leaving the dashboard.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/tickets" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100">
                Open tickets
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/analytics" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Analytics
                <Sparkles className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {error ? <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-5 py-4 text-rose-100">{error}</div> : null}

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <article key={stat.label} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-white/20">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.tone} text-slate-950`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm text-slate-400">{stat.label}</p>
                <p className="mt-1 text-3xl font-semibold text-white">{loading ? '—' : stat.value}</p>
              </article>
            );
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <h2 className="text-xl font-semibold text-white">Recent tickets</h2>
                <p className="text-sm text-slate-400">Latest items loaded from the API</p>
              </div>
              <Link to="/tickets" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
                View all
              </Link>
            </div>

            <div className="p-3 sm:p-4">
              {loading ? (
                <div className="flex min-h-[240px] items-center justify-center text-slate-400">
                  <Loader2 className="mr-3 h-5 w-5 animate-spin" /> Loading tickets...
                </div>
              ) : recentTickets.length ? (
                <div className="space-y-3">
                  {recentTickets.map((ticket) => (
                    <div key={ticket.ticket_id} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/8">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses(ticket.status)}`}>
                              {ticket.status.replace('_', ' ')}
                            </span>
                            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">{ticket.priority}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-white">{ticket.subject}</h3>
                          <p className="text-sm text-slate-400">{ticket.customer_name} • {ticket.customer_email}</p>
                        </div>
                        <div className="text-sm text-slate-400">
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/50 px-3 py-2">
                            <Clock3 className="h-4 w-4" />
                            {new Date(ticket.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/5 px-6 text-center text-slate-400">
                  No tickets found. Create the first one from the Tickets page.
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-slate-900/70 p-6 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">AI assist</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Triage faster</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Use the ticket list to prioritize urgent issues, resolve repetitive requests, and keep the support queue moving.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
              <h2 className="text-xl font-semibold text-white">Quick actions</h2>
              <div className="mt-4 grid gap-3">
                <Link to="/tickets" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/10">
                  Create or review tickets
                </Link>
                <Link to="/settings" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/10">
                  Adjust workspace settings
                </Link>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
