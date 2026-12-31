import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Command,
  Copy,
  Globe,
  LayoutGrid,
  List,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from './data/portfolio';
import { StudioDesk } from './components/StudioDesk';
import { ArchiveIndex } from './components/ArchiveIndex';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CommandPalette } from './components/CommandPalette';
import { CustomCursor } from './components/CustomCursor';
import { SunsetBackdrop, SunsetProgressBar } from './components/SunsetBackdrop';
import { StackMarquee } from './components/StackMarquee';
import { HorizonIndicator } from './components/HorizonIndicator';
import { sound } from './utils/sound';

function useLocalClock(timezone: string) {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());

  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(id);
  }, [timezone]);

  return time;
}

const HIGHLIGHTS = [
  { value: '99.4%', label: 'AMBA-PPV Accuracy', sub: 'Adaptive cross-modal fusion' },
  { value: '0.28%', label: 'Equal Error Rate', sub: 'Multimodal anti-spoof defense' },
  { value: '86%', label: 'Melanoma Recall', sub: '9-class ISIC CNN + Grad-CAM' },
  { value: '34.6 ms', label: 'Pipeline Latency', sub: 'End-to-end verification speed' },
];

export function App() {
  const [viewMode, setViewMode] = useState<'desk' | 'index'>('desk');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [soundOn, setSoundOn] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const localTime = useLocalClock(PROFILE.timezone);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
    sound.click();
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      sound.setEnabled(next);
      showToast(next ? 'Tactile audio enabled' : 'Tactile audio muted');
      return next;
    });
  }, [showToast]);

  const copyEmail = useCallback(() => {
    void navigator.clipboard?.writeText(PROFILE.email);
    sound.chime();
    showToast(`Copied ${PROFILE.email}`);
  }, [showToast]);

  const navigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      sound.click();
      setSelectedProject(PROJECTS[nextIdx]);
    },
    [selectedProject]
  );

  // Global keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isTyping =
        tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement)?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.click();
        setPaletteOpen((open) => !open);
        return;
      }

      if (isTyping || paletteOpen || selectedProject) return;

      if (e.key.toLowerCase() === 'd') {
        setViewMode('desk');
        sound.click();
      } else if (e.key.toLowerCase() === 'i') {
        setViewMode('index');
        sound.click();
      } else if (e.key.toLowerCase() === 't') {
        toggleTheme();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paletteOpen, selectedProject, toggleTheme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        {/* Scroll-driven atmospheric sunset backdrop */}
        <SunsetBackdrop theme={theme} />

        <CustomCursor />

        <div className="relative z-10">
          {/* Top Glass Editorial Navigation Bar */}
          <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/72 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
              <div className="flex items-center gap-3">
                <a
                  href="#top"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#1b1820] to-[#ff4d1a] font-mono text-xs font-semibold tracking-wider text-white shadow-sm transition-transform hover:rotate-3 hover:scale-105"
                >
                  {PROFILE.monogram}
                </a>
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold leading-tight">{PROFILE.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {PROFILE.location} · {localTime}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink)] backdrop-blur-md md:flex">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {PROFILE.availability}
                </div>

                <button
                  onClick={() => {
                    sound.click();
                    setPaletteOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)]/75 px-3 py-1.5 font-mono text-[11px] text-[var(--ink)] backdrop-blur-md transition-all hover:border-[var(--accent)] hover:shadow-sm"
                  aria-label="Open command palette"
                >
                  <Command className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Menu</span>
                  <kbd className="rounded bg-[var(--bg)]/80 px-1.5 py-0.5 text-[9px] text-[var(--muted)]">
                    ⌘K
                  </kbd>
                </button>

                <button
                  onClick={toggleSound}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)]/75 text-[var(--ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label={soundOn ? 'Mute tactile audio' : 'Enable tactile audio'}
                  title={soundOn ? 'Audio On' : 'Audio Muted'}
                >
                  {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                </button>

                <button
                  onClick={toggleTheme}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)]/75 text-[var(--ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label="Toggle color theme"
                  title="Toggle Theme (T)"
                >
                  {theme === 'light' ? (
                    <Moon className="h-3.5 w-3.5" />
                  ) : (
                    <Sun className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
            {/* Hairline sunset progress bar */}
            <SunsetProgressBar />
          </header>

          <main id="top" className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
            {/* Editorial Hero */}
            <section className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] backdrop-blur-md"
                >
                  <Sparkles className="h-3 w-3" />
                  {PROFILE.role}
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 font-serif text-[clamp(3.1rem,7.4vw,6.4rem)] leading-[0.94] tracking-tight text-[var(--ink)]"
                >
                  {PROFILE.headlineLead}{' '}
                  <em className="sunset-text italic pr-2">{PROFILE.headlineAccent}</em>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16 }}
                  className="mt-6 flex flex-wrap items-center gap-3"
                >
                  <button
                    onClick={() => {
                      sound.slide();
                      setSelectedProject(PROJECTS[0]);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--bg)] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white"
                  >
                    Explore AMBA-PPV
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)]"
                  >
                    Scroll Sunset
                    <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" />
                  </a>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end lg:text-right"
              >
                <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                  {PROFILE.subhead}
                </p>

                {/* Signature View Switcher */}
                <div
                  role="tablist"
                  aria-label="Portfolio view mode"
                  className="inline-flex rounded-full border border-[var(--line)] bg-[var(--card)]/75 p-1 shadow-sm backdrop-blur-md"
                >
                  <button
                    role="tab"
                    aria-selected={viewMode === 'desk'}
                    onClick={() => {
                      setViewMode('desk');
                      sound.click();
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-all ${
                      viewMode === 'desk'
                        ? 'bg-[var(--ink)] text-[var(--bg)] shadow-sm'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Desk
                  </button>
                  <button
                    role="tab"
                    aria-selected={viewMode === 'index'}
                    onClick={() => {
                      setViewMode('index');
                      sound.click();
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-all ${
                      viewMode === 'index'
                        ? 'bg-[var(--ink)] text-[var(--bg)] shadow-sm'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    Index
                  </button>
                </div>
              </motion.div>
            </section>

            {/* Empirical Highlights Strip */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              aria-label="Key project benchmarks"
              className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
            >
              {HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--card)]/72 p-4 shadow-sm backdrop-blur-md transition-colors hover:border-[var(--accent)]/60 sm:p-5"
                >
                  <div className="sunset-text font-serif text-3xl leading-none sm:text-4xl">
                    {item.value}
                  </div>
                  <div className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink)]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--muted)]">{item.sub}</div>
                </motion.div>
              ))}
            </motion.section>

            {/* Interactive Workspace Area */}
            <section id="work" className="mt-12 scroll-mt-24 sm:mt-14" aria-label="Selected Works">
              <AnimatePresence mode="wait">
                {viewMode === 'desk' ? (
                  <motion.div
                    key="desk-view"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                  >
                    <StudioDesk
                      projects={PROJECTS}
                      resetSignal={resetSignal}
                      onTidy={() => setResetSignal((n) => n + 1)}
                      onSelectProject={setSelectedProject}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="index-view"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                  >
                    <ArchiveIndex projects={PROJECTS} onSelectProject={setSelectedProject} />
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </main>

          {/* Infinite Kinetic Tech Stack Marquee */}
          <StackMarquee />

          {/* Editorial Bio & Timeline Strip */}
          <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  About · Craft
                </div>
                <h2 className="mt-3 font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
                  Built with AI rigor &{' '}
                  <em className="sunset-text italic">editorial restraint.</em>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                  I care as much about false-negative rates, anti-spoofing defenses, and latency
                  budgets as I do about clear visual storytelling and smooth interfaces.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink)]">
                  <span className="rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-3 py-1 backdrop-blur-sm">
                    PyTorch & Keras 3
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-3 py-1 backdrop-blur-sm">
                    Computer Vision
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-3 py-1 backdrop-blur-sm">
                    FastAPI
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-3 py-1 backdrop-blur-sm">
                    Cryptography
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-3 py-1 backdrop-blur-sm">
                    React & Docker
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Journey & Highlights
                </div>
                <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)]/70 backdrop-blur-md">
                  {PROFILE.experience.map((item, idx) => (
                    <motion.div
                      key={item.period}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.07 }}
                      className="flex flex-col justify-between gap-1 border-b border-[var(--line)] px-6 py-5 transition-colors last:border-b-0 hover:bg-[var(--surface)]/70 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="font-medium text-[var(--ink)]">{item.role}</div>
                        <div className="text-sm text-[var(--muted)]">{item.company}</div>
                      </div>
                      <div className="font-mono text-xs text-[var(--accent)]">{item.period}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
            {/* Profiles & Coding Arena Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-16"
            >
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                    Profiles · Arena
                  </div>
                  <h3 className="mt-1 font-serif text-3xl text-[var(--ink)] sm:text-4xl">
                    Where I code, ship &amp; connect.
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Press ⌘K to jump directly
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {PROFILE.profiles.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.07 }}
                    whileHover={{ y: -4 }}
                    data-cursor="OPEN"
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)]/75 p-6 shadow-sm backdrop-blur-md transition-all hover:border-[var(--accent)]/60 hover:shadow-xl"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-15 blur-2xl transition-opacity group-hover:opacity-35"
                      style={{ backgroundColor: item.accent }}
                    />
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)]/80"
                          style={{ color: item.accent }}
                        >
                          {item.id === 'codolio' ? (
                            <Terminal className="h-4.5 w-4.5" />
                          ) : item.id === 'github' ? (
                            <Code2 className="h-4.5 w-4.5" />
                          ) : (
                            <Globe className="h-4.5 w-4.5" />
                          )}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                      </div>
                      <div className="mt-4 font-serif text-3xl leading-none text-[var(--ink)]">
                        {item.platform}
                      </div>
                      <div
                        className="mt-1 font-mono text-xs font-medium"
                        style={{ color: item.accent }}
                      >
                        {item.handle}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                      {item.cta}
                      <ArrowUpRight className="h-3 w-3" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Twilight Contact Footer */}
          <footer className="border-t border-[var(--line)] bg-[var(--card)]/45 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                    Let&apos;s build something memorable
                  </p>
                  <button
                    onClick={copyEmail}
                    data-cursor="COPY"
                    className="group mt-3 flex flex-wrap items-center gap-3 text-left font-serif text-3xl leading-none text-[var(--ink)] transition-colors hover:text-[var(--accent)] sm:text-5xl lg:text-6xl"
                  >
                    <span>{PROFILE.email}</span>
                    <Copy className="h-6 w-6 shrink-0 text-[var(--muted)] transition-transform group-hover:scale-110 group-hover:text-[var(--accent)] sm:h-7 sm:w-7" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  {PROFILE.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--card)]/75 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </motion.div>

              <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 font-mono text-[11px] text-[var(--muted)]">
                <span>
                  © {new Date().getFullYear()} {PROFILE.name}. Crafted under a scrolling sunset.
                </span>
                <span>Shortcuts: ⌘K menu · D desk · I index · T theme</span>
              </div>
            </div>
          </footer>
        </div>

        {/* Floating Sunset Scroll Phase Indicator */}
        <HorizonIndicator />

        {/* Case Study Slide-Over Drawer */}
        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={navigateProject}
        />

        {/* Global Command Palette */}
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          projects={PROJECTS}
          viewMode={viewMode}
          theme={theme}
          soundOn={soundOn}
          onSelectProject={setSelectedProject}
          onToggleView={setViewMode}
          onToggleTheme={toggleTheme}
          onToggleSound={toggleSound}
          onTidyDesk={() => setResetSignal((n) => n + 1)}
          onCopyEmail={copyEmail}
        />

        {/* Subtle Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--ink)] px-4 py-2 font-mono text-xs text-[var(--bg)] shadow-lg"
            >
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
