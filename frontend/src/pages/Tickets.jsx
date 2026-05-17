import React, { useEffect, useMemo, useState } from 'react';
import { Filter, Loader2, Plus, Search, X, AlertCircle, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import EmptyState from '../components/ui/EmptyState';
import FormField, { Input, Select, Textarea } from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { Card, Alert } from '../components/ui/Card';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Tickets = () => {
  const location = useLocation();
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
    defaultValues: {
      customer_name: user?.username || '',
      customer_email: user?.email || '',
      subject: '',
      message: '',
      category: 'general',
      priority: 'medium',
    },
  });

  useEffect(() => {
    setValue('customer_name', user?.username || '');
    setValue('customer_email', user?.email || '');
  }, [user, setValue]);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const queryParam = searchParams.get('query');
    if (queryParam) {
      setQuery(queryParam);
    }
  }, [location.search]);

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const response = await api.get('/tickets/');
        setTickets(response.data.results || response.data || []);
      } catch (err) {
        setError('Unable to load tickets right now.');
      } finally {
        setLoading(false);
      }
    };

    loadTickets();
  }, []);

  const filters = [
    { label: 'All Tickets', value: 'all' },
    { label: 'Open', value: 'open' },
    { label: 'In Progress', value: 'in_progress' },
    { label: 'Resolved', value: 'resolved' },
  ];

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const searchMatch = [ticket.subject, ticket.customer_name, ticket.customer_email, ticket.category]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase());
      const filterMatch = selectedFilter === 'all' || ticket.status === selectedFilter;
      return searchMatch && filterMatch;
    });
  }, [tickets, query, selectedFilter]);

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

  const priorityClasses = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-rose-200';
      case 'medium':
        return 'text-amber-200';
      case 'low':
        return 'text-emerald-200';
      default:
        return 'text-slate-300';
    }
  };

  const onCreate = async (data) => {
    setSubmitting(true);
    setFormError('');
    setSuccessMessage('');
    try {
      const response = await api.post('/tickets/', data);
      const createdTicket = response.data;
      setTickets((current) => [createdTicket, ...current]);
      setSuccessMessage('Ticket created successfully!');
      reset({
        customer_name: user?.username || '',
        customer_email: user?.email || '',
        subject: '',
        message: '',
        category: 'general',
        priority: 'medium',
      });
      setTimeout(() => setCreateOpen(false), 1500);
    } catch (err) {
      setFormError('Unable to create the ticket right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/20 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-fuchsia-950/20 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200/70">Support queue</p>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Tickets</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                Search, filter, and manage customer support tickets from one centralized workspace.
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              icon={Plus}
              onClick={() => setCreateOpen(true)}
            >
              New Ticket
            </Button>
          </div>
        </section>

        {error && <Alert type="error" title="Error loading tickets">{error}</Alert>}

        <section className="grid gap-4 lg:grid-cols-[1fr_0.35fr]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by subject, customer, or category..."
              className="h-12 w-full rounded-2xl border border-white/10 bg-slate-900/70 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="h-4 w-4 shrink-0 text-slate-500" />
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setSelectedFilter(filter.value)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedFilter === filter.value
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          {loading ? (
            <SkeletonLoader count={5} variant="list" />
          ) : filteredTickets.length ? (
            filteredTickets.map((ticket) => (
              <Card
                key={ticket.ticket_id}
                className="group p-6 transition hover:border-white/20 hover:bg-slate-900/80"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses(ticket.status)}`}>
                        {ticket.status.replace('_', ' ')}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">
                        {ticket.category}
                      </span>
                      <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${priorityClasses(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300 transition">
                        {ticket.subject}
                      </h3>
                      <p className="mt-2 text-sm text-slate-400">
                        {ticket.customer_name} • {ticket.customer_email}
                      </p>
                    </div>

                    <p className="max-w-3xl text-sm leading-6 text-slate-300 line-clamp-2">
                      {ticket.message}
                    </p>

                    <p className="text-xs text-slate-500">
                      Created {new Date(ticket.created_at).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col gap-3 lg:items-end">
                    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] px-4 py-3 text-right">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Ticket ID</p>
                      <p className="mt-1 font-mono text-sm font-semibold text-cyan-300">#{ticket.ticket_id}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <EmptyState
              icon={AlertCircle}
              title="No tickets match your filters"
              description={selectedFilter === 'all' && query === '' ? 'Create your first support ticket' : 'Try adjusting your search or filters'}
              action={() => setCreateOpen(true)}
              actionLabel="Create Ticket"
            />
          )}
        </section>

        {/* Create Ticket Modal */}
        {createOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/80 p-4 backdrop-blur-sm sm:items-center">
            <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl shadow-slate-950/80">
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-8 bg-gradient-to-r from-fuchsia-500/10 to-slate-900/70">
                <div>
                  <h2 className="text-xl font-semibold text-white">Create Ticket</h2>
                  <p className="mt-1 text-sm text-slate-400">Submit a new customer issue into the support queue</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close create ticket form"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="overflow-y-auto flex-1 p-6 sm:p-8">
                {formError && <Alert type="error" title="Error">{formError}</Alert>}
                {successMessage && <Alert type="success" title="Success">{successMessage}</Alert>}

                <form onSubmit={handleSubmit(onCreate)} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField label="Customer Name" required error={errors.customer_name?.message}>
                      <Input {...register('customer_name', { required: 'Customer name is required' })} placeholder="John Doe" />
                    </FormField>

                    <FormField label="Email Address" required error={errors.customer_email?.message}>
                      <Input
                        type="email"
                        {...register('customer_email', { required: 'Email is required' })}
                        placeholder="john@example.com"
                      />
                    </FormField>
                  </div>

                  <FormField label="Subject" required error={errors.subject?.message}>
                    <Input
                      {...register('subject', { required: 'Subject is required' })}
                      placeholder="What is the issue about?"
                    />
                  </FormField>

                  <FormField label="Message" required error={errors.message?.message}>
                    <Textarea
                      {...register('message', { required: 'Message is required' })}
                      placeholder="Describe the issue in detail..."
                      rows={4}
                    />
                  </FormField>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField label="Category" required>
                      <Select {...register('category')}>
                        <option value="general">General Inquiry</option>
                        <option value="technical">Technical Issue</option>
                        <option value="payment">Payment Question</option>
                        <option value="refund">Refund Request</option>
                        <option value="account">Account Issue</option>
                      </Select>
                    </FormField>

                    <FormField label="Priority" required>
                      <Select {...register('priority')}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </Select>
                    </FormField>
                  </div>

                  {/* Modal Footer */}
                  <div className="border-t border-white/10 pt-6 mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Button
                      type="button"
                      variant="secondary"
                      size="md"
                      onClick={() => setCreateOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={submitting}
                    >
                      {submitting ? 'Creating...' : 'Create Ticket'}
                    </Button>
                  </div>
                </form>
              </div>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Tickets;
