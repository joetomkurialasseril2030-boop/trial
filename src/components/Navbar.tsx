import React, { useState } from 'react';
import { Menu, Moon, PencilLine, RotateCcw, Sun, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateHome: () => void;
}

const NAV_LINKS = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Milestones', href: '#achievements' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme, onNavigateHome }) => {
  const { editMode, setEditMode, resetToDefaults } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-[#04060d]/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={onNavigateHome}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/40 bg-gradient-to-br from-blue-600/20 via-cyan-500/20 to-violet-600/20 font-display text-sm font-bold tracking-wider text-cyan-600 transition group-hover:shadow-[0_0_18px_rgba(6,182,212,0.5)] dark:text-cyan-300">
            JTK
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold leading-none text-slate-900 dark:text-white">
              Joe Tom Kurialasseril
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Digital HQ
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onNavigateHome}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEditMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              editMode
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-700 dark:text-cyan-200 shadow-[0_0_16px_rgba(6,182,212,0.3)]'
                : 'border-slate-300/80 bg-white/60 text-slate-700 hover:border-cyan-500/50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200'
            }`}
            title="Toggle interactive Edit HQ mode to customize stats, skills, projects, and goals"
          >
            <PencilLine className="h-3.5 w-3.5" />
            <span>{editMode ? 'Editing HQ' : 'Edit HQ'}</span>
          </button>

          {editMode && (
            <button
              type="button"
              onClick={resetToDefaults}
              className="hidden items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-500/20 dark:text-rose-300 sm:inline-flex"
              title="Reset all edited portfolio values back to defaults"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white/60 text-slate-700 transition hover:border-cyan-500/50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-blue-600" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white/60 text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/70 bg-white/95 px-4 py-4 dark:border-white/10 dark:bg-[#070b16]/95 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  onNavigateHome();
                  setMobileOpen(false);
                }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
