import { useEffect, useState } from 'react';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import { useLanguage } from '../context/LanguageContext';
import { LenisContext } from '../components/studio/lenis-context';
import { EASE } from '../components/studio/shared';
import { StudioCursor } from '../components/studio/StudioCursor';
import { StudioNav } from '../components/studio/StudioNav';
import { StudioHero } from '../components/studio/StudioHero';
import { Marquee } from '../components/studio/Marquee';
import { StudioWork } from '../components/studio/StudioWork';
import { StudioServices } from '../components/studio/StudioServices';
import { StudioProcess } from '../components/studio/StudioProcess';
import { StudioAbout } from '../components/studio/StudioAbout';
import { StudioContact } from '../components/studio/StudioContact';
import { StudioFooter } from '../components/studio/StudioFooter';

/** Brief cinematic intro: wordmark rises, then the whole curtain lifts. */
function StudioIntro() {
  return (
    <motion.div
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: EASE }}
      className="fixed inset-0 z-[100] bg-void flex items-center justify-center"
    >
      <div className="overflow-hidden pb-[0.12em] -mb-[0.12em]">
        <motion.div
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display font-bold tracking-tight text-5xl md:text-7xl"
        >
          jacs<span className="text-pop">.ai</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Studio() {
  const { t } = useLanguage();
  const reduced = useReducedMotion() ?? false;
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [introDone, setIntroDone] = useState(reduced);

  // Lenis smooth scroll, scoped to this route and torn down on unmount.
  useEffect(() => {
    if (reduced) return;

    // CSS smooth-scrolling (set globally for the portfolio's anchors)
    // fights Lenis's own interpolation — suspend it while mounted.
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';

    const instance = new Lenis({
      duration: 1.15,
      easing: (x: number) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true,
    });
    setLenis(instance);

    let raf = requestAnimationFrame(function loop(time: number) {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      html.style.scrollBehavior = prevBehavior;
      setLenis(null);
    };
  }, [reduced]);

  // Lift the intro curtain shortly after mount.
  useEffect(() => {
    if (reduced) return;
    const timer = setTimeout(() => setIntroDone(true), 1400);
    return () => clearTimeout(timer);
  }, [reduced]);

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={lenis}>
        <div className="studio-scope relative min-h-screen bg-void text-fog font-sans selection:bg-pop selection:text-black">
          <StudioCursor />

          <AnimatePresence>{!introDone && <StudioIntro />}</AnimatePresence>

          <StudioNav />

          <main>
            <StudioHero reduced={reduced} />
            <Marquee text={t('studio.marquee')} />
            <StudioWork />
            <StudioServices />
            <StudioProcess />
            <StudioAbout />
            <StudioContact />
          </main>

          <StudioFooter />
        </div>
      </LenisContext.Provider>
    </MotionConfig>
  );
}
