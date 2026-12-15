import { useRef, type ComponentType, type CSSProperties, type JSX, type ReactNode, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';
import { Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';
import { APPS, type AppId } from './apps';
import { tint } from './flags';
import { useWindows } from './WindowManager';

const BASE = 44;
const PEAK = 64;
const REACH = 130;

type IconLike = ComponentType<{ size?: number; strokeWidth?: number }>;

function useMagnify(mouseX: MotionValue<number>, ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !enabled) return Infinity;
    return x - (r.left + r.width / 2);
  });
  const target = useTransform(distance, [-REACH, 0, REACH], [BASE, PEAK, BASE], { clamp: true });
  return useSpring(target, { mass: 0.12, stiffness: 170, damping: 14 });
}

interface TileProps {
  mouseX: MotionValue<number>;
  magnify: boolean;
  label: string;
  icon: IconLike;
  hue: string;
  running?: boolean;
  dockId?: string;
}

function TileInner({ mouseX, magnify, label, icon: Icon, hue, running, dockId, as }: TileProps & { as: (props: { children: ReactNode; className: string; style: CSSProperties; refEl: RefObject<HTMLElement | null> }) => JSX.Element }) {
  const ref = useRef<HTMLElement | null>(null);
  const size = useMagnify(mouseX, ref, magnify);
  const neutral = hue.toUpperCase() === '#EDEDED';
  return (
    <motion.div style={{ width: size, height: size }} className="group/tile relative flex shrink-0 items-end" data-dock-id={dockId}>
      {as({
        refEl: ref,
        className:
          'grid h-full w-full place-items-center rounded-[12px] border border-white/[0.09] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-system',
        style: { backgroundColor: neutral ? '#18181B' : tint(hue, 0.13), color: neutral ? '#D4D4D8' : hue },
        children: (
          <>
            <span aria-hidden="true" className="grid place-items-center">
              <Icon size={19} strokeWidth={1.75} />
            </span>
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#141416] px-2 py-1 text-[11px] text-os-ink opacity-0 shadow-lg transition-opacity group-hover/tile:opacity-100 group-focus-within/tile:opacity-100">
              {label}
            </span>
          </>
        ),
      })}
      {running ? <span aria-hidden="true" className="absolute -bottom-[7px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-os-ink/80" /> : null}
    </motion.div>
  );
}

function StudioGlyph(_: { size?: number; strokeWidth?: number }) {
  return <span className="font-os-mono text-[13px] font-semibold">j.</span>;
}

export function Dock() {
  const { t } = useLanguage();
  const { wins, open, focus, focused } = useWindows();
  const reduce = useReducedMotion();
  const mouseX = useMotionValue(Infinity);
  const magnify = !reduce;

  const apps: AppId[] = ['work', 'readme', 'terminal', 'origin', 'resume', 'contact'];

  const activate = (id: AppId) => {
    const w = wins[id];
    if (w.open && !w.minimized && focused !== id) focus(id);
    else open(id);
  };

  return (
    <nav
      aria-label="Dock"
      onPointerMove={(e) => mouseX.set(e.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
      className="fixed bottom-4 left-1/2 z-[900] flex -translate-x-1/2 items-end gap-2.5 rounded-[20px] border border-white/[0.09] bg-[#141416]/80 px-2.5 py-2 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
    >
      {apps.map((id) => (
        <TileInner
          key={id}
          mouseX={mouseX}
          magnify={magnify}
          label={t(APPS[id].titleKey)}
          icon={APPS[id].icon}
          hue={APPS[id].hue}
          running={wins[id].open}
          dockId={id}
          as={({ children, className, style, refEl }) => (
            <button
              ref={refEl as RefObject<HTMLButtonElement>}
              type="button"
              aria-label={t(APPS[id].titleKey)}
              onClick={() => activate(id)}
              className={className}
              style={style}
            >
              {children}
            </button>
          )}
        />
      ))}
      <span aria-hidden="true" className="mx-0.5 h-10 w-px self-center bg-white/10" />
      {[
        { label: t('os.menu.github'), href: PERSONAL_INFO.links.github, icon: Github },
        { label: t('os.menu.linkedin'), href: PERSONAL_INFO.links.linkedin, icon: Linkedin },
      ].map((l) => (
        <TileInner
          key={l.label}
          mouseX={mouseX}
          magnify={magnify}
          label={l.label}
          icon={l.icon}
          hue="#EDEDED"
          as={({ children, className, style, refEl }) => (
            <a
              ref={refEl as RefObject<HTMLAnchorElement>}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              className={className}
              style={style}
            >
              {children}
            </a>
          )}
        />
      ))}
      <TileInner
        mouseX={mouseX}
        magnify={magnify}
        label={t('os.menu.studio')}
        icon={StudioGlyph}
        hue="#8B7CF6"
        as={({ children, className, style, refEl }) => (
          <Link to="/studio" ref={refEl as RefObject<HTMLAnchorElement>} aria-label={t('os.menu.studio')} className={cn(className)} style={style}>
            {children}
          </Link>
        )}
      />
    </nav>
  );
}
