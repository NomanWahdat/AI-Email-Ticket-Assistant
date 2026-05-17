import React from 'react';

const FormField = ({
  label,
  error,
  children,
  hint,
  required = false,
  className = '',
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-slate-200">
          {label}
          {required && <span className="text-rose-400">*</span>}
        </label>
      )}
      {children}
      {error && <p className="text-xs text-rose-300 font-medium">{error}</p>}
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
};

export const Input = React.forwardRef(({ error, icon: Icon, ...props }, ref) => {
  return (
    <div className="relative">
      {Icon && (
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
      )}
      <input
        ref={ref}
        className={`h-12 w-full rounded-2xl border bg-white/5 text-white outline-none placeholder:text-slate-500 transition ${
          Icon ? 'pl-11 pr-4' : 'px-4'
        } ${
          error
            ? 'border-rose-500/40 focus:border-rose-400/60 focus:ring-2 focus:ring-rose-400/20'
            : 'border-white/10 focus:border-cyan-400/40 focus:bg-white/8 focus:ring-2 focus:ring-cyan-400/10'
        }`}
        {...props}
      />
    </div>
  );
});

Input.displayName = 'Input';

export const Select = React.forwardRef(({ error, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={`h-12 w-full rounded-2xl border bg-white/5 text-white outline-none transition ${
        error
          ? 'border-rose-500/40 focus:border-rose-400/60 focus:ring-2 focus:ring-rose-400/20'
          : 'border-white/10 focus:border-cyan-400/40 focus:bg-white/8 focus:ring-2 focus:ring-cyan-400/10'
      } px-4`}
      {...props}
    />
  );
});

Select.displayName = 'Select';

export const Textarea = React.forwardRef(({ error, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={`w-full rounded-2xl border bg-white/5 px-4 py-3 text-white outline-none transition ${
        error
          ? 'border-rose-500/40 focus:border-rose-400/60 focus:ring-2 focus:ring-rose-400/20'
          : 'border-white/10 focus:border-cyan-400/40 focus:bg-white/8 focus:ring-2 focus:ring-cyan-400/10'
      }`}
      {...props}
    />
  );
});

Textarea.displayName = 'Textarea';

export default FormField;
