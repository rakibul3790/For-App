import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Shell } from './os/Shell';
import './index.css';

// Block the long-press context menu & drag-out (no "save image" leaking files out of the vault).
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('dragstart', (e) => e.preventDefault());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Shell />
  </StrictMode>,
);
