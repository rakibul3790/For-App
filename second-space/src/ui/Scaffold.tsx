import { useRef, useState, type ReactNode } from 'react';

/**
 * One UI app layout: a large title in the upper third (easy one-handed reach),
 * collapsing into a compact toolbar as you scroll.
 */
export function Scaffold(props: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  leading?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  bg?: string;
}) {
  const [collapsed, setCollapsed] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const HERO = 220;
  return (
    <div className="flex h-full flex-col" style={{ background: props.bg ?? '#000' }}>
      <div className="relative z-10 flex h-14 shrink-0 items-center gap-1 px-2" style={{ background: collapsed > 0.95 ? (props.bg ?? '#000') : 'transparent' }}>
        {props.leading}
        <div className="ml-2 flex-1 truncate text-[19px] font-semibold" style={{ opacity: collapsed }}>{props.title}</div>
        <div className="flex items-center">{props.actions}</div>
      </div>
      <div
        ref={ref}
        className="no-scrollbar flex-1 overflow-y-auto"
        onScroll={(e) => setCollapsed(Math.min(1, e.currentTarget.scrollTop / (HERO - 80)))}
      >
        <div className="flex flex-col items-center justify-center text-center" style={{ height: HERO - 56, opacity: 1 - collapsed }}>
          <div className="oneui-title">{props.title}</div>
          {props.subtitle && <div className="mt-1 text-[14px] text-oneui-sub">{props.subtitle}</div>}
        </div>
        <div className="px-3 pb-28">{props.children}</div>
      </div>
      {props.footer}
    </div>
  );
}

export function IconBtn({ children, onClick, label }: { children: ReactNode; onClick?: () => void; label?: string }) {
  return (
    <button aria-label={label} onClick={onClick} className="press flex h-11 w-11 items-center justify-center rounded-full active:bg-white/10">
      {children}
    </button>
  );
}

export function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onChange(!on); }}
      className="relative h-[26px] w-[46px] shrink-0 rounded-full transition-colors"
      style={{ background: on ? '#3e91ff' : '#4a4a4a' }}
    >
      <span className="absolute top-[3px] h-5 w-5 rounded-full bg-white transition-all" style={{ left: on ? 23 : 3 }} />
    </button>
  );
}

export function Empty({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-24 text-oneui-sub">
      <div className="opacity-60">{icon}</div>
      <div className="text-[15px]">{text}</div>
    </div>
  );
}
