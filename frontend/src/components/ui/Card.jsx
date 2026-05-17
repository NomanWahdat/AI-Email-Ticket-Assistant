import React from 'react';

const Card = ({ className = '', children, ...props }) => {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-slate-900/70 backdrop-blur-xl transition ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const Alert = ({ type = 'info', icon: Icon, title, children, className = '' }) => {
  const styles = {
    success: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-200',
    error: 'border-rose-500/20 bg-rose-500/10 text-rose-200',
    warning: 'border-amber-500/20 bg-amber-500/10 text-amber-200',
    info: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-200',
  };

  return (
    <div className={`rounded-2xl border backdrop-blur-sm px-4 py-3 ${styles[type]} ${className}`}>
      <div className="flex items-start gap-3">
        {Icon && <Icon className="h-5 w-5 shrink-0 mt-0.5" />}
        <div>
          {title && <p className="text-sm font-semibold">{title}</p>}
          {children && <div className="mt-1 text-sm">{children}</div>}
        </div>
      </div>
    </div>
  );
};

export { Card, Alert };
export default Card;
