import type { ReactNode } from 'react';
import type { Shape } from '../data/products';

interface Props {
  shape: Shape;
  label: string;
  ariaLabel: string;
  className?: string;
}

interface Drawing {
  body: ReactNode;
  /** Label area on the packaging */
  lx: number;
  ly: number;
  lw: number;
  lh: number;
}

const ACCENT = 'var(--accent)';

const drawings: Record<Shape, Drawing> = {
  spray: {
    body: (
      <>
        <path d="M84 96 L84 60 Q84 44 100 44 L152 44 L162 54 L152 64 L122 64 L122 96 Z" fill={ACCENT} stroke="none" />
        <path d="M118 68 Q112 86 100 94" stroke={ACCENT} strokeWidth={4} fill="none" strokeLinecap="round" />
        <rect x="88" y="96" width="38" height="14" />
        <path d="M74 120 Q74 110 88 110 L126 110 Q146 112 146 140 L146 264 Q146 278 132 278 L88 278 Q74 278 74 264 Z" />
      </>
    ),
    lx: 84,
    ly: 160,
    lw: 52,
    lh: 84,
  },
  bottle: {
    body: (
      <>
        <rect x="86" y="30" width="28" height="26" rx="3" fill={ACCENT} stroke="none" />
        <path d="M89 56 L89 72 Q62 86 62 116 L62 262 Q62 278 78 278 L122 278 Q138 278 138 262 L138 116 Q138 86 111 72 L111 56 Z" />
      </>
    ),
    lx: 72,
    ly: 150,
    lw: 56,
    lh: 88,
  },
  jug: {
    body: (
      <>
        <rect x="62" y="58" width="34" height="22" rx="3" fill={ACCENT} stroke="none" />
        <rect x="67" y="80" width="24" height="12" />
        <path d="M48 112 Q48 92 68 92 L118 92 L118 62 Q118 50 130 50 L150 50 Q162 50 162 62 L162 264 Q162 278 148 278 L62 278 Q48 278 48 264 Z" />
        <rect x="130" y="62" width="20" height="36" rx="6" />
      </>
    ),
    lx: 62,
    ly: 150,
    lw: 86,
    lh: 92,
  },
  pump: {
    body: (
      <>
        <path d="M78 52 L130 52 L130 46 L158 46 L158 54 L136 54 L136 66 L78 66 Z" fill={ACCENT} stroke="none" />
        <rect x="96" y="66" width="10" height="34" fill={ACCENT} stroke="none" />
        <rect x="86" y="100" width="30" height="20" />
        <rect x="58" y="120" width="86" height="158" rx="22" />
      </>
    ),
    lx: 70,
    ly: 160,
    lw: 62,
    lh: 82,
  },
  box: {
    body: (
      <>
        <path d="M82 102 Q108 58 134 102" stroke={ACCENT} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M40 112 L72 86 L170 86 L138 112 Z" />
        <path d="M138 112 L170 86 L170 252 L138 278 Z" />
        <rect x="40" y="112" width="98" height="166" />
      </>
    ),
    lx: 50,
    ly: 150,
    lw: 78,
    lh: 96,
  },
};

/** Minimal line-art packaging illustration used instead of photos. */
export function ProductArt({ shape, label, ariaLabel, className }: Props) {
  const { body, lx, ly, lw, lh } = drawings[shape];
  const fontSize = Math.min(11, (lw * 1.3) / label.length);
  const cx = lx + lw / 2;

  return (
    <svg
      className={className}
      viewBox="0 0 200 300"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
      role="img"
      aria-label={ariaLabel}
    >
      <g>{body}</g>
      <rect x={lx} y={ly} width={lw} height={lh} strokeOpacity={0.6} />
      <path
        d={`M${cx} ${ly + 14} C${cx + 1} ${ly + 21} ${cx + 3} ${ly + 23} ${cx + 9} ${ly + 24} C${cx + 3} ${ly + 25} ${cx + 1} ${ly + 27} ${cx} ${ly + 34} C${cx - 1} ${ly + 27} ${cx - 3} ${ly + 25} ${cx - 9} ${ly + 24} C${cx - 3} ${ly + 23} ${cx - 1} ${ly + 21} ${cx} ${ly + 14} Z`}
        fill={ACCENT}
        stroke="none"
      />
      <text
        x={cx}
        y={ly + lh / 2 + 12}
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontFamily="Unbounded, sans-serif"
        fontWeight={700}
        fontSize={fontSize}
      >
        {label}
      </text>
      <text
        x={cx}
        y={ly + lh - 10}
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontFamily="Manrope, sans-serif"
        fontSize={5}
        letterSpacing={1.6}
        opacity={0.7}
      >
        PROBLESK
      </text>
    </svg>
  );
}
