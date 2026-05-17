import React from 'react';

const SkeletonLoader = ({ count = 3, variant = 'card' }) => {
  if (variant === 'card') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="h-24 animate-pulse rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 to-white/[0.02] backdrop-blur-sm"
          />
        ))}
      </div>
    );
  }

  if (variant === 'stat') {
    return (
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-3xl border border-white/10 bg-gradient-to-r from-white/5 to-white/[0.02] backdrop-blur-sm"
          />
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
            <div className="h-4 w-3/4 animate-pulse rounded bg-white/10" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-white/10" />
          </div>
        ))}
      </div>
    );
  }

  return null;
};

export default SkeletonLoader;
