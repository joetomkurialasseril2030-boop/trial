import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, FileBadge, Plus, Trash2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { AchievementCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: Array<'All' | AchievementCategory> = [
  'All',
  'Academic Achievements',
  'Technical Achievements',
  'Hackathons',
  'Competitions',
  'Certifications',
  'Workshops',
  'Events and Participation',
];

export const AchievementsSection: React.FC = () => {
  const { data, editMode, addAchievement, removeAchievement } = usePortfolio();
  const [selectedCat, setSelectedCat] = useState<'All' | AchievementCategory>('All');
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState<AchievementCategory>('Certifications');
  const [description, setDescription] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  const visible =
    selectedCat === 'All'
      ? data.achievements
      : data.achievements.filter((a) => a.category === selectedCat);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !organization.trim()) return;
    addAchievement({
      title: title.trim(),
      organization: organization.trim(),
      date: date.trim() || '2026',
      category,
      description: description.trim() || 'Verified milestone.',
      proofLabel: 'Certificate / Proof Link',
      linkUrl: linkUrl.trim() || '#achievements',
      isPlaceholder: false,
    });
    setTitle('');
    setOrganization('');
    setDate('');
    setDescription('');
    setLinkUrl('');
    setShowForm(false);
  };

  return (
    <section id="achievements" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Recognition Timeline"
          title="Milestones & Recognition."
          subtitle="A living timeline for academic honors, hackathons, certifications, workshops, and technical participation. Add new accomplishments anytime."
        />

        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="mb-10 inline-flex items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-300"
        >
          <Plus className="h-4 w-4" />
          {showForm ? 'Close Form' : 'Add Milestone'}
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
            placeholder="Achievement Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <input
            type="text"
            required
            placeholder="Issuing Organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as AchievementCategory)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          >
            {CATEGORIES.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Date (e.g. Dec 2026)"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <input
            type="url"
            placeholder="Certificate / Proof URL (optional)"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm sm:col-span-2 dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <textarea
            rows={2}
            placeholder="Short description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm sm:col-span-2 dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <div className="flex justify-end sm:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 text-sm font-semibold text-white"
            >
              Save Milestone
            </button>
          </div>
        </form>
      )}

      {/* Category Filter Pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition ${
              selectedCat === cat
                ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/20'
                : 'border border-slate-200/80 bg-white/60 text-slate-600 hover:border-violet-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Glowing Milestone Timeline */}
      <div className="relative space-y-6 border-l-2 border-cyan-500/30 pl-6 sm:pl-8">
        {visible.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="glass-panel glass-card-hover relative rounded-2xl p-6"
          >
            <span className="absolute -left-[35px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_14px_rgba(6,182,212,0.85)] sm:-left-[43px]">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </span>

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-600 dark:text-cyan-300">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.date}
                  </span>
                  {item.isPlaceholder && (
                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-600 dark:text-amber-300">
                      Editable Placeholder
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-300">
                  {item.organization}
                </p>
              </div>

              {editMode && (
                <button
                  type="button"
                  onClick={() => removeAchievement(item.id)}
                  aria-label="Remove achievement"
                  className="text-rose-400 hover:text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {item.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3.5 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <FileBadge className="h-4 w-4 text-violet-400" />
                <span>{item.proofLabel}</span>
              </div>

              <a
                href={item.linkUrl}
                target={item.linkUrl.startsWith('http') ? '_blank' : undefined}
                rel={item.linkUrl.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 hover:underline dark:text-cyan-300"
              >
                <Award className="h-3.5 w-3.5" />
                View Credential
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
