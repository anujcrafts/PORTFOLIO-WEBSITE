import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Move, RotateCcw, Sparkles } from 'lucide-react';
import { DESK_NOTES, type Project } from '../data/portfolio';
import { ProjectArt } from './ProjectArt';
import { sound } from '../utils/sound';

interface StudioDeskProps {
  projects: Project[];
  resetSignal: number;
  onTidy: () => void;
  onSelectProject: (project: Project) => void;
}

export function StudioDesk({ projects, resetSignal, onTidy, onSelectProject }: StudioDeskProps) {
  const deskRef = useRef<HTMLDivElement>(null);
  const [zOrder, setZOrder] = useState<string[]>(() => [
    ...projects.map((p) => p.id),
    ...DESK_NOTES.map((n) => n.id),
  ]);
  const draggedRef = useRef<Record<string, boolean>>({});
  const [hasMoved, setHasMoved] = useState(false);

  const bringToFront = (id: string) => {
    setZOrder((prev) => {
      if (prev[prev.length - 1] === id) return prev;
      return [...prev.filter((item) => item !== id), id];
    });
  };

  return (
    <div className="relative">
      {/* Desk toolbar hint */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
          <Move className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span className="hidden lg:inline">
            Drag artifacts to rearrange · Click any card to read case study
          </span>
          <span className="lg:hidden">Tap any artifact to read case study</span>
        </div>

        <button
          onClick={() => {
            setHasMoved(false);
            sound.slide();
            onTidy();
          }}
          className="hidden items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] lg:inline-flex"
        >
          <RotateCcw className="h-3 w-3" />
          {hasMoved ? 'Tidy Desk' : 'Reset Layout'}
        </button>
      </div>

      {/* Desktop interactive spatial canvas */}
      <div
        ref={deskRef}
        className="desk-grid relative hidden h-[680px] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]/55 shadow-inner lg:block"
      >
        {/* Subtle corner drafting marks */}
        <div className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] tracking-widest text-[var(--muted)]/60">
          DESK · 01 / ARCHIVE CANVAS
        </div>
        <div className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] tracking-widest text-[var(--muted)]/60">
          {projects.length} ARTIFACTS · DRAGGABLE
        </div>

        {projects.map((project, idx) => {
          const zIndex = zOrder.indexOf(project.id) + 2;
          return (
            <motion.article
              key={`${project.id}-${resetSignal}`}
              drag
              dragConstraints={deskRef}
              dragElastic={0.08}
              dragMomentum={false}
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 24,
                rotate: project.desk.rotate * 1.4,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                rotate: project.desk.rotate,
              }}
              whileHover={{ scale: 1.025, rotate: 0, zIndex: 50 }}
              whileDrag={{ scale: 1.05, rotate: 0, cursor: 'grabbing' }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 26,
                delay: idx * 0.05,
              }}
              onPointerDown={() => {
                draggedRef.current[project.id] = false;
                bringToFront(project.id);
              }}
              onDragStart={() => {
                draggedRef.current[project.id] = true;
                setHasMoved(true);
                sound.click();
              }}
              onClick={() => {
                if (draggedRef.current[project.id]) {
                  draggedRef.current[project.id] = false;
                  return;
                }
                sound.slide();
                onSelectProject(project);
              }}
              data-cursor="OPEN"
              style={{
                left: `${project.desk.x}%`,
                top: `${project.desk.y}%`,
                width: `${project.desk.w}px`,
                zIndex,
              }}
              className="group absolute cursor-grab rounded-xl border border-[var(--line)] bg-[var(--card)] p-2.5 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.22)] transition-shadow hover:shadow-[0_24px_50px_-16px_rgba(0,0,0,0.3)]"
            >
              {/* Washi tape detail at top */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-1 rounded-[2px] border border-black/5 bg-[var(--bg)]/85 shadow-sm backdrop-blur-xs"
              />

              <ProjectArt
                art={project.art}
                accent={project.accent}
                surface={project.surface}
                compact
              />

              <div className="mt-3 px-1 pb-1">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  <span>
                    {project.index} · {project.discipline}
                  </span>
                  <span>{project.year}</span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <h3 className="font-serif text-[26px] leading-none text-[var(--ink)]">
                    {project.title}
                  </h3>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--muted)]">{project.subtitle}</p>
              </div>
            </motion.article>
          );
        })}

        {/* Sticky Note Artifact */}
        {DESK_NOTES.map((note) => {
          const zIndex = zOrder.indexOf(note.id) + 2;
          return (
            <motion.div
              key={`${note.id}-${resetSignal}`}
              drag
              dragConstraints={deskRef}
              dragElastic={0.1}
              dragMomentum={false}
              initial={{ opacity: 0, scale: 0.9, rotate: note.desk.rotate }}
              animate={{ opacity: 1, scale: 1, rotate: note.desk.rotate }}
              whileHover={{ scale: 1.04, rotate: 0, zIndex: 50 }}
              whileDrag={{ scale: 1.06, rotate: 0, cursor: 'grabbing' }}
              transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.28 }}
              onPointerDown={() => bringToFront(note.id)}
              onDragStart={() => {
                setHasMoved(true);
                sound.click();
              }}
              style={{
                left: `${note.desk.x}%`,
                top: `${note.desk.y}%`,
                zIndex,
                backgroundColor: 'var(--note-bg)',
                color: 'var(--note-ink)',
              }}
              className="absolute w-52 cursor-grab rounded-sm border border-black/10 p-4 shadow-[0_14px_26px_-12px_rgba(0,0,0,0.22)]"
            >
              <div
                aria-hidden="true"
                className="mx-auto -mt-6 mb-2 h-4 w-12 rotate-2 rounded-[2px] border border-black/5 bg-white/60 shadow-sm"
              />
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] opacity-80">
                <Sparkles className="h-3 w-3" />
                {note.title}
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-snug">
                {note.lines.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      {/* Tablet & Mobile clean editorial grid fallback */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
        {projects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.04 }}
            onClick={() => {
              sound.slide();
              onSelectProject(project);
            }}
            className="group cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] p-2.5 shadow-sm transition-transform active:scale-[0.99]"
          >
            <ProjectArt
              art={project.art}
              accent={project.accent}
              surface={project.surface}
              compact
            />
            <div className="mt-3 px-1 pb-1">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                <span>
                  {project.index} · {project.discipline}
                </span>
                <span>{project.year}</span>
              </div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <h3 className="font-serif text-[26px] leading-none text-[var(--ink)]">
                  {project.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]" />
              </div>
              <p className="mt-1.5 text-xs text-[var(--muted)]">{project.subtitle}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
