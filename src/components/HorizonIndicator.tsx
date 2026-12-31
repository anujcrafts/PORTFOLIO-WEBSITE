import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowUp, Sun, Sunset, Moon } from 'lucide-react';

export function HorizonIndicator() {
  const { scrollYProgress } = useScroll();
  const [pct, setPct] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => setPct(Math.round(v * 100)));
  }, [scrollYProgress]);

  const phase =
    pct < 28
      ? { label: 'Daylight', icon: <Sun className="h-3.5 w-3.5 text-amber-500" /> }
      : pct < 62
        ? { label: 'Golden Hour', icon: <Sun className="h-3.5 w-3.5 text-orange-500" /> }
        : pct < 88
          ? { label: 'Sunset', icon: <Sunset className="h-3.5 w-3.5 text-rose-500" /> }
          : { label: 'Twilight', icon: <Moon className="h-3.5 w-3.5 text-violet-400" /> };

  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Scroll back to top"
      aria-label={`Current sunset scroll phase: ${phase.label} (${pct}%). Click to return to top.`}
      className="fixed bottom-5 right-5 z-30 hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)]/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink)] shadow-lg backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] sm:flex"
    >
      {phase.icon}
      <span>{phase.label}</span>
      <span className="text-[var(--muted)]">{pct}%</span>
      {pct > 20 && <ArrowUp className="ml-0.5 h-3 w-3 text-[var(--accent)]" />}
    </motion.button>
  );
}
