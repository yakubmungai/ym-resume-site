import { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'motion/react';
import { cn } from '../../lib/utils';

/** Site-wide signature easing, reused for studio consistency. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** The studio's single pop color — the portfolio's accent blue (sibling sites).
    Keep in sync with --color-pop in index.css. */
export const POP = '#4285F4';

export const isMobileViewport = () =>
  typeof window !== 'undefined' && window.innerWidth < 768;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Line-mask text reveal: content rises out of an overflow-hidden clip.
 * Bottom padding + negative margin keep descenders (g, y, j) unclipped.
 *
 * Visibility is observed on the OUTER span (never clipped) — observing the
 * translated inner span deadlocks: fully clipped elements have an empty
 * intersection rect and never report as in-view. Margin is vertical-only so
 * narrow elements near the left edge aren't excluded by a shrunken root.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-8% 0px' });

  return (
    <span
      ref={ref}
      className={cn('inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]', className)}
    >
      <motion.span
        className="inline-block will-change-transform"
        initial={{ y: '110%' }}
        animate={{ y: inView ? '0%' : '110%' }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface SectionHeadProps {
  index: string;
  label: string;
}

/** Numbered editorial section header: (01) LABEL ————— */
export function SectionHead({ index, label }: SectionHeadProps) {
  return (
    <div className="flex items-end gap-4 md:gap-6 mb-12 md:mb-20">
      <Reveal>
        <span className="font-display text-xs md:text-sm text-pop tracking-widest">({index})</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display font-bold uppercase tracking-tight leading-[0.9] text-4xl md:text-6xl">{label}</h2>
      </Reveal>
      <div className="flex-grow h-px bg-white/10 mb-2 md:mb-3" />
    </div>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Magnetic hover: element leans toward the cursor. Desktop only.
 * Bounds are measured once on mouseenter (no layout reads during the animation).
 */
export function Magnetic({ children, className, strength = 0.25 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rect = useRef<DOMRect | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  const enabled = !isMobileViewport();

  return (
    <motion.div
      ref={ref}
      className={cn('inline-block', className)}
      style={enabled ? { x: sx, y: sy } : undefined}
      onMouseEnter={() => {
        if (enabled && ref.current) rect.current = ref.current.getBoundingClientRect();
      }}
      onMouseMove={(e) => {
        if (!enabled || !rect.current) return;
        const r = rect.current;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
        rect.current = null;
      }}
    >
      {children}
    </motion.div>
  );
}
