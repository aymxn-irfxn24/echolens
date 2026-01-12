import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-12 text-center">
      <div className="inline-block border-y border-gold/40 py-2 px-6 mb-6">
        <h1 className="text-5xl font-serif font-black tracking-[-0.05em] text-onyx dark:text-gold uppercase">
          ECHO<span className="text-gold dark:text-cream-primary">LENS</span>
        </h1>
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-onyx/60 dark:text-cream-secondary max-w-md mx-auto px-4">
        Refined Clarity for the Modern Mind
      </p>
    </header>
  );
};

export default Header;