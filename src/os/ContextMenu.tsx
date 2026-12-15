import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { EASE } from './flags';

export interface ContextMenuState {
  x: number;
  y: number;
}

interface Item {
  label: string;
  hint?: string;
  run: () => void;
}

/** Right-click menu for the empty desktop. */
export function ContextMenu({ at, onClose, items }: { at: ContextMenuState; onClose: () => void; items: Item[] }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const x = Math.min(at.x, window.innerWidth - 240);
  const y = Math.min(at.y, window.innerHeight - items.length * 34 - 20);

  return (
    <motion.div
      ref={ref}
      role="menu"
      aria-label={t('os.menu.system')}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.14, ease: EASE }}
      style={{ left: x, top: y, transformOrigin: 'top left' }}
      className="fixed z-[1500] min-w-[220px] rounded-xl border border-white/10 bg-[#141416]/95 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl"
      onKeyDown={(e) => {
        const nodes = Array.from(ref.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
        const i = nodes.indexOf(document.activeElement as HTMLElement);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          nodes[(i + 1) % nodes.length]?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          nodes[(i - 1 + nodes.length) % nodes.length]?.focus();
        }
      }}
    >
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          role="menuitem"
          onClick={() => {
            onClose();
            item.run();
          }}
          className="flex h-8 w-full items-center justify-between gap-6 rounded-md px-2.5 text-left text-[13px] text-os-ink outline-none hover:bg-white/[0.07] focus:bg-white/[0.07]"
        >
          {item.label}
          {item.hint ? <span className="font-os-mono text-[11px] text-os-subtle">{item.hint}</span> : null}
        </button>
      ))}
    </motion.div>
  );
}
