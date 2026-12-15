import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Boot, BOOT_MS } from './Boot';
import { Desktop } from './Desktop';
import { tierFor, useViewport } from './flags';
import { MobileHome } from './MobileHome';
import { WindowManagerProvider } from './WindowManager';

const BOOT_KEY = 'jos-booted';

/**
 * jacob/os: the portfolio as a dark, minimal desktop.
 * Desktop and tablet get the window manager; phones get stacked cards.
 * It's the opt-in "desktop mode" at /os; the home page is src/site/HomePage.tsx.
 */
export function OsDesktop() {
  const viewport = useViewport();
  const navigate = useNavigate();
  const [booting, setBooting] = useState(
    () =>
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !sessionStorage.getItem(BOOT_KEY)
  );
  const [firstSession] = useState(() => typeof window !== 'undefined' && !sessionStorage.getItem(BOOT_KEY));
  const tier = tierFor(viewport.width);

  useEffect(() => {
    sessionStorage.setItem(BOOT_KEY, '1');
    if (!booting) return;
    const id = window.setTimeout(() => setBooting(false), BOOT_MS);
    return () => window.clearTimeout(id);
  }, [booting]);

  const goHome = useCallback(() => navigate('/'), [navigate]);

  if (tier === 'mobile') return <MobileHome goHome={goHome} />;

  return (
    <>
      <WindowManagerProvider viewport={viewport}>
        <Desktop viewport={viewport} showWelcome={firstSession} goHome={goHome} />
      </WindowManagerProvider>
      <AnimatePresence>{booting ? <Boot key="boot" /> : null}</AnimatePresence>
    </>
  );
}
