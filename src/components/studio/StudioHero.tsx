import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { useScrollToSection } from './lenis-context';
import { StudioShader } from './StudioShader';
import { EASE, Reveal, Magnetic } from './shared';

/** Delay so hero choreography starts as the intro overlay lifts. */
const INTRO = 0.8;

export function StudioHero({ reduced }: { reduced: boolean }) {
  const { t } = useLanguage();
  const scrollTo = useScrollToSection();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);

  return (
    <section
      id="studio-hero"
      ref={ref}
      className="relative min-h-[100svh] flex flex-col overflow-hidden"
    >
      {/* Fog shader (static gradient under reduced motion) */}
      <div className="absolute inset-0">
        {reduced ? (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_25%,#151515_0%,#050505_65%)]" />
        ) : (
          <StudioShader active={inView} />
        )}
      </div>
      {/* Legibility fade into the page background */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-void to-transparent pointer-events-none" />

      <div className="relative z-10 flex-grow flex flex-col justify-end w-full max-w-[1600px] mx-auto px-6 md:px-10 pt-28 pb-20 md:pb-24">
        <div className="flex items-center gap-3 mb-8 md:mb-10">
          <span className="relative flex w-2 h-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pop opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pop" />
          </span>
          <Reveal delay={INTRO}>
            <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-fog/60">
              {t('studio.hero_tag')} — {t('studio.hero_avail')}
            </span>
          </Reveal>
        </div>

        <h1 className="font-display font-bold uppercase tracking-tight leading-[0.92] text-[clamp(2.9rem,11vw,11.5rem)] max-w-[12ch]">
          <Reveal delay={INTRO + 0.1}>
            <span>{t('studio.hero_l1')}</span>
          </Reveal>{' '}
          <Reveal delay={INTRO + 0.22}>
            <span>
              <em className="font-serif-display italic font-normal normal-case text-pop">
                {t('studio.hero_em')}
              </em>{' '}
              {t('studio.hero_l2')}
            </span>
          </Reveal>
        </h1>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mt-10 md:mt-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: INTRO + 0.4, ease: EASE }}
            className="text-fog/55 font-light leading-relaxed max-w-md text-sm md:text-base"
          >
            {t('studio.hero_sub')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: INTRO + 0.5, ease: EASE }}
            className="flex flex-row gap-3 shrink-0"
          >
            <Magnetic>
              <button
                onClick={() => scrollTo('#studio-contact')}
                data-cursor="link"
                className="px-7 md:px-9 py-4 bg-fog text-black font-bold uppercase tracking-[0.2em] text-[11px] rounded-full hover:bg-pop transition-colors duration-300"
              >
                {t('studio.hero_cta')}
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => scrollTo('#studio-work')}
                data-cursor="link"
                className="px-7 md:px-9 py-4 border border-white/20 text-fog font-bold uppercase tracking-[0.2em] text-[11px] rounded-full hover:border-pop hover:text-pop transition-colors duration-300"
              >
                {t('studio.hero_cta2')}
              </button>
            </Magnetic>
          </motion.div>
        </div>

      </div>

      {/* Scroll cue — anchored bottom center of the hero viewport */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: INTRO + 0.8 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-fog/30"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.3em]">
          {t('studio.hero_scroll')}
        </span>
        <motion.span
          animate={reduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-block text-pop"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
