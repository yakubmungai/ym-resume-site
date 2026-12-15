import { lazy, Suspense, useEffect } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EASE } from './flags';
import { RouteLegend } from './apps/OriginApp';

const Globe = lazy(() => import('./globe/Globe'));

/** Idle screensaver: the windows fade and the globe replays the route. Any input wakes it. */
export function Screensaver({ onWake }: { onWake: () => void }) {
  const { t } = useLanguage();

  useEffect(() => {
    // Ignore the pointer jitter of the frame that mounts us.
    const armed = window.setTimeout(() => {
      const wake = () => onWake();
      window.addEventListener('pointermove', wake, { once: true });
      window.addEventListener('pointerdown', wake, { once: true });
      window.addEventListener('keydown', wake, { once: true });
      window.addEventListener('wheel', wake, { once: true });
      cleanup = () => {
        window.removeEventListener('pointermove', wake);
        window.removeEventListener('pointerdown', wake);
        window.removeEventListener('keydown', wake);
        window.removeEventListener('wheel', wake);
      };
    }, 400);
    let cleanup = () => {};
    return () => {
      window.clearTimeout(armed);
      cleanup();
    };
  }, [onWake]);

  return (
    <motion.div
      className="fixed inset-0 z-[2500] bg-[#050505]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 1.2, ease: EASE } }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      aria-hidden="true"
    >
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <Globe variant="fullscreen" />
        </Suspense>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-14 flex flex-col items-center gap-3 text-center">
        <p className="text-[15px] font-medium tracking-tight text-os-ink">
          {PERSONAL_INFO.name} <span className="text-os-subtle">·</span> <span className="text-os-muted">{t('os.status')}</span>
        </p>
        <RouteLegend />
        <p className="font-os-mono text-[11px] text-os-subtle">{t('os.screensaver.wake')}</p>
      </div>
    </motion.div>
  );
}
