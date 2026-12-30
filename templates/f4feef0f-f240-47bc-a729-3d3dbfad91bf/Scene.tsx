import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * Chromatic Bloom · 色彩共生 / Remotion 程序动效
 * 900×1200 / 30fps / 156 frames (5.2s seamless procedural loop)
 *
 * Sage-slate background (#A4AEAF) featuring a sculpted organic cochlea/nautilus
 * wireframe shell paired with a lush procedural coral/violet/teal botanical bloom
 * pulsing in harmonic symbiosis.
 */

const makeRand = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const PALETTE = [
  '#C9779B',
  '#B784B8',
  '#968FC2',
  '#7BA6B4',
  '#A59B78',
  '#BF6B74',
  '#D8A2B8',
  '#7E9289',
];

const FLORETS = (() => {
  const rand = makeRand(0xf4feef);
  const items: Array<{
    x: number;
    y: number;
    r: number;
    rot: number;
    color: string;
    phase: number;
    petals: number;
  }> = [];

  // Crescent bloom wrapping left, bottom, and inner cavity of the shell
  for (let i = 0; i < 290; i++) {
    const t = i / 290;
    const arc = Math.PI * (0.32 + t * 1.42);
    const baseR = 135 + 150 * Math.sin(t * Math.PI) + (rand() - 0.5) * 145;
    const x = 445 + Math.cos(arc) * baseR * 0.96 + (rand() - 0.5) * 52;
    const y = 595 + Math.sin(arc) * baseR * 1.18 + (rand() - 0.5) * 56;
    items.push({
      x,
      y,
      r: 10 + rand() * 21,
      rot: rand() * 360,
      color: PALETTE[Math.floor(rand() * PALETTE.length)],
      phase: rand() * Math.PI * 2,
      petals: 5 + (i % 3),
    });
  }
  return items;
})();

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const loopAngle = (f / 156) * Math.PI * 2;
  const breath = Math.sin(loopAngle);

  // Contour ribs forming the 3D pearlescent lobe on the upper-right of the organism
  const shellRibs = Array.from({length: 36}, (_, i) => {
    const u = i / 35; // 0 (top-left neck) -> 1 (right-bottom bulb)
    const cx = 370 + u * 215 + Math.sin(u * Math.PI) * 38;
    const cy = 345 + u * 250 - Math.sin(u * Math.PI) * 28 + breath * 5;
    const rx = 44 + Math.sin(u * Math.PI) * 78;
    const ry = 32 + Math.sin(u * Math.PI) * 62;
    const rot = -28 + u * 54;
    const shade = Math.round(228 - u * 42 + Math.sin(u * Math.PI + loopAngle) * 12);
    return {cx, cy, rx, ry, rot, shade};
  });

  // Outer delicate white lace mesh enveloping the whole organism
  const meshRings = Array.from({length: 20}, (_, i) => {
    const rScale = 0.86 + i * 0.012;
    return rScale;
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#A4AEAF', overflow: 'hidden'}}>
      <svg width={900} height={1200} viewBox="0 0 900 1200" style={{display: 'block'}}>
        <defs>
          <radialGradient id="shell-lobe" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#ECE9EF" />
            <stop offset="58%" stopColor="#C9C4CE" />
            <stop offset="100%" stopColor="#85838C" />
          </radialGradient>
        </defs>

        {/* Outer gossamer white contour mesh */}
        <g opacity={0.34} transform={`translate(450 565) rotate(${(breath * 2.2).toFixed(2)})`}>
          {meshRings.map((sc, idx) => (
            <ellipse
              key={idx}
              cx={0}
              cy={0}
              rx={285 * sc}
              ry={355 * sc}
              fill="none"
              stroke="#F3F6F6"
              strokeWidth={1}
              strokeDasharray="3 6"
              transform={`rotate(${-18 + idx * 1.4})`}
            />
          ))}
        </g>

        {/* Sculpted 3D contoured shell body */}
        <g>
          {shellRibs.map((rib, idx) => (
            <ellipse
              key={idx}
              cx={rib.cx}
              cy={rib.cy}
              rx={rib.rx}
              ry={rib.ry}
              fill={idx % 4 === 0 ? 'url(#shell-lobe)' : 'none'}
              fillOpacity={idx % 4 === 0 ? 0.55 : 0}
              stroke={`rgb(${rib.shade}, ${rib.shade - 3}, ${rib.shade + 4})`}
              strokeWidth={1.6}
              transform={`rotate(${rib.rot.toFixed(1)} ${rib.cx.toFixed(1)} ${rib.cy.toFixed(1)})`}
            />
          ))}
        </g>

        {/* Procedural chromatic botanical clusters */}
        <g>
          {FLORETS.map((fl, idx) => {
            const pulse = 0.86 + 0.18 * Math.sin(loopAngle * 2 + fl.phase);
            const dx = Math.cos(loopAngle + fl.phase) * 3.2;
            const dy = Math.sin(loopAngle + fl.phase) * 3.2;
            const r = fl.r * pulse;
            return (
              <g
                key={idx}
                transform={`translate(${(fl.x + dx).toFixed(1)} ${(fl.y + dy).toFixed(1)}) rotate(${(fl.rot + breath * 8).toFixed(1)})`}
                opacity={0.86}
              >
                {Array.from({length: fl.petals}, (__, p) => {
                  const a = (p / fl.petals) * 360;
                  return (
                    <ellipse
                      key={p}
                      cx={r * 0.48}
                      cy={0}
                      rx={r * 0.54}
                      ry={r * 0.24}
                      fill={fl.color}
                      transform={`rotate(${a.toFixed(1)})`}
                    />
                  );
                })}
                <circle cx={0} cy={0} r={r * 0.22} fill="#EFE6EC" opacity={0.85} />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
