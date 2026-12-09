import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/40 bg-white/90 text-cyan-600 shadow-lg shadow-cyan-500/20 backdrop-blur-md transition hover:-translate-y-1 hover:bg-cyan-500 hover:text-white dark:bg-[#0d1323]/90 dark:text-cyan-300 dark:hover:bg-cyan-500 dark:hover:text-slate-950"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};
