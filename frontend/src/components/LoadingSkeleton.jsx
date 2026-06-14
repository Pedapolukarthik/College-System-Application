import React from 'react';

// Single Event Card Loading Skeleton
export const EventCardSkeleton = () => {
  return (
    <div className="glass-panel rounded-2xl overflow-hidden p-5 flex flex-col gap-4 animate-pulse border border-white/5">
      {/* Visual aspect placeholder */}
      <div className="aspect-video bg-white/5 rounded-xl w-full" />
      {/* Title */}
      <div className="h-6 bg-white/10 rounded-md w-3/4 mt-2" />
      {/* Description */}
      <div className="space-y-2">
        <div className="h-4 bg-white/5 rounded-md w-full" />
        <div className="h-4 bg-white/5 rounded-md w-5/6" />
      </div>
      {/* Specs divider */}
      <div className="border-t border-white/5 pt-4 grid grid-cols-2 gap-4">
        <div className="h-3 bg-white/5 rounded-md w-2/3" />
        <div className="h-3 bg-white/5 rounded-md w-1/2" />
      </div>
      {/* Button */}
      <div className="h-10 bg-white/5 rounded-xl w-full mt-4" />
    </div>
  );
};

// Dashboard Stats Card Skeleton
export const StatsSkeleton = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((n) => (
        <div key={n} className="glass-panel rounded-2xl p-6 border border-white/5 animate-pulse flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="h-4 bg-white/5 rounded-md w-1/3" />
            <div className="w-8 h-8 rounded-lg bg-white/5" />
          </div>
          <div className="h-8 bg-white/10 rounded-md w-1/2" />
          <div className="h-3 bg-white/5 rounded-md w-2/3" />
        </div>
      ))}
    </div>
  );
};

// Global spinner overlay
export const SpinnerOverlay = () => {
  return (
    <div className="flex items-center justify-center min-h-[50vh] w-full">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-white/5 border-t-brand-violet animate-spin" />
        <div className="absolute inset-0 w-12 h-12 rounded-full border border-white/10 animate-ping opacity-25" />
      </div>
    </div>
  );
};
