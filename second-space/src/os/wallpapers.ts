import type { CSSProperties } from 'react';

/** One UI-style gradient wallpapers (no images to ship). A custom wallpaper is stored as a data: URL. */
export const WALLPAPERS: Record<string, { name: string; css: string }> = {
  aurora: {
    name: 'Aurora',
    css: 'radial-gradient(120% 80% at 10% 0%, #3d5afe 0%, transparent 55%), radial-gradient(90% 70% at 100% 30%, #ff4f8b 0%, transparent 55%), radial-gradient(120% 90% at 50% 100%, #12c2b6 0%, transparent 60%), #0a0b1e',
  },
  nebula: {
    name: 'Nebula',
    css: 'radial-gradient(80% 60% at 80% 10%, #7b2ff7 0%, transparent 60%), radial-gradient(90% 70% at 0% 80%, #f107a3 0%, transparent 60%), #08051a',
  },
  sunset: {
    name: 'Sunset',
    css: 'linear-gradient(170deg, #ff9a5a 0%, #ff5e62 35%, #6a3093 75%, #1a0b2e 100%)',
  },
  ocean: {
    name: 'Ocean',
    css: 'radial-gradient(100% 70% at 50% 0%, #4facfe 0%, transparent 65%), linear-gradient(180deg, #0b3d91 0%, #021027 100%)',
  },
  forest: {
    name: 'Forest',
    css: 'radial-gradient(90% 60% at 30% 10%, #a8e063 0%, transparent 55%), linear-gradient(180deg, #1d6b4a 0%, #04140c 100%)',
  },
  graphite: {
    name: 'Graphite',
    css: 'radial-gradient(100% 60% at 50% 0%, #4a4a4a 0%, transparent 70%), #0d0d0d',
  },
};

export function wallpaperStyle(value: string): CSSProperties {
  if (value.startsWith('data:') || value.startsWith('blob:')) {
    return { backgroundImage: `url("${value}")`, backgroundSize: 'cover', backgroundPosition: 'center' };
  }
  return { background: (WALLPAPERS[value] ?? WALLPAPERS.aurora).css };
}
