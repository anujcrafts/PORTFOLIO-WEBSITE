const STACK_ITEMS = [
  'PyTorch',
  'Keras 3',
  'InsightFace',
  'ArcFace + ViT',
  'Grad-CAM XAI',
  'Paillier Cryptography',
  'SHA-256 Merkle Ledger',
  'FastAPI',
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Docker',
];

export function StackMarquee() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div
      className="marquee-mask group relative overflow-hidden border-y border-[var(--line)] bg-[var(--surface)]/45 py-4 backdrop-blur-sm"
      aria-label="Core technology stack"
    >
      <div className="marquee-track flex w-max items-center gap-8 group-hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink)]/80 transition-colors hover:text-[var(--accent)]">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#FFD166] via-[#FF5C2B] to-[#9D4EDD]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
