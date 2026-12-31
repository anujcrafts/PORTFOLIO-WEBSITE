import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  LayoutGrid,
  List,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PROFILE, type Project } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  projects: Project[];
  viewMode: 'desk' | 'index';
  theme: 'light' | 'dark';
  soundOn: boolean;
  onSelectProject: (project: Project) => void;
  onToggleView: (mode: 'desk' | 'index') => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onTidyDesk: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  projects,
  viewMode,
  theme,
  soundOn,
  onSelectProject,
  onToggleView,
  onToggleTheme,
  onToggleSound,
  onTidyDesk,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: 'view-desk',
        group: 'Workspace',
        label: 'Switch to Studio Desk view',
        hint: viewMode === 'desk' ? 'Active' : 'D',
        icon: <LayoutGrid className="h-4 w-4" />,
        action: () => {
          onToggleView('desk');
          onClose();
        },
      },
      {
        id: 'view-index',
        group: 'Workspace',
        label: 'Switch to Archive Index view',
        hint: viewMode === 'index' ? 'Active' : 'I',
        icon: <List className="h-4 w-4" />,
        action: () => {
          onToggleView('index');
          onClose();
        },
      },
      {
        id: 'tidy-desk',
        group: 'Workspace',
        label: 'Tidy Studio Desk cards',
        hint: 'Reset',
        icon: <RotateCcw className="h-4 w-4" />,
        action: () => {
          onToggleView('desk');
          onTidyDesk();
          onClose();
        },
      },
      {
        id: 'toggle-theme',
        group: 'Preferences',
        label: theme === 'light' ? 'Switch to Obsidian Dark' : 'Switch to Archival Paper',
        hint: 'T',
        icon: theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'toggle-sound',
        group: 'Preferences',
        label: soundOn ? 'Mute tactile UI audio' : 'Enable tactile UI audio',
        hint: soundOn ? 'On' : 'Off',
        icon: soundOn ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />,
        action: () => {
          onToggleSound();
          onClose();
        },
      },
      {
        id: 'open-codolio',
        group: 'Contact',
        label: 'Open Codolio profile (@apolio)',
        hint: 'Link',
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          window.open('https://codolio.com/profile/apolio', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Contact',
        label: 'Open GitHub (@anujcrafts)',
        hint: 'Link',
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          window.open('https://github.com/anujcrafts', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Contact',
        label: `Copy email (${PROFILE.email})`,
        hint: 'Enter',
        icon: <Copy className="h-4 w-4" />,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `project-${p.id}`,
      group: 'Case Studies',
      label: `${p.index} — ${p.title}`,
      hint: p.discipline,
      icon: <ArrowUpRight className="h-4 w-4" />,
      action: () => {
        onSelectProject(p);
        onClose();
      },
    }));

    return [...projectItems, ...actions];
  }, [projects, viewMode, theme, soundOn, onSelectProject, onToggleView, onToggleTheme, onToggleSound, onTidyDesk, onCopyEmail, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? '').toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelected(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        filtered[selected].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selected, onClose]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    filtered.forEach((item) => {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <div
            className="absolute inset-0 bg-black/45 backdrop-blur-[3px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, switch view, or run an action..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--line)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center font-mono text-xs text-[var(--muted)]">
                  No matches found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map(([group, groupItems]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {group}
                    </div>
                    {groupItems.map((item) => {
                      flatIndex += 1;
                      const currentIdx = flatIndex;
                      const isActive = currentIdx === selected;
                      return (
                        <button
                          key={item.id}
                          onMouseEnter={() => setSelected(currentIdx)}
                          onClick={item.action}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                            isActive
                              ? 'bg-[var(--accent)] text-white'
                              : 'text-[var(--ink)] hover:bg-[var(--bg)]'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className={isActive ? 'text-white' : 'text-[var(--muted)]'}>
                              {item.icon}
                            </span>
                            <span className="font-medium">{item.label}</span>
                          </span>
                          {item.hint && (
                            <span
                              className={`font-mono text-[10px] uppercase tracking-wider ${
                                isActive ? 'text-white/80' : 'text-[var(--muted)]'
                              }`}
                            >
                              {item.hint}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--bg)]/60 px-4 py-2 font-mono text-[10px] text-[var(--muted)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>⌘K / Ctrl+K anytime</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
