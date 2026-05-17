import React from 'react';

const EmptyState = ({ icon: Icon, title, description, action, actionLabel }) => {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] px-6 py-12 text-center backdrop-blur-sm">
      {Icon && (
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
          <Icon className="h-7 w-7 text-cyan-300" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      {description && (
        <p className="mt-2 max-w-sm text-sm text-slate-400">{description}</p>
      )}
      {action && (
        <button
          type="button"
          onClick={action}
          className="mt-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:shadow-lg hover:shadow-cyan-500/20"
        >
          {actionLabel || 'Take action'}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
