import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 秋天落叶随风飘扬动效
 * 720×1280 / 24fps / 122 frames (5.08s)
 *
 * Warm sunlit cream brick facade (#D2C0A0) with a classical double-door storefront,
 * a little girl in an autumn coat reaching toward the wind, a wind-sweptcrimson/amber
 * maple canopy leaning upper-right, and swirling gusts of leaves (including soft
 * defocused foreground leaves).
 */

const makeRand = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const LEAF_COLORS = ['#9E1115', '#C22419', '#D94B1A', '#E8731E', '#DF9A26', '#831614'];

const CANOPY_CLUSTERS = (() => {
  const rand = makeRand(0x836d72);
  const centers: Array<[number, number, number, string]> = [
    [95, 420, 74, '#7E1213'],
    [135, 345, 86, '#A91E16'],
    [205, 275, 92, '#C83518'],
    [285, 225, 88, '#DE581B'],
    [365, 185, 76, '#EA7B20'],
    [245, 360, 88, '#BC2A16'],
    [335, 335, 84, '#D94D1A'],
    [418, 315, 72, '#E8721E'],
    [175, 435, 78, '#951715'],
    [285, 425, 74, '#C43218'],
  ];
  const puffs: Array<{x: number; y: number; rx: number; ry: number; rot: number; fill: string}> = [];
  for (const [cx, cy, rad, baseColor] of centers) {
    for (let i = 0; i < 22; i++) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand()) * rad;
      puffs.push({
        x: cx + Math.cos(a) * d * 1.25,
        y: cy + Math.sin(a) * d * 0.82,
        rx: 12 + rand() * 24,
        ry: 8 + rand() * 14,
        rot: -28 + (rand() - 0.5) * 32,
        fill: rand() > 0.35 ? baseColor : LEAF_COLORS[Math.floor(rand() * LEAF_COLORS.length)],
      });
    }
  }
  return puffs;
})();

const FLYING_LEAVES = (() => {
  const rand = makeRand(0x202610);
  return Array.from({length: 145}, (_, i) => {
    const fg = i >= 134; // large defocused foreground leaves
    return {
      x0: 90 + rand() * 420,
      y0: 140 + rand() * 420,
      vx: 3.2 + rand() * 4.6 + (fg ? 4.5 : 0),
      vy: 2.6 + rand() * 5.2 + (fg ? 3.8 : 0),
      amp: 14 + rand() * 28,
      freq: 0.06 + rand() * 0.09,
      phase: rand() * Math.PI * 2,
      size: fg ? 44 + rand() * 34 : 7 + rand() * 13,
      spin: (rand() - 0.5) * 9,
      rot0: rand() * 360,
      color: LEAF_COLORS[Math.floor(rand() * LEAF_COLORS.length)],
      delay: rand() * 130,
      blur: fg ? 5 : 0,
    };
  });
})();

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const gust = Math.sin(f * 0.11) * 3.5;

  // Girl walks slightly right in early frames then reaches up toward the falling leaves
  const girlX = 485 + Math.min(24, f * 0.45);
  const armRaise = Math.min(1, f / 20);

  return (
    <AbsoluteFill style={{backgroundColor: '#D3C2A3', overflow: 'hidden'}}>
      {/* Warm plaster & brick facade texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(155deg, #DED0B5 0%, #D1BF9F 48%, #BFA986 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.16,
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent 0 18px, rgba(95, 76, 52, 0.35) 18px 19px), repeating-linear-gradient(90deg, transparent 0 42px, rgba(95, 76, 52, 0.22) 42px 43px)',
        }}
      />

      <svg width={720} height={1280} viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
        {/* Sidewalk curb & ground shadow */}
        <rect x={0} y={1184} width={720} height={96} fill="#9E8B6E" />
        <line x1={0} y1={1184} x2={720} y2={1184} stroke="#6E5D46" strokeWidth={4} />
        <ellipse cx={220} cy={1185} rx={165} ry={8} fill="rgba(75, 42, 22, 0.35)" />

        {/* Classical stone entablature & double wooden storefront */}
        <g>
          {/* Entablature cornice */}
          <rect x={64} y={726} width={332} height={26} fill="#C6B292" stroke="#7E6B4F" strokeWidth={2} />
          <rect x={76} y={752} width={308} height={38} fill="#D5C4A6" stroke="#857256" strokeWidth={2} />
          {/* Side pilasters */}
          <rect x={78} y={790} width={34} height={394} fill="#CEBC9D" stroke="#857256" strokeWidth={1.8} />
          <rect x={348} y={790} width={34} height={394} fill="#C3B090" stroke="#857256" strokeWidth={1.8} />
          {/* Center mullion */}
          <rect x={218} y={790} width={24} height={394} fill="#C9B798" stroke="#857256" strokeWidth={1.8} />

          {/* Left tall window + warm amber wood frame */}
          <rect x={114} y={802} width={102} height={378} fill="#B8531E" stroke="#5A2710" strokeWidth={2} />
          <rect x={126} y={816} width={78} height={92} fill="#2A2D32" />
          <rect x={126} y={922} width={78} height={192} fill="#343A40" />

          {/* Right wooden door */}
          <rect x={244} y={802} width={102} height={378} fill="#BE5820" stroke="#5A2710" strokeWidth={2} />
          <rect x={256} y={816} width={78} height={92} fill="#2A2D32" />
          <rect x={256} y={922} width={78} height={164} fill="#2F353B" />
          <rect x={256} y={1098} width={78} height={68} fill="#9D4316" />
          <circle cx={264} cy={1046} r={4} fill="#E5B655" />
        </g>

        {/* Fallen red/orange leaf pile at base of wall */}
        <path
          d="M 4 1184 Q 58 1152 136 1184 Z"
          fill="#B62D18"
        />

        {/* Gnarled tree trunk curving up along the left wall */}
        <path
          d="M 28 1184 C -8 940, -6 720, 48 545 C 82 442, 140 375, 215 330 L 185 312 C 102 365, 42 445, 8 556 C -32 715, -26 945, 4 1184 Z"
          fill="#3B1A14"
        />

        {/* Wind-bent autumn maple canopy */}
        <g transform={`translate(${(gust * 0.8).toFixed(1)} 0) rotate(${(gust * 0.25).toFixed(2)} 120 450)`}>
          {CANOPY_CLUSTERS.map((p, i) => (
            <ellipse
              key={i}
              cx={p.x}
              cy={p.y}
              rx={p.rx}
              ry={p.ry}
              fill={p.fill}
              opacity={0.9}
              transform={`rotate(${p.rot} ${p.x.toFixed(1)} ${p.y.toFixed(1)})`}
            />
          ))}
        </g>

        {/* Little girl in amber autumn coat reaching out toward falling leaves */}
        <g transform={`translate(${girlX.toFixed(1)} 1184)`}>
          <ellipse cx={6} cy={2} rx={24} ry={4.5} fill="rgba(60, 42, 26, 0.35)" />
          {/* Boots & legs */}
          <line x1={-6} y1={-32} x2={-11} y2={0} stroke="#3B2318" strokeWidth={5.5} strokeLinecap="round" />
          <line x1={7} y1={-32} x2={12} y2={0} stroke="#3B2318" strokeWidth={5.5} strokeLinecap="round" />
          {/* Flared orange coat */}
          <path d="M -6 -94 L 8 -94 L 22 -30 L -19 -30 Z" fill="#C95A19" stroke="#5A2510" strokeWidth={1.5} />
          {/* Outstretched right arm catching leaves */}
          <path
            d={`M 6 -86 L ${(36 + armRaise * 8).toFixed(1)} ${(-96 - armRaise * 10).toFixed(1)}`}
            stroke="#C95A19"
            strokeWidth={7}
            strokeLinecap="round"
          />
          {/* Head & flowing hair */}
          <circle cx={2} cy={-108} r={10.5} fill="#5C2D1C" />
          <path d="M -8 -112 Q -18 -102 -15 -88 Q -4 -95 0 -104 Z" fill="#3D1C12" />
        </g>

        {/* Swirling autumn leaves across midground & foreground */}
        {FLYING_LEAVES.map((lf, idx) => {
          const t = (f + lf.delay) % 145;
          const lx = lf.x0 + t * lf.vx + Math.sin(t * lf.freq + lf.phase) * lf.amp;
          const ly = lf.y0 + t * lf.vy + Math.cos(t * lf.freq * 0.8 + lf.phase) * (lf.amp * 0.45);
          if (lx > 780 || ly > 1240) return null;
          const rot = lf.rot0 + t * lf.spin;
          const s = lf.size;
          return (
            <g
              key={idx}
              transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}
              style={lf.blur ? {filter: `blur(${lf.blur}px)`} : undefined}
              opacity={lf.blur ? 0.86 : 0.94}
            >
              <path
                d={`M ${-s} 0 Q 0 ${-s * 0.68} ${s} 0 Q 0 ${s * 0.68} ${-s} 0 Z`}
                fill={lf.color}
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
