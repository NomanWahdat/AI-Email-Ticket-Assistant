import React from 'react';

const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  icon: Icon, 
  children, 
  className = '',
  ...props 
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20 hover:translate-y-[-1px] hover:shadow-cyan-500/30',
    secondary: 'border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 hover:border-white/20',
    ghost: 'text-slate-300 hover:bg-white/5 hover:text-white',
    danger: 'bg-gradient-to-r from-rose-500 to-red-500 text-white hover:opacity-90',
  };

  const sizes = {
    sm: 'h-9 px-3 text-sm font-medium rounded-xl',
    md: 'h-11 px-5 text-sm font-semibold rounded-2xl',
    lg: 'h-12 px-6 text-base font-semibold rounded-2xl',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 transition disabled:cursor-not-allowed disabled:opacity-60 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
};

export default Button;
