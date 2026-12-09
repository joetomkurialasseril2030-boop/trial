import React from 'react';
import { ArrowLeft, Terminal } from 'lucide-react';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onReturnHome }) => {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 py-20">
      <div className="glass-panel max-w-lg rounded-3xl p-8 text-center sm:p-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
          <Terminal className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-500">
          Error 404 // Route Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          Signal Lost in Space
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          The requested sector of Joe Tom Kurialasseril&apos;s Digital HQ does not exist or has
          moved. Let&apos;s route you back to the main command center.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:scale-[1.02]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Digital HQ
        </button>
      </div>
    </section>
  );
};
