import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-2 border-gold/20 rounded-full"></div>
        <div className="absolute inset-0 border-2 border-t-gold rounded-full animate-spin"></div>
      </div>
      <p className="text-onyx/40 dark:text-cream-secondary text-[10px] font-bold uppercase tracking-[0.4em] animate-pulse">
        Clarifying Complexities
      </p>
    </div>
  );
};

export default LoadingSpinner;