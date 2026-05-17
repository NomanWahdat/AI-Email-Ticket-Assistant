import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto flex max-w-2xl flex-col items-start gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Not found</p>
        <h1 className="text-4xl font-semibold">This page does not exist.</h1>
        <p className="max-w-lg text-sm text-slate-400">
          The route may have moved or never existed. Return to the dashboard to continue managing tickets.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
