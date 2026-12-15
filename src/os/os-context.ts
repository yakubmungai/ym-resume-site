import { createContext, useContext } from 'react';
import type { ToastInput } from '../components/motion/animated-toast-stack';

/** Shell-level actions any app can call. */
export interface OsActions {
  notify: (toast: ToastInput) => void;
  openPalette: () => void;
  /** Leave the desktop for the plain home page. */
  goHome: () => void;
  resetLayout: () => void;
}

export const OsContext = createContext<OsActions | null>(null);

export function useOs() {
  const ctx = useContext(OsContext);
  if (!ctx) throw new Error('useOs must be used inside the jacob/os shell');
  return ctx;
}

const NOOP_ACTIONS: OsActions = {
  notify: () => {},
  openPalette: () => {},
  goHome: () => {},
  resetLayout: () => {},
};

/** Like useOs, but safe outside the shell (the mobile view). */
export function useOsOptional(): OsActions {
  return useContext(OsContext) ?? NOOP_ACTIONS;
}
