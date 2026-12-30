import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 引力光群 · 原创 03
 * 1280×720 / 30fps / 240 frames (8.0s seamless 3D particle cylinder/vortex loop)
 *
 * Hundreds of glowing bi-color starlight particles (cool ice-blue on one end,
 * warm golden-amber on the other) arranged on concentric cylindrical/vortex shells
 * tumble smoothly in 3D space — opening from a wide face-on circular nebula into a
 * compact diagonal glowing cylinder and back.
 */

const W = 1280;
const H = 720;

const makeRand = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

interface Particle3D {
  ringR: number;
  theta0: number;
  axial: number; // -1 (blue end) .. +1 (gold end)
  size: number;
  omega: number;
}

const PARTICLES: Particle3D[] = (() => {
  const rand = makeRand(0x39810e8a);
  return Array.from({length: 560}, () => {
    const shell = Math.floor(rand() * 7);
    const ringR = 75 + shell * 36 + (rand() - 0.5) * 18;
    const axial = (rand() - 0.5) * 2; // -1 .. 1
    return {
      ringR,
      theta0: rand() * Math.PI * 2,
      axial,
      size: 1.5 + rand() * 2.6,
      omega: 1 + (shell % 2 === 0 ? 1 : -1) * 0.5,
    };
  });
})();

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const loop = (f / 240) * Math.PI * 2;

  // Smooth 3D tumbling: at f=0/240 face-on vortex; around f=110..130 tilted side-on cylinder!
  const tumble = Math.sin(loop * 0.5) * Math.PI * 0.52; // 0 -> ~93° -> 0
  const diagRoll = -0.68; // -39° diagonal tilt matching reference cylinder axis
  // Radial compression as gravity squeezes the cylinder at mid-cycle
  const squeeze = 1 - 0.62 * Math.pow(Math.sin(loop * 0.5), 2);

  const cosT = Math.cos(tumble);
  const sinT = Math.sin(tumble);
  const cosD = Math.cos(diagRoll);
  const sinD = Math.sin(diagRoll);

  const projected = PARTICLES.map((p, idx) => {
    const th = p.theta0 + loop * p.omega;
    const rad = p.ringR * squeeze;
    const x0 = rad * Math.cos(th);
    const y0 = rad * Math.sin(th);
    const z0 = p.axial * 185;

    // Rotate around Y by tumble (revealing cylinder length z0 along X)
    const x1 = x0 * cosT + z0 * sinT;
    const z1 = -x0 * sinT + z0 * cosT;
    const y1 = y0;

    // Roll onto diagonal axis
    const x2 = x1 * cosD - y1 * sinD;
    const y2 = x1 * sinD + y1 * cosD;

    const fov = 780;
    const persp = fov / (fov + z1 + 120);
    const sx = W * 0.5 + x2 * persp;
    const sy = H * 0.5 + y2 * persp;

    // Color blend along axial + horizontal gradient (cool cyan-blue -> warm amber-gold)
    const warm = Math.max(0, Math.min(1, 0.5 + 0.42 * p.axial + 0.25 * (x2 / 280)));

    return {
      idx,
      sx,
      sy,
      z: z1,
      r: p.size * persp,
      warm,
      alpha: Math.max(0.22, Math.min(1, 0.78 * persp)),
    };
  }).sort((a, b) => b.z - a.z);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle 480px at 50% 50%, #2C3646 0%, #1B2029 76%, #141820 100%)',
        overflow: 'hidden',
      }}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{display: 'block'}}>
        {projected.map((pt) => {
          const rCol = Math.round(115 + pt.warm * 140);
          const gCol = Math.round(168 + pt.warm * 42);
          const bCol = Math.round(238 - pt.warm * 135);
          const color = `rgb(${rCol}, ${gCol}, ${bCol})`;

          return (
            <g key={pt.idx} opacity={pt.alpha}>
              <circle cx={pt.sx} cy={pt.sy} r={pt.r * 2.5} fill={color} opacity={0.22} />
              <circle cx={pt.sx} cy={pt.sy} r={pt.r} fill="#FFFDF8" />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
