import type React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { create } from 'zustand';
import { Icon } from './Icon';

/* ------------------------------------------------------------------ *
 * One UI component kit — modelled on Samsung's SESL8 widgets.
 * ------------------------------------------------------------------ */

/** Toolbar icon button (48dp touch target, 24dp glyph). */
export function ToolBtn({ icon, onClick, label, color }: { icon: string; onClick?: () => void; label?: string; color?: string }) {
  return (
    <button aria-label={label} onClick={onClick} className="oui-press flex h-12 w-12 items-center justify-center rounded-full" style={{ color: color ?? '#fafaff' }}>
      <Icon name={icon} size={24} />
    </button>
  );
}

/**
 * One UI expandable app bar: big left-aligned title in the upper part of the screen (one-handed reach),
 * collapsing into a compact toolbar title as content scrolls.
 */
export function Page(props: {
  title: string;
  subtitle?: ReactNode;
  onBack?: () => void;
  actions?: ReactNode;
  children: ReactNode;
  bottom?: ReactNode;
  expanded?: boolean;
  bg?: string;
  toolbarTitle?: ReactNode;
  scrollRef?: React.RefObject<HTMLDivElement>;
  contentClass?: string;
}) {
  const expanded = props.expanded ?? true;
  const [p, setP] = useState(expanded ? 0 : 1);
  const own = useRef<HTMLDivElement>(null);
  const ref = props.scrollRef ?? own;
  const H = Math.round(Math.min(230, Math.max(170, window.innerHeight * 0.26)));
  const bg = props.bg ?? '#010102';

  return (
    <div className="relative flex h-full flex-col" style={{ background: bg }}>
      <div className="relative z-20 flex h-14 shrink-0 items-center pl-1 pr-1" style={{ background: bg }}>
        {props.onBack ? <ToolBtn icon="back" onClick={props.onBack} label="Navigate up" /> : <div className="w-3" />}
        <div className="min-w-0 flex-1 truncate text-[20px] font-semibold tracking-[-0.01em]" style={{ opacity: expanded ? p : 1, transition: 'opacity .12s' }}>
          {props.toolbarTitle ?? props.title}
        </div>
        <div className="flex items-center">{props.actions}</div>
      </div>
      <div
        ref={ref}
        className="no-scrollbar flex-1 overflow-y-auto"
        onScroll={(e) => expanded && setP(Math.min(1, Math.max(0, (e.currentTarget.scrollTop - (H - 110)) / 50)))}
      >
        {expanded && (
          <div className="flex flex-col justify-end px-6 pb-5" style={{ height: H - 56, opacity: 1 - p }}>
            <div className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em]">{props.title}</div>
            {props.subtitle && <div className="mt-1.5 text-[14px] text-oui-sub">{props.subtitle}</div>}
          </div>
        )}
        <div className={props.contentClass ?? 'px-3 pb-32'}>{props.children}</div>
      </div>
      {props.bottom}
    </div>
  );
}

export function Group({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className={`mb-3 overflow-hidden rounded-[26px] bg-oui-card ${className}`} style={style}>{children}</div>;
}

export function Label({ children }: { children: ReactNode }) {
  return <div className="px-6 pb-2 pt-4 text-[14px] font-semibold text-oui-sub">{children}</div>;
}

export function Row(props: {
  title: ReactNode;
  summary?: ReactNode;
  summaryColor?: string;
  icon?: ReactNode;
  right?: ReactNode;
  onClick?: () => void;
  divider?: boolean;
  danger?: boolean;
  disabled?: boolean;
  onLongPress?: () => void;
}) {
  const t = useRef<ReturnType<typeof setTimeout>>();
  const long = useRef(false);
  return (
    <button
      onClick={() => { if (!long.current && !props.disabled) props.onClick?.(); }}
      onPointerDown={() => { long.current = false; if (props.onLongPress) t.current = setTimeout(() => { long.current = true; navigator.vibrate?.(12); props.onLongPress!(); }, 480); }}
      onPointerUp={() => clearTimeout(t.current)}
      onPointerLeave={() => clearTimeout(t.current)}
      onContextMenu={(e) => e.preventDefault()}
      className="oui-press relative flex w-full items-center gap-4 px-5 py-[15px] text-left"
      style={{ opacity: props.disabled ? 0.4 : 1 }}
    >
      {props.icon && <div className="shrink-0">{props.icon}</div>}
      <div className="min-w-0 flex-1">
        <div className="text-[17px] leading-snug" style={{ color: props.danger ? '#f2414b' : '#fafaff' }}>{props.title}</div>
        {props.summary && <div className="mt-[3px] text-[14px] leading-snug" style={{ color: props.summaryColor ?? '#a2a2a3' }}>{props.summary}</div>}
      </div>
      {props.right}
      {props.divider !== false && <span className="pointer-events-none absolute bottom-0 left-5 right-5 h-px bg-oui-line [button:last-child>&]:hidden" />}
    </button>
  );
}

export function Switch({ on, onChange, disabled }: { on: boolean; onChange?: (v: boolean) => void; disabled?: boolean }) {
  return (
    <span
      role="switch"
      aria-checked={on}
      onClick={(e) => { e.stopPropagation(); if (!disabled) onChange?.(!on); }}
      className="relative inline-flex h-[24px] w-[42px] shrink-0 items-center rounded-full transition-colors duration-200"
      style={{ background: on ? '#3e91ff' : '#3c3c40', opacity: disabled ? 0.4 : 1 }}
    >
      <motion.span
        className="absolute h-[18px] w-[18px] rounded-full bg-white shadow"
        animate={{ left: on ? 21 : 3 }}
        transition={{ type: 'spring', stiffness: 600, damping: 35 }}
      />
    </span>
  );
}

export function Radio({ on }: { on: boolean }) {
  return (
    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 transition-colors" style={{ borderColor: on ? '#3e91ff' : '#6e6e72' }}>
      {on && <span className="h-[11px] w-[11px] rounded-full bg-oui-blue" />}
    </span>
  );
}

/** Round selection check used in Gallery / My Files selection mode. */
export function Check({ on, size = 22 }: { on: boolean; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors"
      style={{ width: size, height: size, borderColor: on ? '#3e91ff' : 'rgba(255,255,255,.85)', background: on ? '#3e91ff' : 'rgba(0,0,0,.25)' }}
    >
      {on && <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </span>
  );
}

/** Settings-style icon: white glyph in a coloured squircle (like Samsung's category icons). */
export function SquircleIcon({ glyph, color, size = 30 }: { glyph: string; color: string; size?: number }) {
  return (
    <span className="flex items-center justify-center" style={{ width: size, height: size, borderRadius: size * 0.36, background: color, color: '#fff' }}>
      <Icon name={glyph} size={size * 0.62} />
    </span>
  );
}

/** Bottom action bar (selection mode etc.): glyph + caption buttons. */
export function ActionBar({ items }: { items: { icon: string; label: string; onClick: () => void; danger?: boolean; disabled?: boolean }[] }) {
  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 z-30 flex h-[68px] items-center justify-around bg-oui-bg px-2"
      initial={{ y: 70 }} animate={{ y: 0 }} exit={{ y: 70 }} transition={{ type: 'spring', stiffness: 500, damping: 40 }}
    >
      {items.map((i) => (
        <button key={i.label} disabled={i.disabled} onClick={i.onClick}
          className="oui-press flex min-w-[64px] flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[12px]"
          style={{ color: i.danger ? '#f2414b' : '#fafaff', opacity: i.disabled ? 0.35 : 1 }}>
          <Icon name={i.icon} size={24} />
          {i.label}
        </button>
      ))}
    </motion.div>
  );
}

/** Bottom tab bar (Gallery "Pictures / Albums", etc.). */
export function TabBar<T extends string>({ tabs, value, onChange, trailing }: { tabs: { id: T; label: string }[]; value: T; onChange: (t: T) => void; trailing?: ReactNode }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 flex h-[64px] items-center bg-oui-bg/95 px-4 backdrop-blur">
      {tabs.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} className="relative flex flex-1 flex-col items-center justify-center py-3">
          <span className="text-[15px] transition-colors" style={{ color: value === t.id ? '#fafaff' : '#8a8a8e', fontWeight: value === t.id ? 650 : 500 }}>{t.label}</span>
          {value === t.id && <motion.span layoutId="tabdot" className="absolute bottom-1.5 h-[3px] w-[18px] rounded-full bg-white" />}
        </button>
      ))}
      {trailing}
    </div>
  );
}

export function Fab({ onClick, color = '#ff7a33', icon = 'add' }: { onClick: () => void; color?: string; icon?: string }) {
  return (
    <button onClick={onClick} className="oui-tap absolute bottom-7 right-6 z-20 flex h-[58px] w-[58px] items-center justify-center rounded-full shadow-[0_6px_18px_rgba(0,0,0,.45)] transition-transform" style={{ background: color }}>
      <Icon name={icon} size={28} />
    </button>
  );
}

export function SearchField({ value, onChange, placeholder = 'Search', autoFocus, onSubmit }: { value: string; onChange: (v: string) => void; placeholder?: string; autoFocus?: boolean; onSubmit?: () => void }) {
  return (
    <div className="flex h-12 items-center gap-2.5 rounded-full bg-oui-card px-4">
      <Icon name="search" size={20} style={{ color: '#a2a2a3' }} />
      <input
        autoFocus={autoFocus} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        onKeyDown={(e) => e.key === 'Enter' && onSubmit?.()}
        className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-oui-dim"
      />
      {value && <button onClick={() => onChange('')} className="text-oui-sub"><Icon name="close" size={20} /></button>}
    </div>
  );
}

export function Empty({ icon, title, text, action }: { icon: string; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-10 pt-24 text-center">
      <div className="mb-4 text-oui-dim"><Icon name={icon} size={54} /></div>
      <div className="text-[18px] font-semibold text-[#d8d8dc]">{title}</div>
      {text && <div className="mt-2 text-[14px] leading-relaxed text-oui-sub">{text}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function PillButton({ children, onClick, color = '#3e91ff', text = '#fff', className = '' }: { children: ReactNode; onClick?: () => void; color?: string; text?: string; className?: string }) {
  return (
    <button onClick={onClick} className={`oui-tap rounded-full px-7 py-3 text-[16px] font-semibold transition-transform ${className}`} style={{ background: color, color: text }}>
      {children}
    </button>
  );
}

export function Busy({ text }: { text: string | null }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="flex items-center gap-4 rounded-[26px] bg-oui-pop px-7 py-5 text-[15px]">
            <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-oui-blue border-t-transparent" />
            {text}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Popup menu (the "⋮ More" menu) ---------------- */
interface MenuReq { x: number; y: number; items: { label: string; danger?: boolean }[]; resolve: (v: string | null) => void }
const useMenu = create<{ req: MenuReq | null }>(() => ({ req: null }));

/** Opens a One UI popup menu anchored to the element (or top-right). */
export function popupMenu(anchor: Element | null, items: (string | { label: string; danger?: boolean })[]) {
  const r = anchor?.getBoundingClientRect();
  return new Promise<string | null>((resolve) => {
    useMenu.setState({
      req: {
        x: r ? window.innerWidth - r.right + 4 : 12,
        y: r ? r.bottom - 6 : 60,
        items: items.map((i) => (typeof i === 'string' ? { label: i } : i)),
        resolve,
      },
    });
  });
}

export function MenuHost() {
  const req = useMenu((s) => s.req);
  const close = (v: string | null) => { req?.resolve(v); useMenu.setState({ req: null }); };
  useEffect(() => {
    if (!req) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <AnimatePresence>
      {req && (
        <motion.div className="absolute inset-0 z-[92]" onClick={() => close(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="absolute min-w-[200px] max-w-[280px] overflow-hidden rounded-[24px] bg-oui-pop py-2 shadow-[0_10px_40px_rgba(0,0,0,.6)]"
            style={{ right: req.x, top: req.y, transformOrigin: 'top right' }}
            initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 520, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            {req.items.map((i) => (
              <button key={i.label} onClick={() => close(i.label)} className="oui-press block w-full px-6 py-[13px] text-left text-[16px]" style={{ color: i.danger ? '#f2414b' : '#fafaff' }}>
                {i.label}
              </button>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
