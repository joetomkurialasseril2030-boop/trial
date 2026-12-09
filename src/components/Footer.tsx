import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface FooterProps {
  onShow404: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onShow404 }) => {
  const { data } = usePortfolio();
  const { profile } = data;

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-md dark:border-white/10 dark:bg-[#04060d]/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/10 font-display text-sm font-bold text-cyan-500">
            JTK
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              {profile.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {profile.institution} · Futuristic Digital HQ
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500 dark:text-slate-400">
          <a href="#dashboard" className="hover:text-cyan-400">
            Dashboard
          </a>
          <a href="#projects" className="hover:text-cyan-400">
            Projects
          </a>
          <a href="#roadmap" className="hover:text-cyan-400">
            Roadmap
          </a>
          <button type="button" onClick={onShow404} className="hover:text-cyan-400">
            404 View
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-500 transition hover:text-cyan-400 dark:text-slate-400"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-500 transition hover:text-blue-400 dark:text-slate-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-slate-500 transition hover:text-violet-400 dark:text-slate-400"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
