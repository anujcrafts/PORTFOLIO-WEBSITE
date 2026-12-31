import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Discipline, Project } from '../data/portfolio';
import { ProjectArt } from './ProjectArt';
import { sound } from '../utils/sound';

const DISCIPLINES: Discipline[] = ['All', 'Computer Vision', 'Deep Learning', 'AI / Systems', 'Experiments'];

interface ArchiveIndexProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export function ArchiveIndex({ projects, onSelectProject }: ArchiveIndexProps) {
  const [filter, setFilter] = useState<Discipline>('All');
  const [hovered, setHovered] = useState<Project | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 320, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28 });

  const filtered = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.discipline === filter);
  }, [projects, filter]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(e.clientX + 24);
    mouseY.set(e.clientY - 72);
  };

  return (
    <div onMouseMove={handleMouseMove} className="relative">
      {/* Discipline filters */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {DISCIPLINES.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                onClick={() => {
                  setFilter(item);
                  sound.click();
                }}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                    : 'border-[var(--line)] bg-[var(--surface)]/60 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
        <div className="font-mono text-[11px] text-[var(--muted)]">
          Showing {filtered.length} of {projects.length} works
        </div>
      </div>

      {/* Swiss editorial table */}
      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)]">
        <div className="hidden grid-cols-12 border-b border-[var(--line)] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] sm:grid">
          <div className="col-span-1">No.</div>
          <div className="col-span-4">Project</div>
          <div className="col-span-3">Discipline</div>
          <div className="col-span-3">Outcome</div>
          <div className="col-span-1 text-right">Year</div>
        </div>

        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.button
              key={project.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onMouseEnter={() => setHovered(project)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                sound.slide();
                onSelectProject(project);
              }}
              data-cursor="READ"
              className="group grid w-full grid-cols-1 items-center gap-2 border-b border-[var(--line)] px-5 py-5 text-left transition-colors last:border-b-0 hover:bg-[var(--surface)]/80 sm:grid-cols-12 sm:px-6"
            >
              <div className="font-mono text-xs text-[var(--accent)] sm:col-span-1">
                {project.index}
              </div>
              <div className="sm:col-span-4">
                <div className="flex items-center gap-2">
                  <span className="font-serif text-3xl leading-none text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1">
                    {project.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted)] opacity-0 transition-all group-hover:text-[var(--accent)] group-hover:opacity-100" />
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">{project.subtitle}</p>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] sm:col-span-3">
                {project.discipline}
              </div>
              <div className="text-xs text-[var(--ink)]/85 sm:col-span-3">
                <span className="font-semibold">{project.metrics[0]?.value}</span>{' '}
                <span className="text-[var(--muted)]">{project.metrics[0]?.label}</span>
              </div>
              <div className="font-mono text-xs text-[var(--muted)] sm:col-span-1 sm:text-right">
                {project.year}
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Cursor-following floating artwork preview on desktop */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key={hovered.id}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.16 }}
            style={{ x: springX, y: springY }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden w-64 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] p-1.5 shadow-2xl lg:block"
          >
            <ProjectArt
              art={hovered.art}
              accent={hovered.accent}
              surface={hovered.surface}
              compact
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
