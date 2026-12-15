import { useEffect, useState } from 'react';

/** Below this width there is no window manager: stacked cards instead. */
export const MOBILE_MAX = 768;
/** At or above this width the full overview layout is tiled on load. */
export const DESKTOP_MIN = 1280;

export const MENUBAR_H = 40;
/** Space kept clear at the bottom of the desktop for the dock. */
export const DOCK_RESERVE = 96;

/** Signature entrance easing used across the site. */
export const EASE = [0.16, 1, 0.3, 1] as const;

export type Tier = 'mobile' | 'tablet' | 'desktop';

export function tierFor(width: number): Tier {
  if (width < MOBILE_MAX) return 'mobile';
  if (width < DESKTOP_MIN) return 'tablet';
  return 'desktop';
}

function readViewport() {
  if (typeof window === 'undefined') return { width: DESKTOP_MIN, height: 800 };
  return { width: window.innerWidth, height: window.innerHeight };
}

/** Live viewport size, throttled to one update per animation frame. */
export function useViewport() {
  const [size, setSize] = useState(readViewport);
  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setSize(readViewport()));
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, []);
  return size;
}

/** Hex color to an rgba() string, for tints built from an app's hue. */
export function tint(hex: string, alpha: number) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
