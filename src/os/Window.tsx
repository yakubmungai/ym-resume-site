import { useEffect, useId, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { animate, motion, useDragControls, useMotionValue, useReducedMotion } from 'motion/react';
import { BorderBeam } from 'border-beam';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';
import { APPS, type AppId } from './apps';
import { EASE, MENUBAR_H, tint } from './flags';
import { rippleAt } from './wallpaper-bus';
import { useWindows } from './WindowManager';

const SPRING = { type: 'spring', stiffness: 420, damping: 42, mass: 0.7 } as const;

/** Beam palette that sits closest to an app's hue. */
function beamVariant(hue: string): 'ocean' | 'sunset' | 'colorful' | 'mono' {
  const h = hue.toUpperCase();
  if (h === '#F97362' || h === '#F5A524') return 'sunset';
  if (h === '#8B7CF6' || h === '#4285F4') return 'ocean';
  if (h === '#2DD4BF' || h === '#3DD68C') return 'colorful';
  return 'mono';
}

/** Center of the dock icon for an app, in viewport pixels (genie target). */
function dockTarget(id: AppId) {
  const el = document.querySelector<HTMLElement>(`[data-dock-id="${id}"]`);
  if (!el) return { x: window.innerWidth / 2, y: window.innerHeight - 40 };
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

interface WindowProps {
  id: AppId;
  /** Overrides the registry hue (the preview window takes its project's). */
  hue?: string;
  /** Overrides the registry title. */
  title?: string;
  /** Small text on the right of the title bar. */
  meta?: ReactNode;
  /** Send a ripple through the wallpaper when this window appears. */
  rippleOnMount?: boolean;
  /** Dark terminal body instead of the window surface. */
  variant?: 'default' | 'terminal';
  children: ReactNode;
  bodyClassName?: string;
}

export function Window({ id, hue, title, meta, rippleOnMount, variant = 'default', children, bodyClassName }: WindowProps) {
  const { wins, focused, focus, close, minimize, toggleMax, move, resize } = useWindows();
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const win = wins[id];
  const app = APPS[id];
  const color = hue ?? app.hue;
  const isFocused = focused === id;
  const titleId = useId();
  const controls = useDragControls();

  const x = useMotionValue(win.x);
  const y = useMotionValue(win.y);
  const w = useMotionValue(win.w);
  const h = useMotionValue(win.h);
  const resizing = useRef(false);

  // Follow layout changes (reset, maximize) with a spring; drags write
  // straight to the motion values and land here as no-ops.
  useEffect(() => {
    if (Math.abs(x.get() - win.x) > 0.5) reduce ? x.set(win.x) : animate(x, win.x, SPRING);
    if (Math.abs(y.get() - win.y) > 0.5) reduce ? y.set(win.y) : animate(y, win.y, SPRING);
  }, [win.x, win.y, x, y, reduce]);

  useEffect(() => {
    if (resizing.current) return;
    if (Math.abs(w.get() - win.w) > 0.5) reduce ? w.set(win.w) : animate(w, win.w, SPRING);
    if (Math.abs(h.get() - win.h) > 0.5) reduce ? h.set(win.h) : animate(h, win.h, SPRING);
  }, [win.w, win.h, w, h, reduce]);

  useEffect(() => {
    if (!rippleOnMount || reduce) return;
    rippleAt(win.x + win.w / 2, MENUBAR_H + win.y + win.h / 2, 0.55);
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startResize = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    focus(id);
    resizing.current = true;
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = w.get();
    const startH = h.get();
    const onMove = (ev: PointerEvent) => {
      w.set(Math.max(app.min.w, startW + ev.clientX - startX));
      h.set(Math.max(app.min.h, startH + ev.clientY - startY));
    };
    const onUp = () => {
      resizing.current = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      resize(id, w.get(), h.get());
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const genie = (() => {
    if (!win.minimized) return null;
    const target = dockTarget(id);
    return {
      x: target.x - (win.x + win.w / 2),
      y: target.y - (MENUBAR_H + win.y + win.h / 2),
    };
  })();

  const ink = variant === 'terminal' ? 'bg-black/95' : 'bg-os-window/[0.94]';

  return (
    <motion.section
      aria-labelledby={titleId}
      aria-hidden={win.minimized || undefined}
      data-window={id}
      drag
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        left: -win.w + 140,
        right: window.innerWidth - 140,
        top: 0,
        bottom: window.innerHeight - MENUBAR_H - 80,
      }}
      onDragEnd={() => move(id, Math.round(x.get()), Math.round(y.get()))}
      onPointerDownCapture={() => focus(id)}
      style={{ x, y, width: w, height: h, zIndex: win.z }}
      className={cn('absolute left-0 top-0', win.minimized && 'pointer-events-none')}
    >
      <motion.div
        className="h-full w-full"
        style={{ transformOrigin: '50% 100%' }}
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10, filter: 'blur(6px)' }}
        animate={
          genie
            ? { opacity: 0, x: genie.x, y: genie.y, scaleX: 0.12, scaleY: 0.04, filter: 'blur(2px)' }
            : { opacity: 1, x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, filter: 'blur(0px)' }
        }
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6, filter: 'blur(6px)' }}
        transition={
          reduce
            ? { duration: 0.12 }
            : genie
              ? { duration: 0.38, ease: [0.55, 0, 0.75, 0.2] }
              : { duration: 0.42, ease: EASE }
        }
      >
        <BorderBeam
          active={isFocused && !reduce}
          size="md"
          colorVariant={beamVariant(color)}
          theme="dark"
          strength={0.55}
          duration={3.2}
          className="h-full w-full"
        >
          <div
            className={cn(
              'flex h-full w-full flex-col overflow-hidden rounded-xl border backdrop-blur-xl',
              ink,
              isFocused ? 'border-white/[0.13]' : 'border-white/[0.07]'
            )}
            style={{
              boxShadow: isFocused
                ? `0 30px 80px rgba(0,0,0,0.55), 0 0 0 1px ${tint(color, 0.18)}, 0 0 48px ${tint(color, 0.1)}`
                : '0 20px 50px rgba(0,0,0,0.45)',
            }}
          >
            <div
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest('button')) return;
                controls.start(e);
              }}
              onDoubleClick={() => toggleMax(id)}
              className="group/title flex h-9 shrink-0 cursor-grab select-none items-center gap-2 border-b border-white/[0.06] px-3 active:cursor-grabbing"
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={t('os.window.close')}
                  onClick={() => close(id)}
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#3F3F46] transition-colors group-hover/title:bg-[#F97362] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-system"
                />
                <button
                  type="button"
                  aria-label={t('os.window.minimize')}
                  onClick={() => minimize(id)}
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#3F3F46] transition-colors group-hover/title:bg-[#F5A524] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-system"
                />
                <button
                  type="button"
                  aria-label={win.maximized ? t('os.window.restore') : t('os.window.maximize')}
                  onClick={() => toggleMax(id)}
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#3F3F46] transition-colors group-hover/title:bg-[#3DD68C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-system"
                />
              </div>
              <span
                aria-hidden="true"
                className="ml-2 h-2 w-2 rounded-[3px]"
                style={{ backgroundColor: color, opacity: isFocused ? 1 : 0.5 }}
              />
              <h2 id={titleId} className={cn('truncate text-[12px] font-medium', isFocused ? 'text-os-ink' : 'text-os-muted')}>
                {title ?? t(app.titleKey)}
              </h2>
              {meta ? <span className="ml-auto truncate font-os-mono text-[11px] text-os-subtle">{meta}</span> : null}
            </div>
            <div className={cn('os-scroll relative min-h-0 flex-1 overflow-auto', bodyClassName)}>{children}</div>
          </div>
        </BorderBeam>
        <div
          aria-hidden="true"
          title={t('os.window.resize')}
          onPointerDown={startResize}
          className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize"
        />
      </motion.div>
    </motion.section>
  );
}
