import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Plus, Trash2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ExperienceCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const EXP_CATEGORIES: ExperienceCategory[] = [
  'Internships',
  'Technical Events',
  'Workshops',
  'College Activities',
  'Team Projects',
  'Volunteering',
  'Leadership',
];

export const ExperienceSection: React.FC = () => {
  const { data, editMode, addExperience, removeExperience } = usePortfolio();
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [period, setPeriod] = useState('');
  const [category, setCategory] = useState<ExperienceCategory>('Workshops');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !organization.trim()) return;
    addExperience({
      title: title.trim(),
      organization: organization.trim(),
      period: period.trim() || '2026',
      category,
      description: description.trim() || 'Active participation and contribution.',
      isPlaceholder: false,
    });
    setTitle('');
    setOrganization('');
    setPeriod('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Experience & Activities"
          title="Involvement & Collaboration."
          subtitle="Internships, technical events, workshops, college activities, team projects, volunteering, and leadership experiences."
        />

        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="mb-10 inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-500/20 dark:text-blue-300"
        >
          <Plus className="h-4 w-4" />
          {showForm ? 'Close Form' : 'Add Experience'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="glass-panel mb-8 grid gap-4 rounded-2xl p-6 sm:grid-cols-2"
        >
          <input
            type="text"
            required
            placeholder="Role / Activity Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <input
            type="text"
            required
            placeholder="Organization / Event"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ExperienceCategory)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          >
            {EXP_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Time Period (e.g. Jan 2026 - Present)"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <textarea
            rows={2}
            placeholder="Description of contributions..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm sm:col-span-2 dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <div className="flex justify-end sm:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2 text-sm font-semibold text-white"
            >
              Save Entry
            </button>
          </div>
        </form>
      )}

      <div className="relative space-y-6 border-l-2 border-blue-500/30 pl-6 sm:pl-8">
        {data.experiences.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="glass-panel glass-card-hover relative rounded-2xl p-6"
          >
            <span className="absolute -left-[35px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)] sm:-left-[43px]">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </span>

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-600 dark:text-blue-300">
                      {exp.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-sm font-medium text-cyan-600 dark:text-cyan-300">
                    {exp.organization}
                  </p>
                </div>
              </div>

              {editMode && (
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  aria-label="Remove experience"
                  className="text-rose-400 hover:text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {exp.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
