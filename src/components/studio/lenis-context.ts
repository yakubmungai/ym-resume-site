import { createContext, useContext } from 'react';
import type Lenis from 'lenis';

/** Lenis instance for the /studio route; null when smooth scroll is inactive (reduced motion). */
export const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

/** Smooth-scrolls to an in-page section, falling back to native scrollIntoView. */
export function useScrollToSection() {
  const lenis = useLenis();
  return (hash: string) => {
    const el = document.querySelector<HTMLElement>(hash);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };
}
