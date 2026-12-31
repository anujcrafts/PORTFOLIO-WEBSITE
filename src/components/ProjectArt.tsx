import type { Project } from '../data/portfolio';

interface ProjectArtProps {
  art: Project['art'];
  accent: string;
  surface: string;
  compact?: boolean;
}

export function ProjectArt({ art, accent, surface, compact = false }: ProjectArtProps) {
  const heightClass = compact ? 'h-32' : 'h-48 sm:h-56';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[2px] ${heightClass}`}
      style={{ backgroundColor: surface }}
    >
      {/* Subtle architectural grid overlay */}
      <svg
        className="h-full w-full"
        viewBox="0 0 400 240"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${art}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
          <radialGradient id={`glow-${art}`} cx="72%" cy="28%" r="65%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
            <stop offset="100%" stopColor={surface} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="240" fill={`url(#grid-${art})`} />
        <rect width="400" height="240" fill={`url(#glow-${art})`} />

        {art === 'blocks' && (
          <g>
            <rect x="44" y="42" width="142" height="96" rx="4" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.28)" />
            <rect x="58" y="58" width="52" height="6" rx="3" fill={accent} />
            <rect x="58" y="74" width="112" height="4" rx="2" fill="rgba(255,255,255,0.28)" />
            <rect x="58" y="86" width="84" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
            <rect x="158" y="88" width="176" height="106" rx="4" fill="rgba(18,16,15,0.85)" stroke={accent} strokeWidth="1.5" />
            <circle cx="174" cy="106" r="4" fill={accent} />
            <circle cx="188" cy="106" r="4" fill="rgba(255,255,255,0.35)" />
            <circle cx="202" cy="106" r="4" fill="rgba(255,255,255,0.2)" />
            <rect x="174" y="124" width="128" height="48" rx="2" fill="rgba(255,255,255,0.06)" />
            <path d="M188 156 L214 136 L242 148 L286 128" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M115 138 L158 144" stroke="rgba(255,255,255,0.45)" strokeDasharray="4 4" />
          </g>
        )}

        {art === 'signal' && (
          <g>
            {[0, 1, 2, 3, 4].map((row) => {
              const y = 48 + row * 34;
              const start = 40 + ((row * 37) % 90);
              const w = 110 + ((row * 53) % 140);
              const isHot = row === 2;
              return (
                <g key={row}>
                  <line x1="28" y1={y + 8} x2="372" y2={y + 8} stroke="rgba(255,255,255,0.08)" />
                  <rect
                    x={start}
                    y={y}
                    width={w}
                    height="16"
                    rx="3"
                    fill={isHot ? accent : 'rgba(255,255,255,0.16)'}
                    fillOpacity={isHot ? 0.92 : 1}
                  />
                  <circle cx={start + w + 10} cy={y + 8} r="3" fill={isHot ? '#fff' : accent} />
                </g>
              );
            })}
            <line x1="216" y1="24" x2="216" y2="216" stroke={accent} strokeWidth="1.5" strokeDasharray="5 5" />
          </g>
        )}

        {art === 'grid' && (
          <g>
            <rect x="46" y="34" width="136" height="172" fill="#F4F1EA" fillOpacity="0.94" />
            <rect x="62" y="52" width="104" height="22" fill={accent} />
            <rect x="62" y="88" width="94" height="6" fill="#171614" fillOpacity="0.8" />
            <rect x="62" y="102" width="76" height="6" fill="#171614" fillOpacity="0.45" />
            <rect x="62" y="128" width="104" height="58" fill="#171614" fillOpacity="0.1" />
            <circle cx="114" cy="157" r="18" fill={accent} fillOpacity="0.85" />
            <rect x="208" y="34" width="144" height="76" stroke="rgba(244,241,234,0.35)" />
            <text x="224" y="84" fill="#F4F1EA" fontFamily="serif" fontStyle="italic" fontSize="42">
              Aa
            </text>
            <rect x="208" y="128" width="66" height="78" fill="rgba(255,255,255,0.08)" />
            <rect x="286" y="128" width="66" height="78" fill={accent} fillOpacity="0.72" />
          </g>
        )}

        {art === 'waves' && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M -10 ${120 + (i - 2.5) * 14} C 95 ${40 + i * 24}, 205 ${210 - i * 18}, 410 ${105 + (i - 2) * 16}`}
                stroke={i === 3 ? '#fff' : accent}
                strokeOpacity={i === 3 ? 0.9 : 0.25 + i * 0.12}
                strokeWidth={i === 3 ? 2.2 : 1.5}
                fill="none"
              />
            ))}
            <circle cx="222" cy="122" r="24" fill="none" stroke="#fff" strokeOpacity="0.35" strokeDasharray="3 4" />
            <circle cx="222" cy="122" r="6" fill={accent} />
          </g>
        )}

        {art === 'orbit' && (
          <g>
            <circle cx="200" cy="120" r="88" stroke="rgba(255,255,255,0.16)" strokeDasharray="4 6" />
            <circle cx="200" cy="120" r="56" stroke="rgba(255,255,255,0.28)" />
            <circle cx="200" cy="120" r="24" fill={accent} fillOpacity="0.88" />
            <circle cx="200" cy="120" r="8" fill="#fff" />
            <circle cx="130" cy="68" r="9" fill="#fff" fillOpacity="0.9" />
            <circle cx="276" cy="96" r="12" fill={accent} />
            <circle cx="244" cy="186" r="7" fill="rgba(255,255,255,0.7)" />
            <circle cx="116" cy="146" r="6" fill={accent} fillOpacity="0.7" />
            <line x1="200" y1="120" x2="276" y2="96" stroke="rgba(255,255,255,0.4)" />
            <line x1="200" y1="120" x2="130" y2="68" stroke="rgba(255,255,255,0.25)" />
          </g>
        )}

        {art === 'prism' && (
          <g>
            <polygon points="200,36 296,196 104,196" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
            <polygon points="200,72 256,174 144,174" fill={accent} fillOpacity="0.32" stroke={accent} />
            <line x1="20" y1="138" x2="148" y2="120" stroke="#fff" strokeWidth="2" />
            <line x1="252" y1="120" x2="390" y2="96" stroke={accent} strokeWidth="2.5" />
            <line x1="252" y1="120" x2="390" y2="132" stroke="#fff" strokeOpacity="0.65" strokeWidth="1.5" />
            <line x1="252" y1="120" x2="390" y2="164" stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" />
          </g>
        )}
      </svg>

      {/* Subtle corner index badge */}
      <div className="pointer-events-none absolute right-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-0.5 font-mono text-[10px] tracking-wider text-white/90 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
        <span>LIVE ART</span>
      </div>
    </div>
  );
}
