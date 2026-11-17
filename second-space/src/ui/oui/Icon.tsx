import type React from 'react';
import { OUI } from './icons';

/** Real One UI glyphs (OneUIProject/oneui-icons, MIT). */
export function Icon({ name, size = 24, className, style }: { name: string; size?: number; className?: string; style?: React.CSSProperties }) {
  const d = OUI[name];
  if (!d) return <span style={{ width: size, height: size, display: 'inline-block' }} />;
  return (
    <svg
      width={size} height={size} viewBox={d[0]} className={className}
      style={{ display: 'block', flexShrink: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: d[1] }}
    />
  );
}
