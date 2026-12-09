import React, { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from './SectionHeader';

export const ContactSection: React.FC = () => {
  const { data } = usePortfolio();
  const { profile } = data;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoFallbackHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(`Hi Joe,\n\nFrom: ${name} (${email})\n\n${message}`)}`;

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Get In Touch"
        title="Let's Build Something Amazing."
        subtitle="Open to internships, collaborative software projects, UI/UX design conversations, and connecting with fellow builders and mentors."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Direct Channels
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Reach out directly via email or connect on GitHub and LinkedIn.
            </p>

            <div className="mt-6 space-y-3.5">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-cyan-500/50 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {profile.email}
                  </p>
                </div>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-blue-500/50 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Connect on LinkedIn
                  </p>
                </div>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-violet-500/50 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500">
                  <Github className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Explore Repositories
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Campus
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {profile.institution}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.3)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Message Ready &amp; Logged!
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Thank you, <span className="font-semibold">{name}</span>. Your message regarding{' '}
                  <span className="font-semibold">&ldquo;{subject}&rdquo;</span> has been
                  prepared. You can also dispatch it directly via your email client below.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={mailtoFallbackHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <Mail className="h-4 w-4" />
                    Open in Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 dark:border-white/15 dark:text-slate-200"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="Internship, Collaboration, or Project Inquiry"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Tell me about your idea, opportunity, or question..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-cyan-400 focus:outline-none dark:border-white/15 dark:bg-slate-900/70 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
