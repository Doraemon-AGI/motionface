import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 金粒波浪 · 复刻 01
 * 1920x1080 / 30fps / 120 frames (4s seamless loop)
 *
 * Pure procedural SVG: a dense golden grain sheet whose upper boundary is a
 * softly undulating ridge. Grains are pre-sampled from the measured depth
 * density profile and shimmer with integer harmonics of the 4s loop so that
 * frame 120 matches frame 0 exactly.
 */

const WIDTH = 1920;
const HEIGHT = 1080;
const LOOP = 120;
const TWO_PI = Math.PI * 2;
const PARTICLE_COUNT = 168000;

// Mean ridge silhouette sampled every 80px across the frame.
const RIM_X = [
  0, 80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120,
  1200, 1280, 1360, 1440, 1520, 1600, 1680, 1760, 1840, 1920,
];
const RIM_Y = [
  453, 418, 393, 374, 358, 322, 254, 170, 120, 110, 120, 131, 146, 170,
  210, 257, 295, 340, 382, 426, 457, 495, 529, 550, 570,
];

// Catmull-Rom interpolation of the ridge curve (uniform 80px spacing).
const rimAt = (x: number): number => {
  const clamped = Math.max(0, Math.min(WIDTH, x));
  const seg = Math.min(RIM_X.length - 2, Math.floor(clamped / 80));
  const t = (clamped - RIM_X[seg]) / 80;
  const p0 = RIM_Y[Math.max(0, seg - 1)];
  const p1 = RIM_Y[seg];
  const p2 = RIM_Y[seg + 1];
  const p3 = RIM_Y[Math.min(RIM_Y.length - 1, seg + 2)];
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
};

// Single-harmonic traveling wave along the ridge (phase fitted to reference).
const rimWave = (x: number, frame: number): number =>
  11.5 * Math.cos((TWO_PI * frame) / LOOP - 1.57 + 0.0064 * x);

// Depth density profile (grains per px^2) below the ridge.
const DENSITY_KNOTS: Array<[number, number]> = [
  [0, 0.015],
  [14, 0.195],
  [45, 0.240],
  [85, 0.190],
  [130, 0.118],
  [200, 0.078],
  [280, 0.068],
  [360, 0.068],
  [390, 0.042],
  [420, 0.018],
  [460, 0.032],
  [540, 0.024],
  [610, 0.006],
  [660, 0],
];

const DEPTH_MAX = 660;
const CDF = (() => {
  const table = new Float64Array(DEPTH_MAX + 1);
  let acc = 0;
  let k = 0;
  for (let d = 0; d <= DEPTH_MAX; d++) {
    while (k < DENSITY_KNOTS.length - 2 && d > DENSITY_KNOTS[k + 1][0]) k++;
    const [d0, v0] = DENSITY_KNOTS[k];
    const [d1, v1] = DENSITY_KNOTS[k + 1];
    const f = d1 === d0 ? 0 : (d - d0) / (d1 - d0);
    acc += Math.max(0, v0 + (v1 - v0) * f);
    table[d] = acc;
  }
  const total = table[DEPTH_MAX];
  for (let d = 0; d <= DEPTH_MAX; d++) table[d] /= total;
  return table;
})();

const sampleDepth = (u: number): number => {
  let lo = 0;
  let hi = DEPTH_MAX;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (CDF[mid] < u) lo = mid + 1;
    else hi = mid;
  }
  return lo;
};

// Deterministic PRNG (mulberry32) — identical output on every render.
const makeRandom = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

interface Grain {
  x: number;
  d: number;
  energy: number;
  hero: boolean;
  harmonic: number;
  phase: number;
  jx: number;
  jy: number;
  jpx: number;
  jpy: number;
}

const GRAINS: Grain[] = (() => {
  const rand = makeRandom(0x6f0d1a71);
  const out: Grain[] = new Array(PARTICLE_COUNT);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const d = sampleDepth(rand());
    const edgeFade = Math.min(1, d / 12);
    // Brightness falls off smoothly with depth; near-rim grains are hot.
    // Hot grains concentrated in the first ~70px below the ridge.
    const crest = d < 90 ? 0.34 * (1 - d / 90) : 0;
    const base =
      (1.02 - d / 620 + crest) *
      (0.74 + rand() * 0.44) *
      (0.55 + 0.45 * edgeFade);
    const harmonic = 3 + Math.floor(rand() * 6); // 3..8 cycles per loop
    out[i] = {
      x: -12 + rand() * (WIDTH + 24),
      d,
      energy: Math.max(0.04, Math.min(1, base)),
      hero: d > 35 && d < 460 && rand() < 0.035,
      harmonic,
      phase: rand() * TWO_PI,
      jx: 0.5 + rand() * 2.3,
      jy: 0.5 + rand() * 2.3,
      jpx: rand() * TWO_PI,
      jpy: rand() * TWO_PI,
    };
  }
  return out;
})();

// Luminance tiers, from dim bronze dust to nearly white-hot gold.
const TIERS = [
  {color: '#5c4728', width: 1.2},
  {color: '#7e5f33', width: 1.3},
  {color: '#9f7a42', width: 1.5},
  {color: '#be9855', width: 1.7},
  {color: '#d9b46b', width: 1.9},
  {color: '#ebcd85', width: 2.1},
  {color: '#f8e2ab', width: 2.3},
  {color: '#fff4d4', width: 2.5},
  {color: '#ffefc0', width: 2.7}, // sparse hot glints in the interior
];

const RIM_GLOW_PATH = (() => {
  const pts: string[] = [];
  for (let x = -40; x <= WIDTH + 40; x += 40) {
    pts.push(`${x === -40 ? 'M' : 'L'}${x} ${(rimAt(x) + 16).toFixed(1)}`);
  }
  return pts.join(' ');
})();

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = ((frame % LOOP) + LOOP) % LOOP;
  const waveAngle = (TWO_PI * t) / LOOP;

  const {paths, glowPath} = useMemo(() => {
    const buckets: string[][] = TIERS.map(() => []);
    for (let i = 0; i < GRAINS.length; i++) {
      const g = GRAINS[i];
      const tw = 0.5 + 0.5 * Math.sin(waveAngle * g.harmonic + g.phase);
      const e = g.energy * (0.42 + 0.58 * tw * tw);
      const tier = g.hero && tw > 0.62
        ? TIERS.length - 1
        : Math.min(TIERS.length - 2, Math.floor(e * 8.4));
      const x = g.x + g.jx * Math.sin(waveAngle * 2 + g.jpx);
      const y =
        rimAt(g.x) +
        g.d +
        rimWave(g.x, t) * Math.exp(-g.d / 520) +
        g.jy * Math.cos(waveAngle * 3 + g.jpy);
      if (y < -4 || y > HEIGHT + 4 || x < -4 || x > WIDTH + 4) continue;
      buckets[tier].push(`M${x.toFixed(1)} ${y.toFixed(1)}h.01`);
    }

    const pts: string[] = [];
    for (let x = -40; x <= WIDTH + 40; x += 40) {
      pts.push(
        `${x === -40 ? 'M' : 'L'}${x} ${(rimAt(x) + 16 + rimWave(x, t)).toFixed(1)}`,
      );
    }

    return {paths: buckets.map((b) => b.join('')), glowPath: pts.join(' ')};
  }, [waveAngle, t]);

  return (
    <AbsoluteFill style={{backgroundColor: '#000000'}}>
      <svg
        width={WIDTH}
        height={HEIGHT}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        style={{display: 'block'}}
      >
        <defs>
          <filter id="rim-haze" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>

        {/* Subtle warm haze concentrated along the dense crest */}
        <path
          d={glowPath || RIM_GLOW_PATH}
          fill="none"
          stroke="#b88a3e"
          strokeWidth={44}
          strokeLinecap="round"
          opacity={0.11}
          filter="url(#rim-haze)"
        />

        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={TIERS[i].color}
            strokeWidth={TIERS[i].width}
            strokeLinecap="round"
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
