import { useId, type ReactNode } from 'react';

/** Samsung squircle (superellipse n≈4.6) on a 100×100 canvas. */
export const SQUIRCLE = 'M100.00 50.00 L99.95 65.28 L99.81 70.63 L99.58 74.57 L99.25 77.78 L98.83 80.53 L98.31 82.93 L97.69 85.07 L96.97 86.99 L96.14 88.72 L95.21 90.30 L94.17 91.72 L93.01 93.01 L91.72 94.17 L90.30 95.21 L88.72 96.14 L86.99 96.97 L85.07 97.69 L82.93 98.31 L80.53 98.83 L77.78 99.25 L74.57 99.58 L70.63 99.81 L65.28 99.95 L50.00 100.00 L34.72 99.95 L29.37 99.81 L25.43 99.58 L22.22 99.25 L19.47 98.83 L17.07 98.31 L14.93 97.69 L13.01 96.97 L11.28 96.14 L9.70 95.21 L8.28 94.17 L6.99 93.01 L5.83 91.72 L4.79 90.30 L3.86 88.72 L3.03 86.99 L2.31 85.07 L1.69 82.93 L1.17 80.53 L0.75 77.78 L0.42 74.57 L0.19 70.63 L0.05 65.28 L0.00 50.00 L0.05 34.72 L0.19 29.37 L0.42 25.43 L0.75 22.22 L1.17 19.47 L1.69 17.07 L2.31 14.93 L3.03 13.01 L3.86 11.28 L4.79 9.70 L5.83 8.28 L6.99 6.99 L8.28 5.83 L9.70 4.79 L11.28 3.86 L13.01 3.03 L14.93 2.31 L17.07 1.69 L19.47 1.17 L22.22 0.75 L25.43 0.42 L29.37 0.19 L34.72 0.05 L50.00 0.00 L65.28 0.05 L70.63 0.19 L74.57 0.42 L77.78 0.75 L80.53 1.17 L82.93 1.69 L85.07 2.31 L86.99 3.03 L88.72 3.86 L90.30 4.79 L91.72 5.83 L93.01 6.99 L94.17 8.28 L95.21 9.70 L96.14 11.28 L96.97 13.01 L97.69 14.93 L98.31 17.07 L98.83 19.47 L99.25 22.22 L99.58 25.43 L99.81 29.37 L99.95 34.72Z';

/** Gear outline with 8 rounded teeth, centred at 50,50. */
function gearPath() {
  const teeth = 8, rOut = 27, rIn = 21.5, pts: string[] = [];
  for (let i = 0; i < teeth * 4; i++) {
    const a = (i / (teeth * 4)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 4 === 0 || i % 4 === 1 ? rOut : rIn;
    pts.push(`${(50 + r * Math.cos(a + Math.PI / (teeth * 4))).toFixed(2)} ${(50 + r * Math.sin(a + Math.PI / (teeth * 4))).toFixed(2)}`);
  }
  return 'M' + pts.join(' L') + 'Z';
}
const GEAR = gearPath();

interface Spec { bg: [string, string, string]; glyph: (ids: Ids) => ReactNode }
interface Ids { white: string; shadow: string; soft: string }

/**
 * One UI 8.5/9-style 3D app icons: saturated gradient squircle, glossy rim and top sheen,
 * white glyph with soft volume and drop shadow.
 */
const SPECS: Record<string, Spec> = {
  gallery: {
    bg: ['#ff8aa6', '#f4436c', '#d81f50'],
    glyph: ({ white, shadow }) => (
      <g filter={`url(#${shadow})`}>
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse key={r} cx="50" cy="36" rx="10.5" ry="15.5" fill={`url(#${white})`} opacity="0.94" transform={`rotate(${r} 50 52)`} />
        ))}
        <circle cx="50" cy="52" r="7" fill="#fff" />
      </g>
    ),
  },
  browser: {
    bg: ['#a58bff', '#7655f6', '#4b2fd6'],
    glyph: ({ white, shadow, soft }) => (
      <g filter={`url(#${shadow})`}>
        <g transform="rotate(-22 50 52)">
          <path d="M18 52 A32 10.5 0 0 1 82 52" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="4.4" strokeLinecap="round" />
        </g>
        <circle cx="50" cy="52" r="19" fill={`url(#${soft})`} />
        <g transform="rotate(-22 50 52)">
          <path d="M18 52 A32 10.5 0 0 0 82 52" fill="none" stroke={`url(#${white})`} strokeWidth="4.4" strokeLinecap="round" />
        </g>
      </g>
    ),
  },
  files: {
    bg: ['#ffcb4d', '#ffa51f', '#f08400'],
    glyph: ({ white, shadow }) => (
      <g filter={`url(#${shadow})`}>
        <path d="M24 33a6 6 0 0 1 6-6h13.5a6 6 0 0 1 4.6 2.15l3.2 3.85H70a6 6 0 0 1 6 6v4H24z" fill="#fff3d6" />
        <rect x="22" y="38" width="56" height="37" rx="7" fill={`url(#${white})`} />
      </g>
    ),
  },
  notes: {
    bg: ['#ff9a5c', '#ff6a2c', '#ea4a12'],
    glyph: ({ white, shadow }) => (
      <g filter={`url(#${shadow})`}>
        <rect x="28" y="22" width="44" height="56" rx="8" fill={`url(#${white})`} />
        <rect x="35" y="35" width="30" height="4" rx="2" fill="#ff8a4c" opacity="0.85" />
        <rect x="35" y="45" width="30" height="4" rx="2" fill="#ffb68e" opacity="0.8" />
        <rect x="35" y="55" width="20" height="4" rx="2" fill="#ffb68e" opacity="0.8" />
      </g>
    ),
  },
  settings: {
    bg: ['#b7c0cf', '#8a94a8', '#5f6a80'],
    glyph: ({ white, shadow }) => (
      <g filter={`url(#${shadow})`}>
        <path d={GEAR} fill={`url(#${white})`} strokeLinejoin="round" stroke={`url(#${white})`} strokeWidth="3" />
        <circle cx="50" cy="50" r="9" fill="#7c879c" />
      </g>
    ),
  },
};

export function OuiAppIcon({ id, size = 60 }: { id: keyof typeof SPECS | string; size?: number }) {
  const uid = useId().replace(/:/g, '');
  const s = SPECS[id] ?? SPECS.settings;
  const ids = { white: `w${uid}`, shadow: `s${uid}`, soft: `o${uid}` };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.28))' }}>
      <defs>
        <linearGradient id={`bg${uid}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor={s.bg[0]} />
          <stop offset="0.55" stopColor={s.bg[1]} />
          <stop offset="1" stopColor={s.bg[2]} />
        </linearGradient>
        <linearGradient id={`sh${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`rim${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={ids.white} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ece9f3" />
        </linearGradient>
        <radialGradient id={ids.soft} cx="0.36" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#ece8ff" />
          <stop offset="1" stopColor="#cfc6ff" />
        </radialGradient>
        <filter id={ids.shadow} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2.2" stdDeviation="2.2" floodColor="#000" floodOpacity="0.22" />
        </filter>
        <clipPath id={`c${uid}`}><path d={SQUIRCLE} /></clipPath>
      </defs>
      <g clipPath={`url(#c${uid})`}>
        <rect width="100" height="100" fill={`url(#bg${uid})`} />
        <ellipse cx="50" cy="8" rx="62" ry="42" fill={`url(#sh${uid})`} />
        {s.glyph(ids)}
      </g>
      <path d={SQUIRCLE} fill="none" stroke={`url(#rim${uid})`} strokeWidth="1.6" transform="translate(0.8 0.8) scale(0.984)" />
    </svg>
  );
}
