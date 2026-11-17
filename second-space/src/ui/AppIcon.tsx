import { forwardRef } from 'react';
import { APPS } from '../os/apps';
import type { AppId } from '../os/store';

/** One UI squircle icon: soft gradient, white glyph, subtle inner highlight. */
export const AppIcon = forwardRef<HTMLDivElement, { appId: AppId; size?: number }>(({ appId, size = 58 }, ref) => {
  const app = APPS[appId];
  const Icon = app.icon;
  return (
    <div
      ref={ref}
      className="relative flex items-center justify-center shadow-lg shadow-black/30"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.36,
        background: `linear-gradient(145deg, ${app.gradient[0]}, ${app.gradient[1]})`,
      }}
    >
      <div className="absolute inset-0" style={{ borderRadius: size * 0.36, background: 'linear-gradient(180deg, rgba(255,255,255,.22), rgba(255,255,255,0) 45%)' }} />
      <Icon color="white" strokeWidth={2} size={size * 0.48} />
    </div>
  );
});
AppIcon.displayName = 'AppIcon';
