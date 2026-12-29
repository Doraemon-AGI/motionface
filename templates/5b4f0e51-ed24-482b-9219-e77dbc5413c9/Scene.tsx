import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

/**
 * "热成像扫描加载"
 * 720×960 / 30fps / 99 frames (3.3s)
 *
 * A hoarfrost-covered pine against a deep blue sky emerges from a pastel-pink
 * thermal veil. The thermal grade sweeps upward through peach, magenta and
 * violet before settling on the crisp winter photograph.
 * Pure React + CSS + inline SVG — no external images, fonts or audio.
 */

const W = 720;
const H = 960;
const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const kf = (x: number, input: number[], output: number[]) => interpolate(x, input, output, CLAMP);

function makeRand(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type RGB = [number, number, number];
type StopTrack = {offset: string; frames: number[]; colors: RGB[]};

// Sampled from the reference video's sky column (x=40) at key frames.
const SKY_TRACKS: StopTrack[] = [
  {
    offset: '4%',
    frames: [0, 38, 44, 48, 50, 52, 54, 56, 58, 60, 99],
    colors: [
      [250, 191, 227], [251, 192, 228], [247, 207, 202], [239, 215, 164],
      [235, 189, 164], [230, 142, 165], [196, 101, 163], [129, 92, 164],
      [70, 93, 163], [56, 92, 164], [56, 92, 164],
    ],
  },
  {
    offset: '17%',
    frames: [0, 38, 44, 48, 50, 52, 54, 56, 58, 60, 99],
    colors: [
      [253, 197, 232], [254, 197, 235], [246, 212, 192], [235, 206, 175],
      [230, 173, 174], [225, 129, 175], [184, 102, 175], [117, 98, 175],
      [67, 96, 168], [58, 100, 177], [58, 100, 177],
    ],
  },
  {
    offset: '31%',
    frames: [0, 38, 44, 48, 50, 52, 54, 56, 58, 60, 99],
    colors: [
      [253, 201, 239], [253, 202, 235], [242, 215, 193], [233, 194, 192],
      [229, 157, 189], [214, 121, 189], [165, 106, 192], [100, 106, 191],
      [68, 106, 191], [65, 106, 190], [65, 106, 190],
    ],
  },
  {
    offset: '46%',
    frames: [0, 38, 44, 48, 50, 52, 54, 56, 58, 60, 99],
    colors: [
      [248, 213, 232], [246, 215, 226], [234, 202, 211], [227, 164, 211],
      [221, 136, 210], [188, 124, 209], [133, 123, 211], [85, 123, 213],
      [75, 122, 209], [75, 122, 209], [75, 122, 209],
    ],
  },
  {
    offset: '65%',
    frames: [0, 38, 44, 48, 50, 52, 54, 56, 58, 60, 99],
    colors: [
      [232, 195, 224], [230, 194, 234], [220, 173, 234], [214, 156, 235],
      [178, 156, 235], [131, 157, 233], [106, 157, 236], [104, 157, 235],
      [104, 157, 235], [104, 157, 235], [104, 157, 235],
    ],
  },
  {
    offset: '100%',
    frames: [0, 38, 44, 48, 50, 52, 54, 56, 58, 60, 99],
    colors: [
      [232, 195, 224], [230, 194, 234], [220, 173, 234], [214, 156, 235],
      [178, 156, 235], [131, 157, 233], [106, 157, 236], [104, 157, 235],
      [104, 157, 235], [104, 157, 235], [104, 157, 235],
    ],
  },
];

function skyColorAt(track: StopTrack, frame: number): string {
  const f = track.frames;
  const c = track.colors;
  const rgb = [0, 1, 2].map((ch) =>
    Math.round(kf(frame, f, c.map((v) => v[ch]))),
  );
  return `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
}

type Mass = {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot?: number;
  snow?: number;
  density?: number;
};

// Dense silhouette of the wind-sculpted rime pine, traced from the reference.
const MASSES: Mass[] = [
  // twin crown spires
  {x: 344, y: 176, rx: 34, ry: 44, snow: 0.72},
  {x: 418, y: 170, rx: 38, ry: 42, snow: 0.76},
  {x: 384, y: 226, rx: 82, ry: 46, snow: 0.62},
  // left upper hanging bough
  {x: 284, y: 248, rx: 48, ry: 28, rot: -10, snow: 0.76},
  {x: 268, y: 298, rx: 32, ry: 46, snow: 0.64},
  {x: 286, y: 354, rx: 48, ry: 44, snow: 0.72},
  // upper crown body
  {x: 430, y: 278, rx: 118, ry: 68, snow: 0.6},
  {x: 540, y: 238, rx: 82, ry: 48, rot: -12, snow: 0.72},
  {x: 632, y: 226, rx: 66, ry: 52, rot: -18, snow: 0.74},
  {x: 706, y: 272, rx: 56, ry: 82, snow: 0.62},
  {x: 574, y: 300, rx: 92, ry: 48, snow: 0.56},
  // central rime snowball
  {x: 428, y: 390, rx: 66, ry: 60, snow: 0.96, density: 1.5},
  // right middle boughs
  {x: 590, y: 356, rx: 86, ry: 54, rot: -14, snow: 0.62},
  {x: 676, y: 392, rx: 80, ry: 66, snow: 0.52},
  {x: 706, y: 486, rx: 62, ry: 88, snow: 0.46},
  {x: 618, y: 500, rx: 72, ry: 62, snow: 0.38},
  // dark branch junction
  {x: 456, y: 476, rx: 72, ry: 60, snow: 0.3},
  // long left horizontal bough with snow cap
  {x: 134, y: 576, rx: 54, ry: 24, rot: -8, snow: 0.92},
  {x: 220, y: 560, rx: 72, ry: 32, rot: -12, snow: 0.84},
  {x: 312, y: 530, rx: 78, ry: 44, rot: -12, snow: 0.6},
  {x: 398, y: 502, rx: 66, ry: 46, snow: 0.46},
  // lower-left slender sub-tree
  {x: 200, y: 656, rx: 44, ry: 92, rot: 6, snow: 0.56},
  {x: 152, y: 768, rx: 62, ry: 66, snow: 0.54},
  {x: 80, y: 844, rx: 76, ry: 66, snow: 0.5},
  // big snow-capped lower bough + surrounding canopy
  {x: 332, y: 734, rx: 114, ry: 82, rot: -26, snow: 0.86, density: 1.35},
  {x: 430, y: 758, rx: 118, ry: 80, rot: -16, snow: 0.62},
  {x: 540, y: 730, rx: 130, ry: 90, rot: 6, snow: 0.48},
  {x: 665, y: 778, rx: 116, ry: 102, snow: 0.44},
  {x: 580, y: 660, rx: 74, ry: 58, snow: 0.42},
  {x: 480, y: 650, rx: 62, ry: 52, snow: 0.38},
  // foreground bottom canopy (fills to frame edge)
  {x: 100, y: 918, rx: 152, ry: 84, snow: 0.52},
  {x: 300, y: 924, rx: 160, ry: 80, snow: 0.48},
  {x: 520, y: 926, rx: 170, ry: 88, snow: 0.44},
  {x: 700, y: 916, rx: 102, ry: 98, snow: 0.42},
];

const LIMBS: {d: string; w: number}[] = [
  {d: 'M 452 980 C 446 830 444 660 444 470', w: 20},
  {d: 'M 444 472 C 380 470 320 510 210 565 C 168 585 135 590 105 588', w: 10},
  {d: 'M 444 470 C 480 400 520 350 600 310 C 645 288 685 250 715 208', w: 10},
  {d: 'M 444 480 C 390 380 365 270 342 176', w: 10},
  {d: 'M 444 476 C 440 360 424 240 420 166', w: 10},
  {d: 'M 448 520 C 360 560 280 640 220 730', w: 10},
  {d: 'M 445 620 C 380 690 310 760 240 870', w: 10},
  {d: 'M 448 620 C 540 650 620 690 720 750', w: 10},
  {d: 'M 440 660 C 480 740 520 840 560 980', w: 10},
];

type Tuft = {d: string; fill: string; opacity: number};

function makeTuft(cx: number, cy: number, r: number, rand: () => number): string {
  const n = 7 + Math.floor(rand() * 5);
  const pts: string[] = [];
  const rot = rand() * Math.PI * 2;
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2;
    const rr = r * (0.5 + rand() * 0.78);
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr * 0.76).toFixed(1)}`);
  }
  return `M ${pts.join(' L ')} Z`;
}

function buildTree() {
  const rand = makeRand(20261230);
  const tufts: Tuft[] = [];
  const needles: {x1: number; y1: number; x2: number; y2: number; stroke: string; w: number}[] = [];
  const caps: {d: string; fill: string; opacity: number}[] = [];

  for (const m of MASSES) {
    const count = Math.round(((m.rx + m.ry) / 1.15) * (m.density ?? 1));
    const rot = ((m.rot ?? 0) * Math.PI) / 180;
    const cos = Math.cos(rot);
    const sin = Math.sin(rot);
    const snow = m.snow ?? 0.5;
    for (let i = 0; i < count; i++) {
      const rad = Math.sqrt(rand()) * (0.66 + rand() * 0.4);
      const a = rand() * Math.PI * 2;
      const lx = Math.cos(a) * rad * m.rx;
      const ly = Math.sin(a) * rad * m.ry;
      const x = m.x + lx * cos - ly * sin;
      const y = m.y + lx * sin + ly * cos;
      const upper = -ly / m.ry;
      const rime = Math.max(0, Math.min(1, snow * 0.82 + upper * 0.34 + (rand() - 0.5) * 0.42));
      let fill: string;
      if (rime > 0.78) fill = rand() > 0.42 ? '#f0f4f6' : '#dde5ea';
      else if (rime > 0.56) fill = rand() > 0.5 ? '#cbd5dc' : '#b2bfc8';
      else if (rime > 0.34) fill = rand() > 0.5 ? '#96a5b0' : '#778895';
      else fill = rand() > 0.5 ? '#495764' : '#26313b';
      const size = 2.2 + rand() * 5.2;
      tufts.push({d: makeTuft(x, y, size, rand), fill, opacity: 0.82 + rand() * 0.18});

      if (rand() < 0.38) {
        const na = rand() * Math.PI * 2;
        const len = 2.5 + rand() * 7;
        needles.push({
          x1: x,
          y1: y,
          x2: x + Math.cos(na) * len,
          y2: y + Math.sin(na) * len * 0.7,
          stroke: rime > 0.6 ? '#eef4f6' : '#3e4b56',
          w: 0.5 + rand() * 0.8,
        });
      }
    }

    if (snow > 0.68 && m.rx > 40) {
      const steps = Math.max(8, Math.round(m.rx / 8));
      const top: string[] = [];
      const bot: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const lx = (t * 2 - 1) * m.rx * 0.94;
        const dome = Math.sqrt(Math.max(0, 1 - (lx / m.rx) ** 2)) * m.ry * 0.54;
        const lift = 2 + rand() * 6;
        const px = m.x + lx * cos - (-dome - lift) * sin;
        const py = m.y + lx * sin + (-dome - lift) * cos;
        const qx = m.x + lx * cos - (-dome + 10 + rand() * 12) * sin;
        const qy = m.y + lx * sin + (-dome + 10 + rand() * 12) * cos;
        top.push(`${px.toFixed(1)} ${py.toFixed(1)}`);
        bot.unshift(`${qx.toFixed(1)} ${qy.toFixed(1)}`);
      }
      caps.push({d: `M ${top.join(' L ')} L ${bot.join(' L ')} Z`, fill: '#f1f5f7', opacity: 0.6 + snow * 0.24});
    }
  }
  return {tufts, needles, caps};
}

const TREE = buildTree();

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  const detail = kf(frame, [0, 38, 46, 54, 60, 64], [0.1, 0.12, 0.32, 0.78, 0.98, 1]);
  const contrast = kf(frame, [0, 38, 48, 56, 64], [0.22, 0.24, 0.5, 0.88, 1.05]);
  const brightness = kf(frame, [0, 38, 48, 56, 64], [1.42, 1.4, 1.2, 1.05, 1]);
  const blur = kf(frame, [0, 38, 50, 60], [1.6, 1.6, 0.6, 0]);

  // Early thermal sensor flicker (gentle pastel pulse while held).
  const flicker = frame < 40 ? Math.sin(frame * 0.63) * 3 + Math.cos(frame * 1.17) * 2 : 0;
  const skyStops = SKY_TRACKS.map((t) => {
    const [r, g, b] = [0, 1, 2].map((ch) =>
      Math.round(kf(frame, t.frames, t.colors.map((v) => v[ch]))),
    );
    return {
      offset: t.offset,
      color: `rgb(${Math.min(255, Math.max(0, r + flicker))},${Math.min(255, Math.max(0, g + flicker * 0.6))},${Math.min(255, Math.max(0, b + flicker * 0.8))})`,
    };
  });

  // Pink thermal tint over the pine body clears later than the sky.
  const treeVeilAlpha = kf(frame, [0, 42, 48, 52, 56, 60, 64], [0.86, 0.86, 0.78, 0.66, 0.44, 0.16, 0]);
  const treeVeilG = kf(frame, [42, 52, 62], [190, 162, 175]);
  const treeVeilB = kf(frame, [42, 52, 62], [228, 224, 210]);
  const grainAlpha = kf(frame, [0, 38, 50, 60, 66], [0.34, 0.34, 0.28, 0.12, 0]);
  const noiseShift = (frame * 17) % 240;
  const scanY = kf(frame, [38, 62], [-160, 1100]);

  return (
    <AbsoluteFill style={{backgroundColor: '#385ca4', overflow: 'hidden'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, display: 'block'}}>
        <defs>
          <linearGradient id="sky" x1="0.07" y1="0" x2="0.45" y2="1">
            {skyStops.map((s, i) => (
              <stop key={i} offset={s.offset} stopColor={s.color} />
            ))}
          </linearGradient>
          <linearGradient id="skyHoriz" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stopColor="#1b3a78" stopOpacity={kf(frame, [42, 56, 60], [0, 0.06, 0.12])} />
            <stop offset="100%" stopColor="#6b7fe0" stopOpacity={kf(frame, [42, 56, 60], [0, 0.16, 0.18])} />
          </linearGradient>
          <linearGradient id="distantSnow" x1="0" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stopColor="#f2f6f8" />
            <stop offset="100%" stopColor="#8e9da9" />
          </linearGradient>
          <linearGradient id="scanBand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff4fb" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff4fb" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#fff4fb" stopOpacity="0" />
          </linearGradient>

          <filter id="frostWhite" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.72 0.78" numOctaves="3" seed="11" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.98  0 0 0 0 1  4.5 0 0 0 -2.35" />
          </filter>
          <filter id="frostDark" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.24 0.28" numOctaves="4" seed="4" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.11  0 0 0 0 0.15  0 0 0 0 0.19  3.4 0 0 0 -2.0" />
          </filter>
          <filter id="thermalGrain" x="0" y="0" width="120%" height="120%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="29" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.88  0 0 0 0 0.97  2.5 0 0 0 -1.25" />
          </filter>
          <filter id="roughEdge" x="-14%" y="-14%" width="128%" height="128%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045 0.055" numOctaves="4" seed="6" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="30" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="snowCrust" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="3" seed="17" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          {/* Mask follows the actual tuft geometry, so frost never spills onto the sky */}
          <mask id="treeMask">
            <rect width={W} height={H} fill="black" />
            <g fill="white" filter="url(#roughEdge)">
              {MASSES.map((m, i) => (
                <ellipse
                  key={i}
                  cx={m.x}
                  cy={m.y}
                  rx={m.rx * 0.95}
                  ry={m.ry * 0.95}
                  transform={m.rot ? `rotate(${m.rot} ${m.x} ${m.y})` : undefined}
                />
              ))}
            </g>
            <g fill="none" stroke="white" strokeLinecap="round">
              {LIMBS.map((l, i) => (
                <path key={i} d={l.d} strokeWidth={l.w} />
              ))}
            </g>
          </mask>
        </defs>

        {/* Animated thermal-to-photo sky */}
        <rect width={W} height={H} fill="url(#sky)" />
        <rect width={W} height={H} fill="url(#skyHoriz)" />

        {/* Distant snowy treetop at the left edge */}
        <g opacity="0.88" filter="url(#snowCrust)">
          <path
            d="M -12 730 L 4 660 L 22 640 L 42 648 L 58 626 L 78 638 L 96 664 L 118 690 L 132 756 L -12 790 Z"
            fill="url(#distantSnow)"
          />
          <rect x={-10} y={620} width={145} height={175} filter="url(#frostWhite)" opacity="0.45" />
        </g>

        {/* Base winter photograph: contrast/brightness resolves with the scan */}
        <g
          style={{
            filter: `contrast(${contrast.toFixed(3)}) brightness(${brightness.toFixed(3)}) saturate(${detail.toFixed(3)}) blur(${blur.toFixed(2)}px)`,
          }}
        >
          {/* Organic under-silhouette eliminates blue pinholes */}
          <g filter="url(#roughEdge)" opacity="0.96">
            {MASSES.map((m, i) => (
              <ellipse
                key={i}
                cx={m.x}
                cy={m.y}
                rx={m.rx * 0.86}
                ry={m.ry * 0.86}
                fill={m.snow && m.snow > 0.7 ? '#8c9ba6' : '#495866'}
                transform={m.rot ? `rotate(${m.rot} ${m.x} ${m.y})` : undefined}
              />
            ))}
          </g>

          <g fill="none" stroke="#1b242c" strokeLinecap="round" strokeLinejoin="round" opacity="0.82">
            {LIMBS.map((l, i) => (
              <path key={i} d={l.d} strokeWidth={l.w * 0.72} />
            ))}
          </g>

          <g>
            {TREE.tufts.map((t, i) => (
              <path key={i} d={t.d} fill={t.fill} opacity={t.opacity} />
            ))}
          </g>

          <g strokeLinecap="round">
            {TREE.needles.map((n, i) => (
              <line
                key={i}
                x1={n.x1}
                y1={n.y1}
                x2={n.x2}
                y2={n.y2}
                stroke={n.stroke}
                strokeWidth={n.w}
                opacity="0.72"
              />
            ))}
          </g>

          <g filter="url(#snowCrust)">
            {TREE.caps.map((c, i) => (
              <path key={i} d={c.d} fill={c.fill} opacity={c.opacity * 0.85} />
            ))}
          </g>

          <g mask="url(#treeMask)">
            <rect width={W} height={H} filter="url(#frostDark)" opacity="0.5" />
            <rect width={W} height={H} filter="url(#frostWhite)" opacity="0.9" />
          </g>
        </g>

        {/* Pink thermal coating lingering on the pine */}
        {treeVeilAlpha > 0.001 && (
          <rect
            width={W}
            height={H}
            fill={`rgb(250,${treeVeilG.toFixed(0)},${treeVeilB.toFixed(0)})`}
            mask="url(#treeMask)"
            opacity={treeVeilAlpha}
            style={{mixBlendMode: 'screen'}}
          />
        )}

        {/* Fine thermal dither / sensor shimmer */}
        {grainAlpha > 0.001 && (
          <g opacity={grainAlpha} transform={`translate(${-noiseShift} ${-noiseShift * 0.6})`}>
            <rect x={0} y={0} width={W + 240} height={H + 240} filter="url(#thermalGrain)" />
          </g>
        )}

        {frame >= 38 && frame <= 62 && (
          <rect x={0} y={scanY} width={W} height={150} fill="url(#scanBand)" />
        )}
      </svg>
    </AbsoluteFill>
  );
};
