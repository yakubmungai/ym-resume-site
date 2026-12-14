import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import { AnimatedToastStack, useAnimatedToastStack, type ToastInput } from '../components/motion/animated-toast-stack';
import { useLanguage } from '../context/LanguageContext';
import { APPS, findWork, NEUTRAL_HUE, type AppId } from './apps';
import { MENUBAR_H, tierFor } from './flags';
import { CommandPalette } from './CommandPalette';
import { ContextMenu, type ContextMenuState } from './ContextMenu';
import { Dock } from './Dock';
import { MenuBar } from './MenuBar';
import { OsContext, type OsActions } from './os-context';
import { Screensaver } from './Screensaver';
import { rippleAt, setWallpaperHue, setWallpaperPointer } from './wallpaper-bus';
import { Window } from './Window';
import { useWindows } from './WindowManager';
import { ReadmeApp } from './apps/ReadmeApp';
import { WorkApp } from './apps/WorkApp';
import { TerminalApp } from './apps/TerminalApp';
import { ContactApp } from './apps/ContactApp';
import { ResumeApp } from './apps/ResumeApp';
import { OriginApp } from './apps/OriginApp';
import { PreviewApp } from './apps/PreviewApp';
import { ALL_WORK } from './apps';

const Wallpaper = lazy(() => import('./Wallpaper'));

const IDLE_MS = 45_000;
const FIRST_VISIT_GRACE_MS = 60_000;

/** Hash → window, so old section anchors (#work, #about, #contact) keep working. */
const HASH_TO_APP: Record<string, AppId> = {
  hero: 'readme',
  about: 'readme',
  readme: 'readme',
  work: 'work',
  web: 'work',
  projects: 'work',
  contact: 'contact',
  resume: 'resume',
  terminal: 'terminal',
  origin: 'origin',
};

interface DesktopProps {
  viewport: { width: number; height: number };
  showWelcome: boolean;
  setSimpleView: (simple: boolean) => void;
}

export function Desktop({ viewport, showWelcome, setSimpleView }: DesktopProps) {
  const { t, language, setLanguage } = useLanguage();
  const reduce = useReducedMotion();
  const wm = useWindows();
  const { wins, focused, previewSlug, open, openProject, close, reset } = wm;
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuAt, setMenuAt] = useState<ContextMenuState | null>(null);
  const [idle, setIdle] = useState(false);
  const mounted = useRef(false);
  const desktopRef = useRef<HTMLDivElement>(null);
  const toasts = useAnimatedToastStack({ limit: 3 });

  const actions: OsActions = useMemo(
    () => ({
      notify: (input: ToastInput) => {
        toasts.showToast(input);
      },
      openPalette: () => setPaletteOpen(true),
      setSimpleView,
      resetLayout: () => {
        reset({ width: window.innerWidth, height: window.innerHeight });
        toasts.showToast({ title: t('os.toast.reset'), status: 'success', duration: 2200 });
      },
    }),
    // toasts.showToast is stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setSimpleView, reset, t]
  );

  // Windows that open after first paint send a ripple through the wallpaper.
  useEffect(() => {
    const id = window.setTimeout(() => (mounted.current = true), 50);
    return () => window.clearTimeout(id);
  }, []);

  // Re-tile when the viewport crosses a layout tier.
  const tier = tierFor(viewport.width);
  const lastTier = useRef(tier);
  useEffect(() => {
    if (lastTier.current !== tier) {
      lastTier.current = tier;
      reset(viewport);
    }
  }, [tier, viewport, reset]);

  // The desktop takes on the focused app's color.
  useEffect(() => {
    if (!focused) return setWallpaperHue(NEUTRAL_HUE);
    if (focused === 'preview') return setWallpaperHue(findWork(previewSlug)?.hue ?? NEUTRAL_HUE);
    setWallpaperHue(APPS[focused].hue);
  }, [focused, previewSlug]);

  // Deep links: #work, #contact…, and ?open=<slug>.
  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash && HASH_TO_APP[hash]) open(HASH_TO_APP[hash]);
      const slug = new URLSearchParams(window.location.search).get('open');
      if (slug && findWork(slug)) openProject(slug.toLowerCase());
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, [open, openProject]);

  // Welcome toast, once per session.
  useEffect(() => {
    if (!showWelcome) return;
    const id = window.setTimeout(
      () => toasts.showToast({ title: t('os.toast.welcome_t'), description: t('os.toast.welcome_d'), status: 'info', duration: 6500 }),
      900
    );
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showWelcome]);

  // Keyboard: ⌘K / Ctrl+K palette, Esc closes the focused window.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
        return;
      }
      if (e.key === 'Escape' && !paletteOpen && !menuAt && focused) {
        const el = document.activeElement as HTMLElement | null;
        if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return;
        if (el?.closest('[role="menu"]')) return;
        close(focused);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paletteOpen, menuAt, focused, close]);

  // Idle screensaver: after 45s without input, never in the first minute of a first visit.
  useEffect(() => {
    if (reduce) return;
    const loadedAt = performance.now();
    const firstVisit = !localStorage.getItem('jos-visited');
    localStorage.setItem('jos-visited', '1');
    let timer = 0;
    const arm = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (document.hidden) return arm();
        if (firstVisit && performance.now() - loadedAt < FIRST_VISIT_GRACE_MS) return arm();
        setIdle(true);
      }, IDLE_MS);
    };
    const events: (keyof WindowEventMap)[] = ['pointermove', 'pointerdown', 'keydown', 'wheel'];
    events.forEach((ev) => window.addEventListener(ev, arm, { passive: true }));
    arm();
    return () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, arm));
    };
  }, [reduce]);

  const wake = useCallback(() => setIdle(false), []);
  const preview = findWork(previewSlug);
  const animated = !reduce;

  const renderApp = (id: AppId) => {
    const win = wins[id];
    const visible = win.open && !win.minimized;
    switch (id) {
      case 'readme':
        return <ReadmeApp />;
      case 'work':
        return <WorkApp />;
      case 'terminal':
        return <TerminalApp />;
      case 'contact':
        return <ContactApp />;
      case 'resume':
        return <ResumeApp />;
      case 'origin':
        return <OriginApp active={visible && !idle} />;
      case 'preview':
        return <PreviewApp slug={previewSlug} />;
    }
  };

  const windowProps = (id: AppId) => {
    if (id === 'preview' && preview) return { hue: preview.hue, title: preview.title };
    if (id === 'work') return { meta: `${ALL_WORK.length} ${t('os.work.items')}` };
    if (id === 'terminal') return { variant: 'terminal' as const, bodyClassName: 'bg-black/30' };
    if (id === 'resume' || id === 'origin') return { bodyClassName: 'overflow-hidden' };
    return {};
  };

  return (
    <OsContext.Provider value={actions}>
      <div className="os-root fixed inset-0 overflow-hidden os-dotgrid">
        {animated ? (
          <Suspense fallback={null}>
            <Wallpaper />
          </Suspense>
        ) : null}

        <MenuBar />

        <main
          ref={desktopRef}
          aria-label="Desktop"
          className="absolute inset-x-0 bottom-0"
          style={{ top: MENUBAR_H }}
          onPointerMove={(e) => setWallpaperPointer(e.clientX, e.clientY, true)}
          onPointerLeave={() => setWallpaperPointer(-9999, -9999, false)}
          onPointerDown={(e) => {
            if (e.target === e.currentTarget && animated) rippleAt(e.clientX, e.clientY, 1);
          }}
          onContextMenu={(e) => {
            if (e.target !== e.currentTarget) return;
            e.preventDefault();
            setMenuAt({ x: e.clientX, y: e.clientY });
          }}
        >
          <AnimatePresence>
            {(Object.keys(wins) as AppId[])
              .filter((id) => wins[id].open)
              .map((id) => (
                <Window key={id} id={id} rippleOnMount={mounted.current} {...windowProps(id)}>
                  {renderApp(id)}
                </Window>
              ))}
          </AnimatePresence>
        </main>

        <Dock />

        <AnimatedToastStack
          toasts={toasts.toasts}
          onDismiss={toasts.dismissToast}
          onPause={toasts.pause}
          onResume={toasts.resume}
          position="top-right"
          fixed
          className="!top-[52px] z-[1200]"
          classNames={{ surface: 'border border-white/10 !bg-[#141416] !text-os-ink', description: '!text-os-muted' }}
        />

        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

        {menuAt ? (
          <ContextMenu
            at={menuAt}
            onClose={() => setMenuAt(null)}
            items={[
              { label: t('os.menu.search'), hint: '⌘K', run: () => setPaletteOpen(true) },
              { label: t('os.menu.reset'), run: actions.resetLayout },
              { label: t('os.menu.simple'), run: () => setSimpleView(true) },
              { label: t('os.palette.language'), run: () => setLanguage(language === 'en' ? 'sw' : 'en') },
            ]}
          />
        ) : null}

        <AnimatePresence>{idle ? <Screensaver key="saver" onWake={wake} /> : null}</AnimatePresence>
      </div>
    </OsContext.Provider>
  );
}
