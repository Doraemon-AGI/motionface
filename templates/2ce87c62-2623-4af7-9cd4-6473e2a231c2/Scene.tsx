import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 树上的秋天化作了月光
 * 3072×4096 / 30fps / 560 frames (18.7s)
 *
 * Poetic nocturnal silhouette animation on pure midnight black (#000000):
 * A slender ivory-white tree blossoms into a lush golden-autumn canopy (#F3D25B).
 * Golden leaves gently detach and transform into luminous butterflies swirling
 * diagonally toward the upper-right sky, where their arrival illuminates a full
 * glowing moon with delicate lunar maria and lingering stardust.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const makeRand = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Procedural autumn foliage clusters in 1000x1333 logical space (scaled cleanly to 3072x4096)
const LEAVES = (() => {
  const rand = makeRand(0x2ce87c);
  const palette = ['#F9E27D', '#F3CE52', '#E5B236', '#D49824', '#FCEB9C'];
  const items: Array<{x: number; y: number; r: number; rot: number; col: string; delay: number}> = [];
  for (let i = 0; i < 420; i++) {
    const a = rand() * Math.PI * 2;
    const rad = Math.sqrt(rand());
    // Organic rounded crown shape centered at (410, 745)
    const lobe = 1 + Math.sin(a * 3) * 0.14 + Math.cos(a * 5) * 0.08;
    const x = 410 + Math.cos(a) * 285 * rad * lobe;
    const y = 735 + Math.sin(a) * 245 * rad * lobe;
    items.push({
      x,
      y,
      r: 7 + rand() * 14,
      rot: rand() * 360,
      col: palette[Math.floor(rand() * palette.length)],
      delay: 12 + rand() * 98,
    });
  }
  return items;
})();

// 52 Golden Butterflies lifting off from canopy to form the full moon at (865, 225)
const BUTTERFLIES = (() => {
  const rand = makeRand(0x9cd464);
  return Array.from({length: 52}, (_, i) => ({
    sx: 230 + rand() * 360,
    sy: 620 + rand() * 280,
    cpX: 520 + (rand() - 0.5) * 190,
    cpY: 500 + (rand() - 0.5) * 170,
    startF: 128 + i * 3.4,
    dur: 115 + rand() * 45,
    size: 7 + rand() * 8,
    flapSpeed: 0.42 + rand() * 0.25,
    col: i % 3 === 0 ? '#FFF7D6' : '#F4D364',
  }));
})();

const SPARKLES = (() => {
  const rand = makeRand(0x6473e2);
  return Array.from({length: 28}, (_, i) => ({
    x: 490 + rand() * 390,
    y: 230 + rand() * 480,
    r: 1.5 + rand() * 2.5,
    phase: i * 0.8,
  }));
})();

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Moon illuminates as the butterfly swarm reaches (865, 225) around frames 240..360
  const moonReveal = interpolate(f, [242, 348], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const moonGlow = 0.85 + Math.sin(f * 0.06) * 0.15;

  return (
    <AbsoluteFill style={{backgroundColor: '#000000', overflow: 'hidden'}}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 1333"
        preserveAspectRatio="xMidYMid meet"
        style={{display: 'block'}}
      >
        <defs>
          <radialGradient id="moonSurface" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFDF2" />
            <stop offset="68%" stopColor="#F0E8CE" />
            <stop offset="100%" stopColor="#C9BEA0" />
          </radialGradient>
          <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#F5DE93" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <clipPath id="moonWax">
            <rect
              x={865 - 64 + (1 - moonReveal) * 128}
              y={225 - 68}
              width={136}
              height={136}
            />
          </clipPath>
        </defs>

        {/* ================= POETIC IVORY TREE TRUNK & BRANCHES ================= */}
        <g stroke="#F5F3EC" strokeLinecap="round" fill="none">
          {/* Main Trunk */}
          <path d="M 412 1180 Q 410 1045 408 930" strokeWidth={13} />
          {/* Primary limbs */}
          <path d="M 408 945 Q 360 865 270 815" strokeWidth={7} />
          <path d="M 410 940 Q 468 855 552 802" strokeWidth={7} />
          <path d="M 409 935 Q 406 820 398 710" strokeWidth={6.5} />
          {/* Secondary twigs */}
          <path d="M 332 855 Q 290 780 230 725" strokeWidth={4} />
          <path d="M 365 875 Q 350 770 322 665" strokeWidth={3.8} />
          <path d="M 480 852 Q 525 765 595 720" strokeWidth={4} />
          <path d="M 442 872 Q 468 770 492 668" strokeWidth={3.8} />
          <path d="M 402 775 Q 350 695 310 615" strokeWidth={3.2} />
          <path d="M 406 765 Q 458 688 518 618" strokeWidth={3.2} />
        </g>

        {/* ================= BLOOMING GOLDEN AUTUMN CANOPY ================= */}
        <g>
          {LEAVES.map((lf, idx) => {
            const bloom = interpolate(f, [lf.delay, lf.delay + 28], [0, 1], {
              ...CLAMP,
              easing: Easing.out(Easing.back(1.2)),
            });
            if (bloom <= 0.01) return null;
            const sway = Math.sin(f * 0.045 + idx * 0.5) * 2.5;
            return (
              <ellipse
                key={idx}
                cx={lf.x + sway}
                cy={lf.y}
                rx={lf.r * bloom}
                ry={lf.r * 0.52 * bloom}
                fill={lf.col}
                opacity={0.92}
                transform={`rotate(${lf.rot.toFixed(0)} ${(lf.x + sway).toFixed(1)} ${lf.y.toFixed(1)})`}
              />
            );
          })}
        </g>

        {/* ================= LUMINOUS BUTTERFLY SWARM RISING TO MOON ================= */}
        {BUTTERFLIES.map((b, i) => {
          const t = interpolate(f, [b.startF, b.startF + b.dur], [0, 1], {
            ...CLAMP,
            easing: Easing.inOut(Easing.quad),
          });
          if (t <= 0.01 || t >= 0.99) return null;
          // Quadratic Bezier flight from tree to moon (865, 225)
          const inv = 1 - t;
          const x = inv * inv * b.sx + 2 * inv * t * b.cpX + t * t * 865;
          const y = inv * inv * b.sy + 2 * inv * t * b.cpY + t * t * 225;
          const wing = 0.35 + Math.abs(Math.sin(f * b.flapSpeed + i)) * 0.65;
          const op = interpolate(t, [0, 0.12, 0.85, 1], [0, 1, 0.9, 0], CLAMP);

          return (
            <g key={i} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(-38)`} opacity={op}>
              <ellipse cx={-b.size * 0.55} cy={0} rx={b.size * 0.72 * wing} ry={b.size * 0.45} fill={b.col} />
              <ellipse cx={b.size * 0.55} cy={0} rx={b.size * 0.72 * wing} ry={b.size * 0.45} fill={b.col} />
            </g>
          );
        })}

        {/* ================= LINGERING STARDUST TRAIL ================= */}
        {moonReveal > 0.1 &&
          SPARKLES.map((sp, i) => {
            const tw = (0.2 + Math.sin(f * 0.14 + sp.phase) * 0.5 + 0.3) * moonReveal;
            return (
              <circle
                key={i}
                cx={sp.x}
                cy={sp.y}
                r={sp.r}
                fill="#FFF8DC"
                opacity={tw * 0.75}
              />
            );
          })}

        {/* ================= FULL LUMINOUS MOON TOP-RIGHT ================= */}
        {moonReveal > 0.01 && (
          <g>
            {/* Soft lunar glow */}
            <circle
              cx={865}
              cy={225}
              r={156}
              fill="url(#moonHalo)"
              opacity={moonReveal * moonGlow}
            />
            <g clipPath="url(#moonWax)">
              <circle cx={865} cy={225} r={58} fill="url(#moonSurface)" />
              {/* Subtle lunar craters / maria */}
              <circle cx={846} cy={210} r={14} fill="rgba(148,136,112,0.28)" />
              <circle cx={882} cy={238} r={18} fill="rgba(148,136,112,0.22)" />
              <circle cx={868} cy={196} r={9} fill="rgba(148,136,112,0.24)" />
              <circle cx={842} cy={244} r={10} fill="rgba(148,136,112,0.2)" />
            </g>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
