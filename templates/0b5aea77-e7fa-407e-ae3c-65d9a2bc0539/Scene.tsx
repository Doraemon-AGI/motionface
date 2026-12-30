import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 星尘漂浮粒子背景
 * 1920×1080 / 30fps / 180 frames (6.0s)
 *
 * Deep-space dark navy canvas with a subtle off-center nebula gradient,
 * soft-halo hero stardust particles, and fine drifting micro-stars.
 */

interface HeroStar {
  x: number;
  y: number;
  r: number;
  halo: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
}

const HERO_STARS: HeroStar[] = [
  {x: 628, y: 124, r: 3.6, halo: 24, vx: 0.16, vy: -0.09, phase: 0.4, speed: 0.06},
  {x: 1032, y: 312, r: 3.3, halo: 21, vx: 0.14, vy: -0.11, phase: 1.3, speed: 0.05},
  {x: 974, y: 338, r: 2.8, halo: 18, vx: 0.12, vy: -0.08, phase: 2.1, speed: 0.07},
  {x: 1262, y: 392, r: 3.2, halo: 22, vx: 0.18, vy: -0.07, phase: 0.9, speed: 0.05},
  {x: 1312, y: 416, r: 3.5, halo: 25, vx: 0.15, vy: -0.1, phase: 2.8, speed: 0.06},
  {x: 1348, y: 422, r: 2.3, halo: 14, vx: 0.17, vy: -0.09, phase: 1.7, speed: 0.08},
  {x: 1246, y: 492, r: 3.1, halo: 20, vx: 0.13, vy: -0.12, phase: 3.4, speed: 0.05},
  {x: 1648, y: 374, r: 3.6, halo: 25, vx: 0.19, vy: -0.08, phase: 0.7, speed: 0.06},
  {x: 279, y: 552, r: 2.9, halo: 20, vx: 0.14, vy: -0.1, phase: 2.4, speed: 0.07},
  {x: 218, y: 628, r: 3.5, halo: 24, vx: 0.16, vy: -0.09, phase: 1.1, speed: 0.05},
  {x: 442, y: 656, r: 2.8, halo: 19, vx: 0.15, vy: -0.11, phase: 3.9, speed: 0.06},
  {x: 452, y: 748, r: 2.7, halo: 18, vx: 0.13, vy: -0.1, phase: 0.2, speed: 0.07},
  {x: 1102, y: 618, r: 3.2, halo: 22, vx: 0.17, vy: -0.08, phase: 2.6, speed: 0.06},
  {x: 1002, y: 718, r: 3.0, halo: 21, vx: 0.14, vy: -0.11, phase: 1.9, speed: 0.05},
  {x: 1492, y: 612, r: 3.3, halo: 23, vx: 0.18, vy: -0.09, phase: 3.1, speed: 0.06},
  {x: 1766, y: 632, r: 3.4, halo: 23, vx: 0.16, vy: -0.1, phase: 0.8, speed: 0.07},
  {x: 980, y: 926, r: 3.1, halo: 19, vx: 0.15, vy: -0.09, phase: 1.5, speed: 0.06},
  {x: 969, y: 939, r: 2.9, halo: 18, vx: 0.15, vy: -0.09, phase: 2.0, speed: 0.06},
  {x: 168, y: 902, r: 2.5, halo: 15, vx: 0.13, vy: -0.08, phase: 2.9, speed: 0.07},
];

const makePrng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const MICRO_STARS = (() => {
  const rand = makePrng(0x5aea77);
  return Array.from({length: 68}, () => ({
    x: 30 + rand() * 1860,
    y: 30 + rand() * 1020,
    r: 0.75 + rand() * 1.45,
    vx: 0.06 + rand() * 0.14,
    vy: -(0.04 + rand() * 0.1),
    alpha: 0.25 + rand() * 0.58,
    phase: rand() * Math.PI * 2,
    speed: 0.04 + rand() * 0.07,
  }));
})();

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor: '#06070B', overflow: 'hidden'}}>
      {/* Subtle deep-space radial nebula centered right-of-middle */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle 680px at 64% 41%, rgba(22, 24, 34, 0.78) 0%, rgba(12, 13, 19, 0.46) 52%, rgba(6, 7, 11, 0) 100%)',
        }}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
        <defs>
          <radialGradient id="star-halo">
            <stop offset="0%" stopColor="#E9ECF5" stopOpacity="0.46" />
            <stop offset="32%" stopColor="#AEB5C8" stopOpacity="0.22" />
            <stop offset="68%" stopColor="#7C8499" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#7C8499" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Fine drifting micro-stars */}
        {MICRO_STARS.map((s, i) => {
          const sx = ((s.x + f * s.vx) % 1920 + 1920) % 1920;
          const sy = ((s.y + f * s.vy + Math.sin(f * 0.03 + s.phase) * 3) % 1080 + 1080) % 1080;
          const tw = 0.65 + 0.35 * Math.sin(f * s.speed + s.phase);
          return (
            <circle
              key={`m-${i}`}
              cx={sx}
              cy={sy}
              r={s.r}
              fill="#D9DFEC"
              opacity={s.alpha * tw}
            />
          );
        })}

        {/* Soft-halo hero stardust */}
        {HERO_STARS.map((h, i) => {
          const hx = h.x + f * h.vx + Math.sin(f * 0.025 + h.phase) * 4.5;
          const hy = h.y + f * h.vy + Math.cos(f * 0.022 + h.phase) * 3.5;
          const pulse = 0.84 + 0.16 * Math.sin(f * h.speed + h.phase);
          return (
            <g key={`h-${i}`} opacity={pulse}>
              <circle cx={hx} cy={hy} r={h.halo} fill="url(#star-halo)" />
              <circle cx={hx} cy={hy} r={h.r * 1.45} fill="#BDC3D4" opacity={0.45} />
              <circle cx={hx} cy={hy} r={h.r} fill="#F2F4FA" />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
