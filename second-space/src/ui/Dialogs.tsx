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
          className="absolute inset-0 z-[90] flex items-end justify-center bg-black/55 px-3 pb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => req.cancelText !== null && close(req.input ? null : req.options ? null : false)}
        >
          <motion.div
            className="w-full max-w-md rounded-[30px] bg-[#1f1f1f] p-6"
            initial={{ y: 60, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 60, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[19px] font-semibold">{req.title}</h3>
            {req.message && <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-oneui-sub">{req.message}</p>}
            {req.input && (
              <input
                ref={inputRef}
                type={req.input.type ?? 'text'}
                inputMode={req.input.type === 'number' ? 'numeric' : undefined}
                value={value}
                placeholder={req.input.placeholder}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && close(value)}
                className="mt-4 w-full border-b-2 border-oneui-blue bg-transparent py-2 text-[17px] outline-none"
              />
            )}
            {req.options && (
              <div className="mt-3 -mx-2">
                {req.options.map((o) => (
                  <button key={o} onClick={() => close(o)} className="press block w-full rounded-2xl px-3 py-3.5 text-left text-[16px] active:bg-white/10">
                    {o}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-6 flex">
              {req.cancelText !== null && (
                <button className="press flex-1 py-2 text-[16px] font-medium text-oneui-text" onClick={() => close(req.input || req.options ? null : false)}>
                  {req.cancelText ?? 'Cancel'}
                </button>
              )}
              {!req.options && (
                <button
                  className={`press flex-1 py-2 text-[16px] font-semibold ${req.danger ? 'text-oneui-red' : 'text-oneui-blue'}`}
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
