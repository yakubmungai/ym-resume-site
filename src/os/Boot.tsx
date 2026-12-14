import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { EASE } from './flags';

export const BOOT_MS = 600;

/** A short, skippable start-up card. Shown once per session, never under reduced motion. */
export function Boot() {
  const { t } = useLanguage();
  return (
    <motion.div
      className="fixed inset-0 z-[3000] grid place-items-center bg-[#0A0A0A]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: EASE } }}
      role="status"
      aria-label={t('os.boot')}
    >
      <div className="flex w-44 flex-col items-center gap-5">
        <motion.span
          className="font-os text-[15px] font-semibold tracking-tight text-os-ink"
          initial={{ opacity: 0, y: 4, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          ◆ jacob/os
        </motion.span>
        <span className="relative h-px w-full overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-y-0 left-0 bg-app-system"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: BOOT_MS / 1000 - 0.05, ease: EASE }}
          />
        </span>
      </div>
    </motion.div>
  );
}
