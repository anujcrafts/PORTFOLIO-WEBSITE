import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface SunsetBackdropProps {
  theme: 'light' | 'dark';
}

const STARS = [
  { x: '8%', y: '12%', s: 2, d: 0 },
  { x: '19%', y: '24%', s: 1.5, d: 0.6 },
  { x: '31%', y: '9%', s: 2.2, d: 1.1 },
  { x: '44%', y: '19%', s: 1.5, d: 0.3 },
  { x: '58%', y: '11%', s: 2, d: 1.4 },
  { x: '67%', y: '26%', s: 1.6, d: 0.8 },
  { x: '79%', y: '14%', s: 2.4, d: 0.2 },
  { x: '89%', y: '22%', s: 1.5, d: 1.2 },
  { x: '14%', y: '38%', s: 1.4, d: 0.9 },
  { x: '52%', y: '34%', s: 1.8, d: 0.5 },
  { x: '74%', y: '39%', s: 1.4, d: 1.6 },
  { x: '93%', y: '35%', s: 2, d: 0.4 },
];

export function SunsetBackdrop({ theme }: SunsetBackdropProps) {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
  });

  // Sun descends smoothly toward the horizon as you scroll
  const sunY = useTransform(smooth, [0, 0.5, 1], ['8vh', '46vh', '76vh']);
  const sunScale = useTransform(smooth, [0, 0.5, 1], [0.9, 1.18, 1.38]);
  const sunOpacity = useTransform(
    smooth,
    [0, 0.2, 0.65, 1],
    theme === 'dark' ? [0.42, 0.62, 0.72, 0.5] : [0.35, 0.58, 0.68, 0.52]
  );

  // Atmospheric color layers cross-fade smoothly through golden hour -> rose -> twilight
  const goldenOpacity = useTransform(smooth, [0, 0.32, 0.62, 0.9], [0.12, 0.55, 0.3, 0.08]);
  const coralOpacity = useTransform(smooth, [0.18, 0.52, 0.78, 1], [0, 0.48, 0.52, 0.25]);
  const duskOpacity = useTransform(smooth, [0.45, 0.78, 1], [0, 0.34, theme === 'dark' ? 0.65 : 0.32]);

  // Subtle parallax mountains/horizon ridges rising gently on scroll
  const ridgeBackY = useTransform(smooth, [0, 1], ['14%', '0%']);
  const ridgeFrontY = useTransform(smooth, [0, 1], ['22%', '0%']);

  // Stars fade in during dusk
  const starsOpacity = useTransform(
    smooth,
    [0.4, 0.72, 1],
    theme === 'dark' ? [0, 0.55, 0.95] : [0, 0.12, 0.28]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: Warm Golden Hour Wash */}
      <motion.div
        style={{ opacity: goldenOpacity }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(ellipse 90% 60% at 50% 35%, rgba(255, 166, 77, 0.28), rgba(255, 102, 46, 0.08) 55%, transparent 80%)'
                : 'radial-gradient(ellipse 95% 65% at 50% 30%, rgba(255, 198, 112, 0.45), rgba(255, 145, 77, 0.16) 55%, transparent 82%)',
          }}
        />
      </motion.div>

      {/* Layer 2: Coral / Rose Sunset Horizon */}
      <motion.div
        style={{ opacity: coralOpacity }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              theme === 'dark'
                ? 'linear-gradient(180deg, transparent 10%, rgba(255, 92, 51, 0.18) 55%, rgba(196, 61, 106, 0.26) 85%, rgba(56, 29, 84, 0.35) 100%)'
                : 'linear-gradient(180deg, transparent 15%, rgba(255, 152, 102, 0.22) 55%, rgba(244, 114, 128, 0.24) 85%, rgba(167, 112, 189, 0.2) 100%)',
          }}
        />
      </motion.div>

      {/* Layer 3: Twilight / Dusk Indigo Veil */}
      <motion.div
        style={{ opacity: duskOpacity }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              theme === 'dark'
                ? 'linear-gradient(180deg, rgba(16, 18, 46, 0.72) 0%, rgba(36, 23, 66, 0.42) 55%, rgba(255, 94, 58, 0.18) 100%)'
                : 'linear-gradient(180deg, rgba(99, 75, 148, 0.18) 0%, rgba(186, 106, 138, 0.16) 60%, rgba(255, 138, 76, 0.18) 100%)',
          }}
        />
      </motion.div>

      {/* Descending Sunset Orb */}
      <motion.div
        style={{ y: sunY, scale: sunScale, opacity: sunOpacity }}
        className="absolute left-1/2 top-0 -translate-x-1/2 will-change-transform"
      >
        {/* Outer atmospheric halo */}
        <div
          className="h-[340px] w-[340px] rounded-full blur-3xl sm:h-[460px] sm:w-[460px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 179, 87, 0.65) 0%, rgba(255, 94, 58, 0.32) 45%, rgba(232, 74, 116, 0.1) 70%, transparent 100%)',
          }}
        />
        {/* Crisp inner solar disc */}
        <div
          className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-48 sm:w-48"
          style={{
            background:
              'linear-gradient(180deg, #FFF2C2 0%, #FFAE52 45%, #FF5C2B 100%)',
            opacity: theme === 'dark' ? 0.55 : 0.42,
            filter: 'blur(1px)',
          }}
        />
      </motion.div>

      {/* Subtle twinkling dusk stars */}
      <motion.div style={{ opacity: starsOpacity }} className="absolute inset-0">
        {STARS.map((star, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.3, 1, 0.35], scale: [1, 1.35, 1] }}
            transition={{
              duration: 3.2 + (idx % 3),
              repeat: Infinity,
              delay: star.d,
              ease: 'easeInOut',
            }}
            style={{
              left: star.x,
              top: star.y,
              width: `${star.s}px`,
              height: `${star.s}px`,
              backgroundColor: theme === 'dark' ? '#FFF4DB' : '#5B437A',
            }}
            className="absolute rounded-full"
          />
        ))}
      </motion.div>

      {/* Distant Layered Horizon Silhouettes */}
      <motion.svg
        style={{ y: ridgeBackY }}
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-44 w-full will-change-transform sm:h-56"
      >
        <path
          d="M0,165 C180,108 320,185 520,132 C740,74 910,162 1120,118 C1260,88 1365,126 1440,104 L1440,240 L0,240 Z"
          fill={theme === 'dark' ? 'rgba(34, 21, 52, 0.46)' : 'rgba(182, 118, 128, 0.14)'}
        />
      </motion.svg>

      <motion.svg
        style={{ y: ridgeFrontY }}
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-32 w-full will-change-transform sm:h-40"
      >
        <path
          d="M0,132 C220,170 410,92 640,128 C880,164 1090,82 1440,138 L1440,200 L0,200 Z"
          fill={theme === 'dark' ? 'rgba(18, 14, 26, 0.62)' : 'rgba(116, 72, 92, 0.11)'}
        />
      </motion.svg>
    </div>
  );
}

/** Sleek hairline sunset progress bar pinned under the sticky header */
export function SunsetProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        background:
          'linear-gradient(90deg, #FFD166 0%, #FF8C42 35%, #FF4D1A 68%, #9D4EDD 100%)',
      }}
      className="h-[2.5px] w-full"
    />
  );
}
