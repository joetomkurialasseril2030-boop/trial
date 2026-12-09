import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Compass, Flag, Rocket } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { GoalHorizon, GoalStatus } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const HORIZONS: Array<{
  key: GoalHorizon;
  label: string;
  icon: React.ReactNode;
  accent: string;
}> = [
  {
    key: 'Short-Term',
    label: 'Short-Term Goals',
    icon: <Flag className="h-5 w-5 text-cyan-400" />,
    accent: 'from-cyan-500 to-blue-500',
  },
  {
    key: 'Mid-Term',
    label: 'Mid-Term Goals',
    icon: <Compass className="h-5 w-5 text-blue-400" />,
    accent: 'from-blue-500 to-violet-500',
  },
  {
    key: 'Long-Term',
    label: 'Long-Term Goals',
    icon: <Rocket className="h-5 w-5 text-violet-400" />,
    accent: 'from-violet-500 to-fuchsia-500',
  },
];

const STATUS_BADGES: Record<GoalStatus, string> = {
  'Not Started': 'bg-slate-500/15 text-slate-600 dark:text-slate-300',
  'In Progress': 'bg-blue-500/15 text-blue-600 dark:text-blue-300',
  'Active Focus': 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300',
  Completed: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
};

export const RoadmapSection: React.FC = () => {
  const { data, editMode, updateGoal } = usePortfolio();

  return (
    <section id="roadmap" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Future Trajectory"
        title="What's Next?"
        subtitle="A structured, interactive roadmap across short-term foundations, mid-term engineering milestones, and long-term career aspirations."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {HORIZONS.map((horizon, hIdx) => {
          const items = data.goals.filter((g) => g.horizon === horizon.key);
          return (
            <motion.div
              key={horizon.key}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: hIdx * 0.08 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="mb-6 flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5">
                    {horizon.icon}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {horizon.label}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {items.length} Goals
                </span>
              </div>

              <div className="space-y-5">
                {items.map((goal) => (
                  <div
                    key={goal.id}
                    className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            goal.status === 'Completed'
                              ? 'text-emerald-400'
                              : 'text-cyan-400/70'
                          }`}
                        />
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                          {goal.title}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      {editMode ? (
                        <select
                          value={goal.status}
                          onChange={(e) =>
                            updateGoal(goal.id, { status: e.target.value as GoalStatus })
                          }
                          className="rounded-lg border border-cyan-500/40 bg-white px-2 py-1 text-[11px] dark:bg-slate-900 dark:text-white"
                        >
                          <option value="Not Started">Not Started</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Active Focus">Active Focus</option>
                          <option value="Completed">Completed</option>
                        </select>
                      ) : (
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                            STATUS_BADGES[goal.status]
                          }`}
                        >
                          {goal.status}
                        </span>
                      )}

                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {goal.progress}%
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${horizon.accent} transition-all duration-500`}
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>

                    {editMode && (
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={goal.progress}
                        onChange={(e) =>
                          updateGoal(goal.id, { progress: Number(e.target.value) })
                        }
                        aria-label={`Progress for ${goal.title}`}
                        className="mt-2 h-1.5 w-full accent-cyan-400"
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
