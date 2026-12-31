import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const mqPointer = window.matchMedia('(pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mqPointer.matches || mqReduced.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor'));
        setActive(true);
      } else if (target?.closest('a, button, [role="button"]')) {
        setLabel(null);
        setActive(true);
      } else {
        setLabel(null);
        setActive(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          width: label ? 76 : active ? 32 : 12,
          height: label ? 28 : active ? 32 : 12,
          x: label ? -38 : active ? -16 : -6,
          y: label ? -14 : active ? -16 : -6,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="flex items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent)]/90 text-[10px] font-mono font-medium uppercase tracking-widest text-white shadow-sm backdrop-blur-sm"
        style={{
          backgroundColor: label ? 'var(--accent)' : active ? 'color-mix(in srgb, var(--accent) 18%, transparent)' : 'var(--accent)',
        }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
