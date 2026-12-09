import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  CheckCircle2,
  Code,
  FolderGit2,
  PencilLine,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from './SectionHeader';

const STAT_ICONS: Record<string, React.ReactNode> = {
  'stat-projects': <FolderGit2 className="h-5 w-5 text-cyan-400" />,
  'stat-achievements': <Award className="h-5 w-5 text-violet-400" />,
  'stat-skills': <Code className="h-5 w-5 text-blue-400" />,
  'stat-goals': <Target className="h-5 w-5 text-emerald-400" />,
  'stat-learning': <TrendingUp className="h-5 w-5 text-amber-400" />,
};

export const DashboardSection: React.FC = () => {
  const { data, editMode, setEditMode, updateStat, updateProfile } = usePortfolio();

  // Compute live roadmap average progress per horizon for the dashboard chart
  const horizons: Array<'Short-Term' | 'Mid-Term' | 'Long-Term'> = [
    'Short-Term',
    'Mid-Term',
    'Long-Term',
  ];

  const roadmapChartData = horizons.map((h) => {
    const items = data.goals.filter((g) => g.horizon === h);
    const avg = items.length
      ? Math.round(items.reduce((acc, g) => acc + g.progress, 0) / items.length)
      : 0;
    return { name: h, progress: avg, count: items.length };
  });

  const skillDistributionData = [
    {
      name: 'Programming',
      count: data.skills.filter((s) => s.category === 'Programming').length,
    },
    {
      name: 'Development',
      count: data.skills.filter((s) => s.category === 'Development').length,
    },
    {
      name: 'Design',
      count: data.skills.filter((s) => s.category === 'Design').length,
    },
    {
      name: 'Other',
      count: data.skills.filter((s) => s.category === 'Other Skills').length,
    },
  ];

  return (
    <section id="dashboard" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Command Center"
          title="Professional Dashboard"
          subtitle="A live, editable control center tracking projects, milestones, skills, and learning momentum—built with transparent, configurable metrics rather than fabricated numbers."
        />

        <div className="mb-10 flex items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            {editMode ? (
              <input
                type="text"
                value={data.profile.statusText}
                onChange={(e) => updateProfile({ statusText: e.target.value })}
                aria-label="Edit personal status"
                className="w-64 bg-transparent font-mono text-xs focus:outline-none"
              />
            ) : (
              <span className="font-mono">{data.profile.statusText}</span>
            )}
          </div>
          {!editMode && (
            <button
              type="button"
              onClick={() => setEditMode(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-600 transition hover:bg-cyan-500/20 dark:text-cyan-300"
            >
              <PencilLine className="h-3.5 w-3.5" />
              Configure Stats
            </button>
          )}
        </div>
      </div>

      {/* 5 Editable Statistic Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {data.dashboardStats.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="glass-panel glass-card-hover rounded-2xl p-5"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5">
                {STAT_ICONS[stat.id]}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Editable
              </span>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>

              {editMode ? (
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    max={stat.unit === '%' ? 100 : 9999}
                    placeholder="—"
                    value={stat.value ?? ''}
                    onChange={(e) => {
                      const raw = e.target.value;
                      updateStat(stat.id, raw === '' ? null : Number(raw));
                    }}
                    className="w-full rounded-lg border border-cyan-500/40 bg-white/80 px-2.5 py-1 font-display text-xl font-bold text-slate-900 focus:outline-none dark:bg-slate-900/80 dark:text-white"
                  />
                  {stat.unit && (
                    <span className="font-mono text-sm text-cyan-400">{stat.unit}</span>
                  )}
                </div>
              ) : (
                <p className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {stat.value !== null ? (
                    <>
                      {stat.value}
                      {stat.unit ?? ''}
                    </>
                  ) : (
                    <span className="text-base font-medium text-cyan-600 dark:text-cyan-300/90">
                      {stat.displayPlaceholder}
                    </span>
                  )}
                </p>
              )}

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{stat.note}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts & Activity Row */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-2xl p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Roadmap Momentum by Horizon
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Average completion across Short-Term, Mid-Term, and Long-Term goals
              </p>
            </div>
            <span className="rounded-lg bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-blue-600 dark:text-blue-300">
              Live Data
            </span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roadmapChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0b1020',
                    border: '1px solid rgba(6,182,212,0.35)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="progress" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Competency Matrix Coverage
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Distribution of tracked skills across core engineering &amp; design domains
              </p>
            </div>
            <span className="rounded-lg bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-violet-600 dark:text-violet-300">
              {data.skills.length} Skills
            </span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={skillDistributionData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0b1020',
                    border: '1px solid rgba(139,92,246,0.35)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Live Focus Feed */}
      <div className="glass-panel mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-cyan-400" />
          <p className="text-sm text-slate-700 dark:text-slate-200">
            <span className="font-semibold">HQ Transparency Mode:</span> Placeholder slots are
            clearly marked so you can replace them with verified projects, certificates, and
            self-assessed metrics anytime.
          </p>
        </div>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          Saved automatically in browser storage
        </span>
      </div>
    </section>
  );
};
