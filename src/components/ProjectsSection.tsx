import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  FolderPlus,
  Github,
  Layers,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const FILTERS: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Python',
  'C Programming',
  'Web Development',
  'UI/UX Design',
];

const ACCENT_GRADIENTS: Record<ProjectItem['accentColor'], string> = {
  cyan: 'from-cyan-500/25 via-blue-600/20 to-slate-900',
  blue: 'from-blue-600/25 via-indigo-500/20 to-slate-900',
  violet: 'from-violet-600/25 via-fuchsia-500/20 to-slate-900',
};

export const ProjectsSection: React.FC = () => {
  const { data, editMode, addProject, removeProject } = usePortfolio();
  const [filter, setFilter] = useState<'All Projects' | ProjectCategory>('All Projects');
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Web Development');
  const [shortDescription, setShortDescription] = useState('');
  const [techInput, setTechInput] = useState('HTML, CSS, JavaScript');
  const [githubUrl, setGithubUrl] = useState('https://github.com/joetomkurialasseril');
  const [liveUrl, setLiveUrl] = useState('');

  const visibleProjects =
    filter === 'All Projects'
      ? data.projects
      : data.projects.filter((p) => p.category === filter);

  const featuredProject = visibleProjects.find((p) => p.featured) ?? visibleProjects[0];
  const secondaryProjects = visibleProjects.filter((p) => p.id !== featuredProject?.id);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !shortDescription.trim()) return;
    addProject({
      name: name.trim(),
      category,
      shortDescription: shortDescription.trim(),
      technologies: techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      keyFeatures: ['Custom added project', 'Responsive & cleanly structured'],
      githubUrl: githubUrl.trim() || 'https://github.com/joetomkurialasseril',
      liveUrl: liveUrl.trim() || '#projects',
      featured: false,
      isPlaceholder: false,
      accentColor: 'cyan',
    });
    setName('');
    setShortDescription('');
    setLiveUrl('');
    setShowForm(false);
  };

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Portfolio Showcase"
          title="Things I've Built."
          subtitle="A curated showcase of software builds, programming exercises, and UI/UX concepts. Sample placeholders are clearly labeled and ready to be replaced with your live repositories."
        />

        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="mb-10 inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
        >
          <FolderPlus className="h-4 w-4" />
          {showForm ? 'Close Form' : 'Add Project'}
        </button>
      </div>

      {/* Add Project Form */}
      {showForm && (
        <form
          onSubmit={handleCreate}
          className="glass-panel mb-8 grid gap-4 rounded-2xl p-6 sm:grid-cols-2"
        >
          <input
            type="text"
            required
            placeholder="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectCategory)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          >
            <option value="Python">Python</option>
            <option value="C Programming">C Programming</option>
            <option value="Web Development">Web Development</option>
            <option value="UI/UX Design">UI/UX Design</option>
          </select>
          <input
            type="text"
            placeholder="Technologies (comma-separated)"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <input
            type="url"
            placeholder="GitHub URL"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <textarea
            required
            rows={2}
            placeholder="Short description..."
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm sm:col-span-2 dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
          />
          <div className="flex justify-end gap-3 sm:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2 text-sm font-semibold text-white"
            >
              Save Project
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              filter === item
                ? 'bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 text-white shadow-md shadow-cyan-500/25'
                : 'border border-slate-200/80 bg-white/60 text-slate-600 hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Featured Project Spotlight */}
      {featuredProject && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel glass-card-hover mb-8 overflow-hidden rounded-3xl"
        >
          <div className="grid lg:grid-cols-12">
            {/* Visual Preview */}
            <div
              className={`relative flex min-h-[240px] flex-col justify-between bg-gradient-to-br ${
                ACCENT_GRADIENTS[featuredProject.accentColor]
              } p-8 text-white lg:col-span-5`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest">
                  <Sparkles className="h-3 w-3 text-cyan-300" />
                  Featured Build
                </span>
                {featuredProject.isPlaceholder && (
                  <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
                    Editable Placeholder
                  </span>
                )}
              </div>

              <div className="my-6 rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                  <Layers className="h-4 w-4" />
                  <span>{featuredProject.category}</span>
                </div>
                <p className="mt-2 font-display text-lg font-semibold leading-snug">
                  {featuredProject.name}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {featuredProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {featuredProject.name}
                  </h3>
                  {editMode && (
                    <button
                      type="button"
                      onClick={() => removeProject(featuredProject.id)}
                      aria-label="Delete project"
                      className="text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {featuredProject.shortDescription}
                </p>

                <ul className="mt-5 space-y-2">
                  {featuredProject.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-cyan-500/50 dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </a>
                <a
                  href={featuredProject.liveUrl}
                  target={featuredProject.liveUrl.startsWith('http') ? '_blank' : undefined}
                  rel={featuredProject.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/20"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Secondary Project Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {secondaryProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="glass-panel glass-card-hover flex flex-col justify-between rounded-2xl overflow-hidden"
          >
            <div>
              <div
                className={`flex h-32 flex-col justify-between bg-gradient-to-br ${
                  ACCENT_GRADIENTS[project.accentColor]
                } p-5 text-white`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                    {project.category}
                  </span>
                  {project.isPlaceholder && (
                    <span className="rounded-full bg-amber-400/20 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                      Placeholder
                    </span>
                  )}
                </div>
                <p className="font-display text-base font-semibold leading-tight line-clamp-2">
                  {project.name}
                </p>
              </div>

              <div className="p-5">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200/80 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-1.5">
                  {project.keyFeatures.slice(0, 2).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200/70 px-5 py-3.5 dark:border-white/10">
              <div className="flex items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  <Github className="h-3.5 w-3.5" />
                  Code
                </a>
                <a
                  href={project.liveUrl}
                  target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                  rel={project.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-600 hover:underline dark:text-cyan-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Demo
                </a>
              </div>

              {editMode && (
                <button
                  type="button"
                  onClick={() => removeProject(project.id)}
                  aria-label="Remove project"
                  className="text-rose-400 hover:text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
