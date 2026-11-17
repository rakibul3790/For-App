import { forwardRef } from 'react';
import { OuiAppIcon } from './oui/AppIcons';
import type { AppId } from '../os/store';

export const AppIcon = forwardRef<HTMLDivElement, { appId: AppId; size?: number }>(({ appId, size = 60 }, ref) => (
  <div ref={ref} style={{ width: size, height: size }}>
    <OuiAppIcon id={appId} size={size} />
  </div>
));
AppIcon.displayName = 'AppIcon';
