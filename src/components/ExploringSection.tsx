import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, Globe2, Palette, Terminal } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { LearningStatus } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const STATUS_STYLES: Record<LearningStatus, string> = {
  Exploring: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300',
  Practicing: 'border-blue-500/40 bg-blue-500/15 text-blue-600 dark:text-blue-300',
  'Deep Dive': 'border-violet-500/40 bg-violet-500/15 text-violet-600 dark:text-violet-300',
  Planned: 'border-slate-400/40 bg-slate-500/10 text-slate-600 dark:text-slate-300',
};

const DOMAIN_ICONS: Record<string, React.ReactNode> = {
  'Programming Concepts': <Terminal className="h-5 w-5 text-cyan-400" />,
  'Modern Web Technologies': <Globe2 className="h-5 w-5 text-blue-400" />,
  'UI/UX Design Trends': <Palette className="h-5 w-5 text-violet-400" />,
  'Software Development Practices': <BookOpen className="h-5 w-5 text-emerald-400" />,
  'Emerging Technologies': <Cpu className="h-5 w-5 text-amber-400" />,
};

export const ExploringSection: React.FC = () => {
  const { data, editMode, updateExploringStatus } = usePortfolio();

  return (
    <section id="exploring" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Learning Radar"
        title="Currently Exploring."
        subtitle="An interactive learning dashboard highlighting the programming concepts, modern web technologies, UI/UX trends, and engineering practices I am actively studying."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.exploring.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="glass-panel glass-card-hover flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5">
                  {DOMAIN_ICONS[item.domain] ?? <Cpu className="h-5 w-5 text-cyan-400" />}
                </span>

                {editMode ? (
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateExploringStatus(item.id, e.target.value as LearningStatus)
                    }
                    aria-label={`Learning status for ${item.topic}`}
                    className="rounded-lg border border-cyan-500/40 bg-white px-2.5 py-1 font-mono text-xs dark:bg-slate-900 dark:text-white"
                  >
                    <option value="Exploring">Exploring</option>
                    <option value="Practicing">Practicing</option>
                    <option value="Deep Dive">Deep Dive</option>
                    <option value="Planned">Planned</option>
                  </select>
                ) : (
                  <span
                    className={`rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium ${
                      STATUS_STYLES[item.status]
                    }`}
                  >
                    {item.status}
                  </span>
                )}
              </div>

              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {item.domain}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {item.topic}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.summary}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
