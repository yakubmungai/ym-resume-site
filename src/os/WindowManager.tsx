import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { APP_ORDER, APPS, findWork, type AppId } from './apps';
import { DOCK_RESERVE, MENUBAR_H, tierFor, type Tier } from './flags';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Win extends Rect {
  id: AppId;
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  z: number;
  /** Rect to return to when un-maximizing. */
  restore: Rect | null;
}

interface State {
  wins: Record<AppId, Win>;
  focused: AppId | null;
  zTop: number;
  previewSlug: string | null;
  viewport: { width: number; height: number };
}

type Action =
  | { type: 'open'; id: AppId }
  | { type: 'close'; id: AppId }
  | { type: 'focus'; id: AppId }
  | { type: 'minimize'; id: AppId }
  | { type: 'toggleMax'; id: AppId }
  | { type: 'move'; id: AppId; x: number; y: number }
  | { type: 'resize'; id: AppId; w: number; h: number }
  | { type: 'openProject'; slug: string }
  | { type: 'reset'; viewport: { width: number; height: number } };

const MARGIN = 24;
const GAP = 20;

/** The desktop area windows live in: below the menu bar, above the dock. */
export function desktopArea(viewport: { width: number; height: number }) {
  const w = Math.max(320, viewport.width - MARGIN * 2);
  const h = Math.max(320, viewport.height - MENUBAR_H - DOCK_RESERVE - MARGIN);
  return { x: MARGIN, y: MARGIN, w, h };
}

/**
 * The overview layout: everything a recruiter needs is already open and
 * tiled. Desktop tiles six windows; tablet opens README and Work side by side.
 */
export function overviewLayout(viewport: { width: number; height: number }, tier: Tier): Record<AppId, Rect & { open: boolean }> {
  const area = desktopArea(viewport);
  const centered = (w: number, h: number): Rect => ({
    x: Math.round(area.x + (area.w - w) / 2),
    y: Math.round(area.y + Math.max(0, (area.h - h) / 2)),
    w,
    h,
  });
  const resumeRect = centered(Math.min(760, area.w), area.h);

  if (tier !== 'desktop') {
    const colL = Math.round((area.w - GAP) * 0.46);
    const colR = area.w - GAP - colL;
    const half = Math.round((area.h - GAP) / 2);
    return {
      readme: { x: area.x, y: area.y, w: colL, h: area.h, open: true },
      work: { x: area.x + colL + GAP, y: area.y, w: colR, h: area.h, open: true },
      terminal: { ...centered(Math.min(560, area.w), Math.min(320, area.h)), open: false },
      contact: { ...centered(Math.min(380, area.w), Math.min(240, area.h)), open: false },
      origin: { x: area.x + colL + GAP, y: area.y + half + GAP, w: colR, h: half, open: false },
      resume: { ...resumeRect, open: false },
      preview: { ...centered(Math.min(560, area.w), Math.min(520, area.h)), open: false },
    };
  }

  const colL = Math.round((area.w - GAP) * 0.42);
  const colR = area.w - GAP - colL;
  // README must fit its résumé buttons without scrolling; the terminal gives way.
  const topL = Math.min(area.h - GAP - 190, Math.max(Math.round((area.h - GAP) * 0.6), 460));
  const botL = area.h - GAP - topL;
  const topR = Math.round((area.h - GAP) * 0.6);
  const botR = area.h - GAP - topR;
  const xR = area.x + colL + GAP;
  const contactW = Math.round((colR - GAP) * 0.48);
  const originW = colR - GAP - contactW;
  const previewW = Math.min(600, colR - 48);
  const previewH = Math.min(560, area.h - 40);

  return {
    readme: { x: area.x, y: area.y, w: colL, h: topL, open: true },
    terminal: { x: area.x, y: area.y + topL + GAP, w: colL, h: botL, open: true },
    work: { x: xR, y: area.y, w: colR, h: topR, open: true },
    contact: { x: xR, y: area.y + topR + GAP, w: contactW, h: botR, open: true },
    origin: { x: xR + contactW + GAP, y: area.y + topR + GAP, w: originW, h: botR, open: true },
    resume: { ...resumeRect, open: false },
    preview: { x: xR + colR - previewW - 24, y: area.y + 24, w: previewW, h: previewH, open: false },
  };
}

function build(viewport: { width: number; height: number }, previous?: State): State {
  const layout = overviewLayout(viewport, tierFor(viewport.width));
  // Stacking order on first paint: README on top so the name is never covered.
  const stack: AppId[] = ['origin', 'contact', 'terminal', 'work', 'preview', 'resume', 'readme'];
  const wins = {} as Record<AppId, Win>;
  APP_ORDER.forEach((id) => {
    const r = layout[id];
    wins[id] = {
      id,
      x: r.x,
      y: r.y,
      w: r.w,
      h: r.h,
      open: id === 'preview' && previous?.previewSlug ? false : r.open,
      minimized: false,
      maximized: false,
      z: stack.indexOf(id) + 1,
      restore: null,
    };
  });
  return {
    wins,
    focused: 'readme',
    zTop: stack.length,
    previewSlug: previous?.previewSlug ?? null,
    viewport,
  };
}

function clampRect(r: Rect, viewport: { width: number; height: number }, id: AppId): Rect {
  const area = desktopArea(viewport);
  const min = APPS[id].min;
  const w = Math.max(Math.min(r.w, area.w + MARGIN), Math.min(min.w, area.w));
  const h = Math.max(Math.min(r.h, area.h + MARGIN), Math.min(min.h, area.h));
  return { x: r.x, y: r.y, w, h };
}

function raise(state: State, id: AppId): State {
  if (state.focused === id && state.wins[id].z === state.zTop) return state;
  const zTop = state.zTop + 1;
  return { ...state, zTop, focused: id, wins: { ...state.wins, [id]: { ...state.wins[id], z: zTop } } };
}

function topmostOpen(wins: Record<AppId, Win>, except?: AppId): AppId | null {
  let best: Win | null = null;
  for (const id of APP_ORDER) {
    const w = wins[id];
    if (id === except || !w.open || w.minimized) continue;
    if (!best || w.z > best.z) best = w;
  }
  return best ? best.id : null;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'open': {
      const win = state.wins[action.id];
      const next = { ...state, wins: { ...state.wins, [action.id]: { ...win, open: true, minimized: false } } };
      return raise(next, action.id);
    }
    case 'openProject': {
      if (!findWork(action.slug)) return state;
      const win = state.wins.preview;
      const next = {
        ...state,
        previewSlug: action.slug,
        wins: { ...state.wins, preview: { ...win, open: true, minimized: false } },
      };
      return raise(next, 'preview');
    }
    case 'close': {
      const wins = { ...state.wins, [action.id]: { ...state.wins[action.id], open: false, maximized: false } };
      return { ...state, wins, focused: state.focused === action.id ? topmostOpen(wins) : state.focused };
    }
    case 'minimize': {
      const wins = { ...state.wins, [action.id]: { ...state.wins[action.id], minimized: true } };
      return { ...state, wins, focused: state.focused === action.id ? topmostOpen(wins, action.id) : state.focused };
    }
    case 'focus':
      return raise(state, action.id);
    case 'toggleMax': {
      const win = state.wins[action.id];
      const area = desktopArea(state.viewport);
      const nextWin: Win = win.maximized
        ? { ...win, ...(win.restore ?? win), maximized: false, restore: null }
        : { ...win, x: area.x, y: area.y, w: area.w, h: area.h, maximized: true, restore: { x: win.x, y: win.y, w: win.w, h: win.h } };
      return raise({ ...state, wins: { ...state.wins, [action.id]: nextWin } }, action.id);
    }
    case 'move': {
      const win = state.wins[action.id];
      return { ...state, wins: { ...state.wins, [action.id]: { ...win, x: action.x, y: action.y, maximized: false } } };
    }
    case 'resize': {
      const win = state.wins[action.id];
      const r = clampRect({ x: win.x, y: win.y, w: action.w, h: action.h }, state.viewport, action.id);
      return { ...state, wins: { ...state.wins, [action.id]: { ...win, w: r.w, h: r.h, maximized: false } } };
    }
    case 'reset':
      return build(action.viewport, state);
    default:
      return state;
  }
}

interface WindowManagerValue {
  wins: Record<AppId, Win>;
  focused: AppId | null;
  previewSlug: string | null;
  open: (id: AppId) => void;
  close: (id: AppId) => void;
  focus: (id: AppId) => void;
  minimize: (id: AppId) => void;
  toggleMax: (id: AppId) => void;
  move: (id: AppId, x: number, y: number) => void;
  resize: (id: AppId, w: number, h: number) => void;
  openProject: (slug: string) => void;
  reset: (viewport: { width: number; height: number }) => void;
}

const WindowManagerContext = createContext<WindowManagerValue | null>(null);

export function WindowManagerProvider({ viewport, children }: { viewport: { width: number; height: number }; children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, viewport, (v) => build(v));

  const open = useCallback((id: AppId) => dispatch({ type: 'open', id }), []);
  const close = useCallback((id: AppId) => dispatch({ type: 'close', id }), []);
  const focus = useCallback((id: AppId) => dispatch({ type: 'focus', id }), []);
  const minimize = useCallback((id: AppId) => dispatch({ type: 'minimize', id }), []);
  const toggleMax = useCallback((id: AppId) => dispatch({ type: 'toggleMax', id }), []);
  const move = useCallback((id: AppId, x: number, y: number) => dispatch({ type: 'move', id, x, y }), []);
  const resize = useCallback((id: AppId, w: number, h: number) => dispatch({ type: 'resize', id, w, h }), []);
  const openProject = useCallback((slug: string) => dispatch({ type: 'openProject', slug }), []);
  const reset = useCallback((v: { width: number; height: number }) => dispatch({ type: 'reset', viewport: v }), []);

  const value = useMemo(
    () => ({
      wins: state.wins,
      focused: state.focused,
      previewSlug: state.previewSlug,
      open,
      close,
      focus,
      minimize,
      toggleMax,
      move,
      resize,
      openProject,
      reset,
    }),
    [state.wins, state.focused, state.previewSlug, open, close, focus, minimize, toggleMax, move, resize, openProject, reset]
  );

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>;
}

export function useWindows() {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) throw new Error('useWindows must be used inside <WindowManagerProvider>');
  return ctx;
}
