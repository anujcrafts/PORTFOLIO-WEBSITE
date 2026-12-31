import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, X } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { ProjectArt } from './ProjectArt';

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CaseStudyDrawer({ project, onClose, onNavigate }: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-40 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-[3px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[var(--line)] bg-[var(--bg)] shadow-2xl"
          >
            {/* Top sticky header */}
            <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg)]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)]">
                <span className="font-medium text-[var(--accent)]">CASE {project.index}</span>
                <span>/</span>
                <span>{project.discipline.toUpperCase()}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  {project.role}
                </p>
                <h2 className="mt-2 font-serif text-5xl leading-[0.98] tracking-tight text-[var(--ink)] sm:text-6xl">
                  {project.title}
                </h2>
                <p className="mt-3 text-lg text-[var(--muted)]">{project.summary}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--ink)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 overflow-hidden rounded-lg border border-[var(--line)] p-1.5 bg-[var(--surface)]">
                  <ProjectArt art={project.art} accent={project.accent} surface={project.surface} />
                </div>

                {/* Metrics strip */}
                <div className="mt-7 grid grid-cols-3 gap-3 border-y border-[var(--line)] py-5">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-serif text-3xl text-[var(--ink)] sm:text-4xl">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Narrative */}
                <div className="mt-8 space-y-8">
                  <section>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      01 · The Problem
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink)]/90">
                      {project.problem}
                    </p>
                  </section>

                  <section>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      02 · Constraints
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {project.constraints.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[15px] text-[var(--ink)]/90">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      03 · Key Decisions & Trade-offs
                    </h3>
                    <div className="mt-3 space-y-2.5">
                      {project.decisions.map((item, idx) => (
                        <div
                          key={item}
                          className="flex gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)]/70 p-3.5 text-sm leading-relaxed text-[var(--ink)]/90"
                        >
                          <span className="font-mono text-xs text-[var(--muted)]">0{idx + 1}</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-5">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      04 · Outcome
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink)]">
                      {project.result}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--bg)] transition-transform hover:-translate-y-0.5"
                        >
                          Visit Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          View Source
                        </a>
                      )}
                    </div>
                  </section>
                </div>
              </motion.div>
            </div>

            {/* Bottom prev/next navigation */}
            <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface)]/80 px-6 py-3.5 backdrop-blur-md">
              <button
                onClick={() => onNavigate('prev')}
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous
              </button>
              <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[var(--muted)] sm:inline">
                Use ← → keys · ESC to close
              </span>
              <button
                onClick={() => onNavigate('next')}
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
