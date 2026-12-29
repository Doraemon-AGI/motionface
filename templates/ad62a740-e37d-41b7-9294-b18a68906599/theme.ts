export const WIDTH = 1080;
export const HEIGHT = 1440;
export const FPS = 30;
export const DURATION = 120;

export const PANEL_H = 608;
export const HEADER_H = 72;
export const DIVIDER_H = 56;

export const C = {
  chrome: '#0f1419',
  divider: '#141f18',
  limeText: '#c9f566',
  white: '#f1f5f3',
  muted: '#b9c3c0',
  dim: '#8d9484',
  lime: '#9cff2e',
  limeHot: '#d9ff4a',
  limeDeep: '#4ce81c',
  cyan: '#38e8ff',
  magenta: '#ff2bd6',
  blue: '#5b8cff',
  yellow: '#f7f768',
  orange: '#ff8a3d',
  purple: '#7b4dff',
};

export const clamp = (v: number, lo = 0, hi = 1): number =>
  Math.min(hi, Math.max(lo, v));

export const ramp = (f: number, start: number, end: number): number =>
  clamp((f - start) / (end - start));

export const easeOut = (t: number): number => 1 - Math.pow(1 - clamp(t), 3);
export const easeIn = (t: number): number => Math.pow(clamp(t), 3);
export const easeInOut = (t: number): number => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

/** Deterministic pseudo-random in [0,1). */
export const hash = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

export const CONFETTI_COLORS = [
  C.magenta,
  C.cyan,
  C.yellow,
  C.lime,
  C.blue,
  '#66ff8a',
  '#ff60a8',
];
