import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { create } from 'zustand';

interface DialogReq {
  title: string;
  message?: string;
  input?: { placeholder?: string; value?: string; type?: 'text' | 'password' | 'number' };
  confirmText?: string;
  cancelText?: string | null;
  danger?: boolean;
  options?: string[]; // action-sheet style list
  resolve: (v: string | boolean | null) => void;
}

const useDialog = create<{ queue: DialogReq[] }>(() => ({ queue: [] }));

function push(req: Omit<DialogReq, 'resolve'>) {
  return new Promise<string | boolean | null>((resolve) => {
    useDialog.setState((s) => ({ queue: [...s.queue, { ...req, resolve }] }));
  });
}

export const dialog = {
  confirm: (title: string, message?: string, opts: { confirmText?: string; danger?: boolean } = {}) =>
    push({ title, message, ...opts }) as Promise<boolean>,
  alert: (title: string, message?: string) => push({ title, message, cancelText: null, confirmText: 'OK' }),
  prompt: (title: string, opts: { placeholder?: string; value?: string; type?: 'text' | 'password' | 'number'; message?: string; confirmText?: string } = {}) =>
    push({ title, message: opts.message, input: opts, confirmText: opts.confirmText ?? 'Done' }) as Promise<string | null>,
  choose: (title: string, options: string[]) => push({ title, options, cancelText: 'Cancel' }) as Promise<string | null>,
};

export function DialogHost() {
  const queue = useDialog((s) => s.queue);
  const req = queue[0];
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(req?.input?.value ?? '');
    if (req?.input) setTimeout(() => inputRef.current?.focus(), 150);
  }, [req]);

  const close = (v: string | boolean | null) => {
    req?.resolve(v);
    useDialog.setState((s) => ({ queue: s.queue.slice(1) }));
  };

  return (
    <AnimatePresence>
      {req && (
        <motion.div
          key={req.title + queue.length}
          className="absolute inset-0 z-[90] flex items-end justify-center bg-black/50 px-3 pb-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => req.cancelText !== null && close(req.input ? null : req.options ? null : false)}
        >
          <motion.div
            className="w-full max-w-md overflow-hidden rounded-[26px] bg-oui-pop"
            initial={{ y: 80, opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 460, damping: 38 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 pt-6">
              <h3 className="text-[19px] font-bold leading-snug">{req.title}</h3>
              {req.message && <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-[#cfcfd3]">{req.message}</p>}
              {req.input && (
                <input
                  ref={inputRef}
                  type={req.input.type ?? 'text'}
                  inputMode={req.input.type === 'number' ? 'numeric' : undefined}
                  value={value}
                  placeholder={req.input.placeholder}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && close(value)}
                  className="mt-4 w-full border-b-2 border-oui-blue bg-transparent pb-2 pt-1 text-[17px] outline-none placeholder:text-oui-dim"
                />
              )}
            </div>
            {req.options && (
              <div className="mt-3 pb-1">
                {req.options.map((o) => (
                  <button key={o} onClick={() => close(o)} className="oui-press block w-full px-6 py-[14px] text-left text-[16px]">
                    {o}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-4 flex items-center pb-3">
              {req.cancelText !== null && (
                <button className="oui-press mx-2 flex-1 rounded-full py-3 text-[16px] font-semibold text-oui-text" onClick={() => close(req.input || req.options ? null : false)}>
                  {req.cancelText ?? 'Cancel'}
                </button>
              )}
              {req.cancelText !== null && !req.options && <span className="h-5 w-px bg-white/15" />}
              {!req.options && (
                <button
                  className="oui-press mx-2 flex-1 rounded-full py-3 text-[16px] font-semibold"
                  style={{ color: req.danger ? '#f2414b' : '#3e91ff' }}
                  onClick={() => close(req.input ? value : true)}
                >
                  {req.confirmText ?? 'OK'}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
