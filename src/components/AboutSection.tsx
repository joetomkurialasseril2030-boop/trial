import React from 'react';
import { motion } from 'framer-motion';
import { Compass, GraduationCap, Lightbulb, Rocket, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from './SectionHeader';

const PILLARS = [
  {
    icon: <Lightbulb className="h-5 w-5 text-cyan-400" />,
    title: 'Problem-Solving Approach',
    text: 'Breaking ambiguous challenges into clear, testable steps—combining C and Python fundamentals with structured logical reasoning.',
  },
  {
    icon: <Sparkles className="h-5 w-5 text-violet-400" />,
    title: 'User-Centered Craft',
    text: 'Great engineering shines when paired with intuitive UI/UX design, thoughtful hierarchy, and responsive interfaces.',
  },
  {
    icon: <Compass className="h-5 w-5 text-blue-400" />,
    title: 'Technical Passions',
    text: 'Exploring software architecture, interactive web development, clean code practices, and modern developer tooling.',
  },
  {
    icon: <Rocket className="h-5 w-5 text-emerald-400" />,
    title: 'Long-Term Vision',
    text: 'Growing into a versatile software engineer who builds impactful, reliable, and human-friendly digital products.',
  },
];

export const AboutSection: React.FC = () => {
  const { data, editMode, updateProfile } = usePortfolio();
  const { profile } = data;

  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Identity & Journey"
        title="Beyond the Code."
        subtitle="An aspiring software developer driven by curiosity, structured problem-solving, and the intersection of engineering and user-centered design."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Narrative & Pillars */}
        <div className="space-y-6 lg:col-span-7">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
              I am currently pursuing my undergraduate studies at{' '}
              <span className="font-semibold text-cyan-600 dark:text-cyan-300">
                {profile.institution}
              </span>
              . My journey in technology began with a fascination for how software turns abstract
              ideas into tangible tools people use every day.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Whether I am writing structured logic in <strong className="text-slate-900 dark:text-white">C</strong>,
              building scripts in <strong className="text-slate-900 dark:text-white">Python</strong>, or
              crafting responsive interfaces with <strong className="text-slate-900 dark:text-white">HTML, CSS, JavaScript, and UI/UX principles</strong>,
              I focus on clarity, continuous improvement, and purposeful design.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className="glass-panel glass-card-hover rounded-2xl p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5">
                  {pillar.icon}
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Educational Timeline & Institution Card */}
        <div className="lg:col-span-5">
          <div className="glass-panel relative h-full rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 text-cyan-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-500">
                  Education Timeline
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Academic Foundation
                </h3>
              </div>
            </div>

            <div className="relative mt-8 space-y-8 border-l-2 border-cyan-500/30 pl-6">
              {/* Current Institution */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-300">
                  {profile.educationStatus}
                </span>
                <h4 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {profile.institution}
                </h4>

                <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Degree &amp; Department:{' '}
                    </span>
                    {editMode ? (
                      <input
                        type="text"
                        value={profile.degreeDepartment}
                        onChange={(e) => updateProfile({ degreeDepartment: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-cyan-500/40 bg-white/80 px-2.5 py-1 text-sm text-slate-900 dark:bg-slate-900/80 dark:text-white"
                      />
                    ) : (
                      <span className="font-medium text-slate-800 dark:text-slate-100">
                        {profile.degreeDepartment}
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Graduation Year:{' '}
                    </span>
                    {editMode ? (
                      <input
                        type="text"
                        value={profile.graduationYear}
                        onChange={(e) => updateProfile({ graduationYear: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-cyan-500/40 bg-white/80 px-2.5 py-1 text-sm text-slate-900 dark:bg-slate-900/80 dark:text-white"
                      />
                    ) : (
                      <span className="font-medium text-slate-800 dark:text-slate-100">
                        {profile.graduationYear}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Next Milestone Node */}
              <div className="relative">
                <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-2 border-violet-400 bg-[#080c17]" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-violet-500 dark:text-violet-300">
                  Ongoing Focus
                </span>
                <h4 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  Software Engineering, Web Systems &amp; UI/UX
                </h4>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Building hands-on projects, collaborating in technical communities, and preparing
                  for impactful software internships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
