import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { downloadGeneratedResume } from '../utils/resumeGenerator';

export const HeroSection: React.FC = () => {
  const { data } = usePortfolio();
  const { profile } = data;

  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-[calc(100vh-68px)] max-w-7xl flex-col justify-center px-4 pb-16 pt-10 sm:px-6 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Identity Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
            </span>
            <span className="font-mono tracking-wide">{profile.statusText}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient-electric">{profile.name}.</span>
          </h1>

          <p className="mt-4 font-display text-xl font-semibold text-slate-800 dark:text-slate-100 sm:text-2xl">
            {profile.headline}
          </p>

          <p className="mt-3 font-mono text-xs font-medium tracking-wide text-blue-600 dark:text-cyan-300/90 sm:text-sm">
            {profile.subtitle}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {profile.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => downloadGeneratedResume(data)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:scale-[1.02] hover:shadow-cyan-500/40"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-cyan-500/60 hover:bg-cyan-500/10 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/60"
            >
              Explore My Work
              <ExternalLink className="h-4 w-4 text-cyan-500" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-300"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Connect
            </span>
            <div className="h-px w-8 bg-slate-300 dark:bg-white/15" />
            <div className="flex items-center gap-2.5">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-blue-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-violet-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Futuristic 3D-Inspired Visual + Profile Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
            {/* Ambient inner glow */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-violet-600/20 blur-3xl" />

            {/* Profile Image Placeholder */}
            <div className="relative flex flex-col items-center text-center">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-3xl border border-cyan-400/40 bg-gradient-to-br from-blue-600/20 via-cyan-500/15 to-violet-600/25 shadow-[0_0_40px_-10px_rgba(6,182,212,0.5)]">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-1.5 rounded-2xl border border-dashed border-cyan-400/35"
                />
                <span className="font-display text-4xl font-bold tracking-wider text-gradient-electric">
                  JTK
                </span>
                <span className="absolute -bottom-2.5 rounded-full border border-cyan-500/40 bg-slate-900 px-3 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                  Profile Photo Slot
                </span>
              </div>

              <div className="mt-7 w-full space-y-3 text-left">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-100/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-3">
                    <Terminal className="h-4 w-4 text-cyan-500" />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      Core Languages
                    </span>
                  </div>
                  <span className="font-mono text-xs text-cyan-600 dark:text-cyan-300">
                    Python · C
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-100/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-3">
                    <Code2 className="h-4 w-4 text-blue-500" />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      Web &amp; Frontend
                    </span>
                  </div>
                  <span className="font-mono text-xs text-blue-600 dark:text-blue-300">
                    HTML · CSS · JS
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-100/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-violet-500" />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      Craft &amp; Experience
                    </span>
                  </div>
                  <span className="font-mono text-xs text-violet-600 dark:text-violet-300">
                    UI/UX Design
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-100/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-3">
                    <Cpu className="h-4 w-4 text-emerald-500" />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      Institution
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                    AJCE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#dashboard"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mx-auto mt-12 inline-flex flex-col items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-slate-500 transition hover:text-cyan-400 dark:text-slate-400"
      >
        <span>Scroll to Command Center</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-cyan-400" />
        </motion.span>
      </motion.a>
    </section>
  );
};
