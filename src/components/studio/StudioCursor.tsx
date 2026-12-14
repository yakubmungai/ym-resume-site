import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

type CursorMode = 'default' | 'link' | 'view';

const SIZE: Record<CursorMode, number> = {
  default: 10,
  link: 44,
  view: 88,
};

/**
 * Custom cursor accent: a blended dot that trails the native cursor,
 * grows over [data-cursor="link"] targets and becomes a "View" badge over
 * [data-cursor="view"] targets. Desktop fine-pointer only; the native
 * cursor stays visible so usability never depends on this.
 */
export function StudioCursor() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      window.innerWidth >= 768
  );
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 });

  useEffect(() => {
    if (!enabled || reduced) return;

    // Hide the native cursor while (and only while) the custom one is active.
    document.body.classList.add('studio-cursor-active');

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest?.('[data-cursor]');
      const next = target?.getAttribute('data-cursor');
      setMode(next === 'view' || next === 'link' ? next : 'default');
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      document.body.classList.remove('studio-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, reduced, x, y]);

  if (!enabled || reduced) return null;

  const size = SIZE[mode];

  return (
    <motion.div
      // Above the intro overlay (z-[100]) — with the native cursor hidden,
      // the custom dot must never be covered or the user has no cursor at all.
      className="fixed top-0 left-0 z-[110] pointer-events-none"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className={
          mode === 'view'
            ? 'flex items-center justify-center rounded-full -translate-x-1/2 -translate-y-1/2 bg-pop'
            : 'flex items-center justify-center rounded-full -translate-x-1/2 -translate-y-1/2 bg-fog mix-blend-difference'
        }
        animate={{ width: size, height: size }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {mode === 'view' && (
          <span className="text-black font-display font-bold uppercase tracking-widest text-[10px]">
            {t('studio.cursor_view')}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
