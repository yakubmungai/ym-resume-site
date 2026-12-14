import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Boot, BOOT_MS } from './Boot';
import { Desktop } from './Desktop';
import { tierFor, useViewport } from './flags';
import { MobileHome } from './MobileHome';
import { SimpleView } from './SimpleView';
import { WindowManagerProvider } from './WindowManager';

const VIEW_KEY = 'jos-view';
const BOOT_KEY = 'jos-booted';

function readSimple() {
  if (typeof window === 'undefined') return false;
  const q = new URLSearchParams(window.location.search).get('view');
  if (q === 'simple') return true;
  if (q === 'desktop') return false;
  return localStorage.getItem(VIEW_KEY) === 'simple';
}

/**
 * jacob/os: the portfolio as a dark, minimal desktop.
 * Desktop and tablet get the window manager; phones get stacked cards;
 * "Simple view" is a plain document for ATS tools, printing and quick reads.
 */
export function OsDesktop() {
  const viewport = useViewport();
  const [simple, setSimple] = useState(readSimple);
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

  const setSimpleView = useCallback((value: boolean) => {
    setSimple(value);
    localStorage.setItem(VIEW_KEY, value ? 'simple' : 'desktop');
    const url = new URL(window.location.href);
    url.searchParams.delete('view');
    window.history.replaceState(null, '', url.toString());
  }, []);

  if (simple) return <SimpleView onExit={() => setSimpleView(false)} canExit />;
  if (tier === 'mobile') return <MobileHome setSimpleView={setSimpleView} />;

  return (
    <>
      <WindowManagerProvider viewport={viewport}>
        <Desktop viewport={viewport} showWelcome={firstSession} setSimpleView={setSimpleView} />
      </WindowManagerProvider>
      <AnimatePresence>{booting ? <Boot key="boot" /> : null}</AnimatePresence>
    </>
  );
}
