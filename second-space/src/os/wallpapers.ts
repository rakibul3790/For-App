import type { CSSProperties } from 'react';

/**
 * Wallpapers in the spirit of One UI 8.5/9 defaults: deep backgrounds with large, soft,
 * luminous colour forms. Pure CSS, so nothing to ship. Custom wallpapers are stored as data: URLs.
 */
export const WALLPAPERS: Record<string, { name: string; css: string }> = {
  flow: {
    name: 'Flow',
    css: [
      'radial-gradient(60% 38% at 78% 22%, rgba(120,170,255,.95) 0%, rgba(120,170,255,0) 70%)',
      'radial-gradient(70% 45% at 18% 48%, rgba(150,95,255,.9) 0%, rgba(150,95,255,0) 70%)',
      'radial-gradient(65% 40% at 82% 78%, rgba(255,120,190,.85) 0%, rgba(255,120,190,0) 70%)',
      'radial-gradient(90% 50% at 30% 100%, rgba(60,90,255,.8) 0%, rgba(60,90,255,0) 70%)',
      'linear-gradient(170deg, #0b1030 0%, #160f3a 45%, #0a0d26 100%)',
    ].join(','),
  },
  dusk: {
    name: 'Dusk',
    css: [
      'radial-gradient(70% 40% at 50% 12%, rgba(255,170,120,.9) 0%, rgba(255,170,120,0) 70%)',
      'radial-gradient(80% 45% at 15% 55%, rgba(255,90,120,.75) 0%, rgba(255,90,120,0) 70%)',
      'radial-gradient(80% 50% at 90% 70%, rgba(130,70,220,.85) 0%, rgba(130,70,220,0) 70%)',
      'linear-gradient(180deg, #2a1230 0%, #1a0d2e 55%, #0c0718 100%)',
    ].join(','),
  },
  lagoon: {
    name: 'Lagoon',
    css: [
      'radial-gradient(65% 40% at 25% 20%, rgba(90,230,210,.85) 0%, rgba(90,230,210,0) 70%)',
      'radial-gradient(75% 45% at 85% 50%, rgba(60,140,255,.85) 0%, rgba(60,140,255,0) 70%)',
      'radial-gradient(80% 45% at 30% 90%, rgba(40,90,200,.8) 0%, rgba(40,90,200,0) 70%)',
      'linear-gradient(175deg, #06202a 0%, #071a35 55%, #040b1c 100%)',
    ].join(','),
  },
  bloom: {
    name: 'Bloom',
    css: [
      'radial-gradient(60% 38% at 70% 25%, rgba(255,140,200,.9) 0%, rgba(255,140,200,0) 70%)',
      'radial-gradient(70% 42% at 20% 60%, rgba(255,190,120,.8) 0%, rgba(255,190,120,0) 70%)',
      'radial-gradient(70% 45% at 85% 85%, rgba(200,90,255,.75) 0%, rgba(200,90,255,0) 70%)',
      'linear-gradient(170deg, #2b0f24 0%, #1e0c27 55%, #0e0612 100%)',
    ].join(','),
  },
  forest: {
    name: 'Forest',
    css: [
      'radial-gradient(70% 40% at 30% 18%, rgba(170,230,120,.75) 0%, rgba(170,230,120,0) 70%)',
      'radial-gradient(80% 50% at 80% 60%, rgba(40,170,120,.8) 0%, rgba(40,170,120,0) 70%)',
      'linear-gradient(180deg, #0d2418 0%, #08170f 60%, #030a06 100%)',
    ].join(','),
  },
  graphite: {
    name: 'Graphite',
    css: 'radial-gradient(80% 45% at 50% 10%, rgba(140,140,150,.45) 0%, rgba(140,140,150,0) 70%), linear-gradient(180deg, #17171a 0%, #050506 100%)',
  },
};

export function wallpaperStyle(value: string): CSSProperties {
  if (value.startsWith('data:') || value.startsWith('blob:')) {
    return { backgroundImage: `url("${value}")`, backgroundSize: 'cover', backgroundPosition: 'center' };
  }
  return { background: (WALLPAPERS[value] ?? WALLPAPERS.flow).css };
}
