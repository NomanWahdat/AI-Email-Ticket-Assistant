import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare, ShieldCheck, Ticket } from 'lucide-react';

const HelpCenter = () => {
  const faqs = [
    {
      question: 'How do I create a ticket?',
      answer: 'Go to the Tickets page, click New Ticket, and fill in the customer details and issue description.',
    },
    {
      question: 'How does AI help?',
      answer: 'The system classifies tickets, suggests priorities, and generates a draft response to speed up support work.',
    },
    {
      question: 'Who can see analytics and activity?',
      answer: 'Those pages are available to support staff and admins only.',
    },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.12),_transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_100%)] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Support center</p>
          <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Help Center</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">
            Find quick answers, learn how the support workspace works, and get in touch if you need help.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/login" className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
              Back to sign in
            </Link>
            <Link to="/privacy-policy" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Privacy policy
            </Link>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <Ticket className="h-6 w-6 text-cyan-300" />
            <h2 className="mt-4 text-lg font-semibold text-white">Tickets</h2>
            <p className="mt-2 text-sm text-slate-400">Create, filter, and manage support issues from one dashboard.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <ShieldCheck className="h-6 w-6 text-emerald-300" />
            <h2 className="mt-4 text-lg font-semibold text-white">Access</h2>
            <p className="mt-2 text-sm text-slate-400">Analytics and activity feeds are limited to support staff and admins.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <Mail className="h-6 w-6 text-fuchsia-300" />
            <h2 className="mt-4 text-lg font-semibold text-white">Contact</h2>
            <p id="contact-support" className="mt-2 text-sm text-slate-400">
              Use your support inbox or team channel to contact the workspace owner.
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <MessageSquare className="h-5 w-5 text-cyan-300" />
            <h2 className="text-xl font-semibold text-white">Frequently asked questions</h2>
          </div>
          <div className="mt-6 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HelpCenter;
