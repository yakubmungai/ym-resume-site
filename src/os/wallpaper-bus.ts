/**
 * Tiny pub/sub between the DOM shell and the WebGL wallpaper, so the shell
 * never imports three.js. Coordinates are CSS pixels from the top-left of
 * the viewport; the shader converts them.
 */
export interface Ripple {
  x: number;
  y: number;
  /** performance.now() / 1000 when it started. */
  start: number;
  strength: number;
}

type Listener = () => void;

const listeners = new Set<Listener>();
const ripples: Ripple[] = [];

export const wallpaperState = {
  hue: '#4285F4',
  pointer: { x: -9999, y: -9999, inside: false },
  ripples,
};

function emit() {
  listeners.forEach((l) => l());
}

export function subscribeWallpaper(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The desktop takes on the focused app's color. */
export function setWallpaperHue(hex: string) {
  if (wallpaperState.hue === hex) return;
  wallpaperState.hue = hex;
  emit();
}

export function setWallpaperPointer(x: number, y: number, inside: boolean) {
  wallpaperState.pointer.x = x;
  wallpaperState.pointer.y = y;
  wallpaperState.pointer.inside = inside;
  emit();
}

/** Send one ripple through the dot grid. Keeps the four most recent. */
export function rippleAt(x: number, y: number, strength = 1) {
  ripples.push({ x, y, start: performance.now() / 1000, strength });
  while (ripples.length > 4) ripples.shift();
  emit();
}
