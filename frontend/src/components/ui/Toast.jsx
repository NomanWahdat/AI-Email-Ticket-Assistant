import React, { useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react';

const Toast = ({ id, type = 'info', title, message, onClose, duration = 5000 }) => {
  useEffect(() => {
    if (duration) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-400" />,
    error: <AlertCircle className="h-5 w-5 text-rose-400" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-400" />,
    info: <Info className="h-5 w-5 text-cyan-400" />,
  };

  const bgColors = {
    success: 'border-emerald-500/20 bg-emerald-500/10 from-emerald-500/5 to-emerald-500/[0.02]',
    error: 'border-rose-500/20 bg-rose-500/10 from-rose-500/5 to-rose-500/[0.02]',
    warning: 'border-amber-500/20 bg-amber-500/10 from-amber-500/5 to-amber-500/[0.02]',
    info: 'border-cyan-500/20 bg-cyan-500/10 from-cyan-500/5 to-cyan-500/[0.02]',
  };

  const textColors = {
    success: 'text-emerald-200',
    error: 'text-rose-200',
    warning: 'text-amber-200',
    info: 'text-cyan-200',
  };

  return (
    <div
      className={`pointer-events-auto flex items-start gap-3 rounded-2xl border backdrop-blur-xl bg-gradient-to-r px-4 py-3 shadow-xl shadow-slate-950/20 transition ${bgColors[type]}`}
    >
      {icons[type]}
      <div className="flex-1">
        {title && <p className={`text-sm font-semibold ${textColors[type]}`}>{title}</p>}
        {message && <p className="mt-1 text-sm text-slate-300">{message}</p>}
      </div>
      <button
        onClick={onClose}
        className="shrink-0 text-slate-400 transition hover:text-white"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Toast;
