import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Globe, Palette, SlidersHorizontal } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SkillCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Programming',
  'Development',
  'Design',
  'Other Skills',
];

const CATEGORY_ICONS: Record<SkillCategory, React.ReactNode> = {
  Programming: <Code2 className="h-4 w-4 text-cyan-400" />,
  Development: <Globe className="h-4 w-4 text-blue-400" />,
  Design: <Palette className="h-4 w-4 text-violet-400" />,
  'Other Skills': <Brain className="h-4 w-4 text-emerald-400" />,
};

export const SkillsSection: React.FC = () => {
  const { data, editMode, setEditMode, updateSkillProficiency } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? data.skills
      : data.skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical & Creative Arsenal"
          subtitle="Core programming languages, web development foundations, UI/UX design practices, and problem-solving strengths. Proficiency indicators are 100% configurable."
        />

        <button
          type="button"
          onClick={() => setEditMode((v) => !v)}
          className="mb-10 inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-500/50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-400" />
          {editMode ? 'Done Configuring' : 'Configure Proficiency'}
        </button>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-cyan-500/25'
                : 'border border-slate-200/80 bg-white/60 text-slate-600 hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skill Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSkills.map((skill, idx) => (
          <motion.div
            key={skill.id}
            layout
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(idx * 0.03, 0.25) }}
            className="glass-panel glass-card-hover rounded-2xl p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5">
                  {CATEGORY_ICONS[skill.category]}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {skill.name}
                  </h3>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {skill.category}
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-600 dark:text-cyan-300">
                {skill.proficiency !== null ? `${skill.proficiency}%` : skill.levelLabel}
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {skill.note}
            </p>

            {/* Configurable Progress Indicator */}
            <div className="mt-4">
              {skill.proficiency !== null ? (
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 transition-all duration-500"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              ) : (
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/5">
                  <div className="h-full w-1/3 rounded-full bg-slate-300/60 dark:bg-white/10" />
                </div>
              )}

              {editMode && (
                <div className="mt-3 flex items-center gap-2">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={skill.proficiency ?? 0}
                    onChange={(e) => updateSkillProficiency(skill.id, Number(e.target.value))}
                    aria-label={`Set proficiency for ${skill.name}`}
                    className="h-1.5 w-full accent-cyan-400"
                  />
                  <button
                    type="button"
                    onClick={() => updateSkillProficiency(skill.id, null, 'Configurable')}
                    className="rounded-md border border-slate-300 px-2 py-0.5 font-mono text-[10px] text-slate-500 hover:text-rose-400 dark:border-white/15 dark:text-slate-400"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
