import React from 'react';
import {interpolate, spring, useCurrentFrame} from 'remotion';
import {FragpunkLogo} from './Logo';
import {
  C,
  CONFETTI_COLORS,
  DIVIDER_H,
  DURATION,
  FPS,
  HEADER_H,
  HEIGHT,
  PANEL_H,
  WIDTH,
  clamp,
  easeIn,
  easeInOut,
  easeOut,
  hash,
  ramp,
} from './theme';

const FONT =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif';

type Variant = 'original' | 'procedural';

const ZIG_RAYS = [
  'M 540 304 L 440 232 L 356 268 L 238 148 L 96 188 L -60 72',
  'M 540 304 L 642 222 L 742 258 L 862 138 L 984 180 L 1140 58',
  'M 540 304 L 430 380 L 338 342 L 218 470 L 96 430 L -60 552',
  'M 540 304 L 650 382 L 752 342 L 872 470 L 992 430 L 1140 553',
];

const GLITCH_WINDOWS = [
  {s: 45, e: 49, p: 0},
  {s: 49, e: 53, p: 1},
  {s: 53, e: 57, p: 2},
  {s: 57, e: 61, p: 3},
  {s: 64, e: 66, p: 0},
  {s: 69, e: 71, p: 1},
  {s: 82, e: 84, p: 2},
  {s: 91, e: 93, p: 3},
];

const WIPES = [
  {s: 43, e: 47, x: -620, y: 80, dx: 700, pts: '0,0 560,0 440,470 0,470'},
  {s: 57, e: 61, x: 1120, y: 50, dx: -700, pts: '0,0 560,0 420,480 0,360'},
  {s: 65, e: 69, x: 180, y: 760, dx: 0, pts: '0,0 680,0 420,-420 0,-300', dy: -520},
  {s: 83, e: 87, x: -520, y: -140, dx: 620, pts: '0,0 520,0 380,420 0,300', dy: 220},
  {s: 91, e: 95, x: 900, y: 680, dx: -320, pts: '0,0 460,0 360,-400 0,-260', dy: -300},
];

const PanelBackground: React.FC<{variant: Variant; frame: number}> = ({
  variant,
  frame,
}) => {
  const shift = frame * 0.12;
  const flip = variant === 'procedural';
  return (
    <g>
      <rect x={0} y={0} width={WIDTH} height={PANEL_H} fill="#0c0e10" />
      <g transform={`translate(${flip ? -shift : shift} 0)`}>
        <polygon
          points="-160,610 340,260 1180,-80 1220,110 420,470 -120,700"
          fill="#0a0c0e"
        />
        <polygon
          points="-120,120 520,-60 1180,220 1180,330 480,70 -120,250"
          fill="#101719"
          opacity={0.72}
        />
        <polygon
          points="-120,440 660,180 1220,430 1220,540 620,300 -120,560"
          fill="#0f1718"
          opacity={0.5}
        />
        <polygon
          points="40,610 500,340 900,560 620,660"
          fill="#111d1c"
          opacity={0.45}
        />
        <polygon
          points="740,-40 1180,100 1180,260 820,110"
          fill="#120f10"
          opacity={0.55}
        />
        <polyline
          points="-100,408 540,210 1160,410"
          fill="none"
          stroke="#24302e"
          strokeWidth={1.2}
          opacity={0.32}
        />
        <polyline
          points="-60,540 540,340 1160,540"
          fill="none"
          stroke="#1c2626"
          strokeWidth={1}
          opacity={0.28}
        />
      </g>
    </g>
  );
};

const AmbientDust: React.FC<{frame: number; variant: Variant}> = ({
  frame,
  variant,
}) => (
  <g>
    {Array.from({length: 34}, (_, i) => {
      const seed = i + (variant === 'procedural' ? 100 : 0);
      const x = hash(seed * 3 + 1) * WIDTH + Math.sin(frame * 0.03 + i) * 6;
      const y = hash(seed * 3 + 2) * PANEL_H + frame * (0.12 + hash(seed * 7) * 0.2);
      const yy = y % (PANEL_H + 20) - 10;
      const r = 1 + hash(seed * 5 + 3) * 3.2;
      const alpha =
        (0.12 + 0.4 * hash(seed * 11)) *
        (frame < 6 ? ramp(frame, 0, 6) : 1) *
        (1 - ramp(frame, 105, 119));
      const color = CONFETTI_COLORS[Math.floor(hash(seed * 13) * CONFETTI_COLORS.length)];
      return hash(seed * 17) > 0.65 ? (
        <polygon
          key={i}
          points={`${x},${yy - r} ${x + r},${yy + r} ${x - r},${yy + r}`}
          fill={color}
          opacity={alpha}
          transform={`rotate(${frame * 1.5 + i * 37} ${x} ${yy})`}
        />
      ) : (
        <circle key={i} cx={x} cy={yy} r={r * 0.6} fill={color} opacity={alpha} />
      );
    })}
  </g>
);

const SweepLine: React.FC<{frame: number; idPrefix: string}> = ({
  frame,
  idPrefix,
}) => {
  const p = easeOut(ramp(frame, 2, 14));
  const fade = 1 - ramp(frame, 12, 18);
  if (fade <= 0 || p <= 0) return null;
  const d =
    'M -40 602 C 150 510, 300 420, 470 346 S 800 214, 1140 74';
  return (
    <g opacity={fade}>
      <defs>
        <linearGradient id={`${idPrefix}-sweep`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#42ff1c" />
          <stop offset="58%" stopColor="#a8ff30" />
          <stop offset="86%" stopColor="#f4ff4a" />
          <stop offset="100%" stopColor="#ff9a2e" />
        </linearGradient>
        <filter id={`${idPrefix}-sweepglow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={`url(#${idPrefix}-sweep)`}
        strokeWidth={18}
        strokeLinecap="round"
        opacity={0.45}
        filter={`url(#${idPrefix}-sweepglow)`}
        strokeDasharray="1500"
        strokeDashoffset={1500 * (1 - p)}
      />
      <path
        d={d}
        fill="none"
        stroke={`url(#${idPrefix}-sweep)`}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray="1500"
        strokeDashoffset={1500 * (1 - p)}
      />
    </g>
  );
};

const Starburst: React.FC<{frame: number}> = ({frame}) => {
  const grow = easeOut(ramp(frame, 4, 9));
  const fade = 1 - ramp(frame, 9, 12);
  if (grow <= 0 || fade <= 0) return null;
  const cx = 615;
  const cy = 268;
  const rot = frame * 6;
  return (
    <g opacity={fade} transform={`rotate(${rot} ${cx} ${cy})`}>
      {Array.from({length: 16}, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const len = (36 + hash(i * 9 + 3) * 76) * grow;
        const color =
          i % 4 === 0 ? C.magenta : i % 3 === 0 ? C.white : C.lime;
        return (
          <line
            key={i}
            x1={cx + Math.cos(a) * 5}
            y1={cy + Math.sin(a) * 5}
            x2={cx + Math.cos(a) * len}
            y2={cy + Math.sin(a) * len}
            stroke={color}
            strokeWidth={i % 3 === 0 ? 2.6 : 1.5}
            opacity={0.85}
          />
        );
      })}
      <polygon
        points={`${cx},${cy - 24 * grow} ${cx + 6 * grow},${cy - 6 * grow} ${cx + 24 * grow},${cy} ${cx + 6 * grow},${cy + 6 * grow} ${cx},${cy + 24 * grow} ${cx - 6 * grow},${cy + 6 * grow} ${cx - 24 * grow},${cy} ${cx - 6 * grow},${cy - 6 * grow}`}
        fill={C.white}
      />
    </g>
  );
};

const ThinZigzags: React.FC<{frame: number}> = ({frame}) => {
  const p = easeOut(ramp(frame, 8, 15));
  const fade = 1 - ramp(frame, 14, 19);
  if (fade <= 0 || p <= 0) return null;
  const paths = [
    'M 466 318 L 482 276 L 512 288 L 500 240 L 536 254 L 522 212 L 562 224',
    'M 292 226 L 348 196 L 332 170 L 386 152 L 368 126 L 420 112',
    'M 610 244 L 658 218 L 644 190 L 702 178 L 688 150 L 740 140',
    'M 300 470 L 360 436 L 344 410 L 404 392 L 388 364',
  ];
  return (
    <g opacity={fade}>
      {paths.map((d, i) => {
        const q = easeOut(ramp(frame, 8 + i * 0.8, 14 + i * 0.8));
        return (
          <g key={i}>
            <path
              d={d}
              fill="none"
              stroke={C.cyan}
              strokeWidth={3}
              transform="translate(-3 0)"
              opacity={0.5}
              strokeDasharray="600"
              strokeDashoffset={600 * (1 - q)}
            />
            <path
              d={d}
              fill="none"
              stroke={C.magenta}
              strokeWidth={3}
              transform="translate(3 0)"
              opacity={0.5}
              strokeDasharray="600"
              strokeDashoffset={600 * (1 - q)}
            />
            <path
              d={d}
              fill="none"
              stroke="#f4ffd0"
              strokeWidth={2.2}
              strokeDasharray="600"
              strokeDashoffset={600 * (1 - q)}
            />
          </g>
        );
      })}
      <path
        d="M 540 304 Q 660 250 830 190"
        fill="none"
        stroke={C.lime}
        strokeWidth={2}
        opacity={p * 0.6}
      />
    </g>
  );
};

const ZigBurst: React.FC<{frame: number; idPrefix: string; variant: Variant}> = ({
  frame,
  idPrefix,
  variant,
}) => {
  const appear = easeOut(ramp(frame, 13, 17));
  const fade = 1 - ramp(frame, 23, 30);
  if (appear <= 0 || fade <= 0) return null;
  const scale = 0.42 + 0.72 * easeOut(ramp(frame, 13, 24));
  const streakFade = ramp(frame, 14, 17) * (1 - ramp(frame, 22, 26));
  return (
    <g opacity={fade}>
      <defs>
        <linearGradient id={`${idPrefix}-zig`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b8ff36" />
          <stop offset="45%" stopColor="#6bff2a" />
          <stop offset="100%" stopColor="#eaff54" />
        </linearGradient>
        <filter id={`${idPrefix}-zigglow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <g transform={`translate(540 304) scale(${scale}) translate(-540 -304)`}>
        {ZIG_RAYS.map((d, i) => (
          <g key={i}>
            <path
              d={d}
              fill="none"
              stroke={C.cyan}
              strokeWidth={36}
              strokeLinejoin="miter"
              transform="translate(-6 -3)"
              opacity={0.42 * appear}
            />
            <path
              d={d}
              fill="none"
              stroke={C.magenta}
              strokeWidth={36}
              strokeLinejoin="miter"
              transform="translate(6 3)"
              opacity={0.38 * appear}
            />
            <path
              d={d}
              fill="none"
              stroke={`url(#${idPrefix}-zig)`}
              strokeWidth={variant === 'procedural' ? 30 : 36}
              strokeLinejoin="miter"
              opacity={appear}
            />
            <path
              d={d}
              fill="none"
              stroke="#f6ffc8"
              strokeWidth={9}
              strokeLinejoin="miter"
              opacity={0.55 * appear}
            />
          </g>
        ))}
        {/* radial thin beams */}
        {Array.from({length: 8}, (_, i) => {
          const a = (i / 8) * Math.PI * 2 + 0.2;
          return (
            <line
              key={`b${i}`}
              x1={540 + Math.cos(a) * 120}
              y1={304 + Math.sin(a) * 120}
              x2={540 + Math.cos(a) * 430}
              y2={304 + Math.sin(a) * 430}
              stroke={C.lime}
              strokeWidth={3}
              opacity={0.45 * appear}
            />
          );
        })}
      </g>
      {/* magenta diagonal streak */}
      <line
        x1={-60}
        y1={440}
        x2={1140}
        y2={242}
        stroke={C.magenta}
        strokeWidth={variant === 'procedural' ? 16 : 12}
        opacity={streakFade}
      />
      <line
        x1={-60}
        y1={440}
        x2={1140}
        y2={242}
        stroke="#ff9ce9"
        strokeWidth={4}
        opacity={streakFade * 0.7}
      />
    </g>
  );
};

const Orb: React.FC<{frame: number; idPrefix: string; variant: Variant}> = ({
  frame,
  idPrefix,
  variant,
}) => {
  const grow = easeOut(ramp(frame, 16, 20));
  const fade = 1 - ramp(frame, 20, 23);
  if (grow <= 0 || fade <= 0) return null;
  const r = 32 + 168 * grow;
  const cx = 540;
  const cy = 304;
  return (
    <g opacity={fade}>
      <defs>
        <radialGradient id={`${idPrefix}-orb`}>
          {variant === 'procedural' ? (
            <>
              <stop offset="0%" stopColor="#0d100f" />
              <stop offset="52%" stopColor="#1c211b" />
              <stop offset="72%" stopColor="#becf9a" stopOpacity="0.92" />
              <stop offset="88%" stopColor="#d8f6bd" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#9dff70" stopOpacity="0" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#f6fff4" />
              <stop offset="76%" stopColor="#d4ffc4" stopOpacity="0.92" />
              <stop offset="92%" stopColor="#9dff78" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8cff72" stopOpacity="0" />
            </>
          )}
        </radialGradient>
        <filter id={`${idPrefix}-orbglow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <circle
        cx={cx}
        cy={cy}
        r={r * 1.04}
        fill={C.lime}
        opacity={0.42 * grow}
        filter={`url(#${idPrefix}-orbglow)`}
      />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${idPrefix}-orb)`} />
      <circle
        cx={cx}
        cy={cy}
        r={r * (variant === 'procedural' ? 0.92 : 0.98)}
        fill="none"
        stroke={variant === 'procedural' ? '#d8ffae' : '#eaffdc'}
        strokeWidth={3}
        opacity={0.9 * grow}
      />
      {variant === 'procedural' && (
        <>
          <circle
            cx={cx}
            cy={cy}
            r={r * 0.55}
            fill="#0a0d0c"
            opacity={0.88}
            stroke="#b6f0bc"
            strokeWidth={2}
          />
          {Array.from({length: 12}, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + frame * 0.02;
            return (
              <polygon
                key={i}
                points={`${cx + Math.cos(a) * r * 0.7},${cy + Math.sin(a) * r * 0.7 - 6} ${cx + Math.cos(a) * r * 0.7 + 5},${cy + Math.sin(a) * r * 0.7 + 5} ${cx + Math.cos(a) * r * 0.7 - 5},${cy + Math.sin(a) * r * 0.7 + 5}`}
                fill={CONFETTI_COLORS[i % CONFETTI_COLORS.length]}
                opacity={0.8}
              />
            );
          })}
        </>
      )}
    </g>
  );
};

const ConfettiShatter: React.FC<{
  frame: number;
  idPrefix: string;
  variant: Variant;
}> = ({frame, idPrefix, variant}) => {
  const burst = easeOut(ramp(frame, 19, 28));
  const fade = 1 - ramp(frame, 30, 40);
  const ghostFade =
    ramp(frame, 21, 25) * (1 - ramp(frame, 28, 33)) * (variant === 'original' ? 1 : 0.45);
  if (burst <= 0 || fade <= 0) return null;
  const cx = 540;
  const cy = 304;

  return (
    <g opacity={fade}>
      <defs>
        <pattern
          id={`${idPrefix}-dots`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2.5" cy="2.5" r="1.8" fill="#ff2bd6" opacity="0.85" />
          <circle cx="6.5" cy="6.5" r="1.2" fill="#38e8ff" opacity="0.7" />
        </pattern>
      </defs>

      {/* halftone logo ghost behind the shards */}
      {ghostFade > 0 && (
        <FragpunkLogo
          idPrefix={`${idPrefix}-ghost`}
          flatFill={`url(#${idPrefix}-dots)`}
          opacity={ghostFade * 0.85}
          scaleX={1.04}
          scaleY={1.04}
          glow={0}
        />
      )}

      {Array.from({length: 56}, (_, i) => {
        const seed = i + (variant === 'procedural' ? 200 : 0);
        const angle = hash(seed * 5 + 1) * Math.PI * 2;
        const dist = (12 + 195 * hash(seed * 5 + 2)) * burst;
        const size = 10 + 34 * hash(seed * 5 + 3);
        const spin = (hash(seed * 5 + 4) - 0.5) * 240 + frame * (1 + hash(seed * 7) * 3);
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist * 0.72;
        const color = CONFETTI_COLORS[Math.floor(hash(seed * 11) * CONFETTI_COLORS.length)];
        const kind = Math.floor(hash(seed * 13) * 3);
        const pts =
          kind === 0
            ? `0,${-size} ${size * 0.9},${size * 0.7} ${-size * 0.8},${size * 0.5}`
            : kind === 1
              ? `0,${-size * 0.8} ${size},${-size * 0.2} ${size * 0.55},${size} ${-size * 0.9},${size * 0.4}`
              : `0,${-size} ${size * 0.7},0 0,${size} ${-size * 0.7},0`;
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${spin})`}>
            <polygon points={pts} fill={color} />
            {i % 5 === 0 && <polygon points={pts} fill={`url(#${idPrefix}-dots)`} opacity={0.6} />}
          </g>
        );
      })}

      {/* fine scattered triangular debris */}
      {Array.from({length: 36}, (_, i) => {
        const seed = i + (variant === 'procedural' ? 400 : 0);
        const angle = hash(seed * 7 + 5) * Math.PI * 2;
        const dist = (120 + 460 * hash(seed * 3 + 6)) * burst;
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist * 0.65;
        const s = 3 + hash(seed * 9) * 8;
        const color = CONFETTI_COLORS[Math.floor(hash(seed * 19) * CONFETTI_COLORS.length)];
        return (
          <polygon
            key={`d${i}`}
            points={`${px},${py - s} ${px + s},${py + s} ${px - s},${py + s}`}
            fill={color}
            opacity={0.9}
            transform={`rotate(${frame * 4 + i * 41} ${px} ${py})`}
          />
        );
      })}
    </g>
  );
};

const DarkWipes: React.FC<{frame: number}> = ({frame}) => (
  <g>
    {WIPES.map((w, i) => {
      const p = ramp(frame, w.s, w.e);
      if (p <= 0 || p >= 1) return null;
      const q = easeInOut(p);
      const alpha = Math.sin(p * Math.PI) * 0.88;
      return (
        <g
          key={i}
          transform={`translate(${w.x + w.dx * q} ${w.y + (w.dy ?? 0) * q})`}
          opacity={alpha}
        >
          <polygon points={w.pts} fill="#202325" />
        </g>
      );
    })}
  </g>
);

const Stage: React.FC<{frame: number; variant: Variant}> = ({frame, variant}) => {
  const idPrefix = variant === 'original' ? 'og' : 'pg';
  const enterOpacity = ramp(frame, 27, 31);
  const exitOpacity = 1 - ramp(frame, 98, 100);
  const logoOpacity = enterOpacity * exitOpacity;
  const springVal = spring({
    frame: Math.max(0, frame - 27),
    fps: FPS,
    config: {damping: 13, stiffness: 165, mass: 0.72},
  });
  const enterScale = interpolate(springVal, [0, 1], [1.22, 1]);
  const collapse = easeIn(ramp(frame, 96, 99));
  const scaleX = enterScale * (1 + 0.03 * collapse);
  const scaleY = enterScale * (1 - collapse * 0.99);

  let glitch = 0;
  let glitchPhase = 0;
  for (const w of GLITCH_WINDOWS) {
    if (frame >= w.s && frame <= w.e) {
      const pulse = Math.min(ramp(frame, w.s, w.s + 0.5), 1 - ramp(frame, w.e - 0.5, w.e));
      if (pulse > glitch) {
        glitch = pulse * (variant === 'procedural' ? 0.82 : 0.95);
        glitchPhase = w.p + (variant === 'procedural' ? 1 : 0);
      }
    }
  }

  const jitterX = frame < 32 ? (hash(Math.floor(frame / 2) * 17 + (variant === 'procedural' ? 50 : 0)) - 0.5) * 5 : 0;
  const jitterY = frame < 32 ? (hash(Math.floor(frame / 2) * 23 + (variant === 'procedural' ? 70 : 0)) - 0.5) * 4 : 0;

  const lineP = ramp(frame, 96, 101);
  const lineFade = ramp(frame, 96, 97) * (1 - ramp(frame, 100, 103));
  const lineHalf = 420 * (1 - easeInOut(ramp(frame, 98, 102)));

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${PANEL_H}`}
      width={WIDTH}
      height={PANEL_H}
      style={{display: 'block'}}
    >
      <PanelBackground variant={variant} frame={frame} />
      <AmbientDust frame={frame} variant={variant} />
      <SweepLine frame={frame} idPrefix={idPrefix} />
      <Starburst frame={frame} />
      <ThinZigzags frame={frame} />
      <ZigBurst frame={frame} idPrefix={idPrefix} variant={variant} />
      <Orb frame={frame} idPrefix={idPrefix} variant={variant} />
      <ConfettiShatter frame={frame} idPrefix={idPrefix} variant={variant} />

      {logoOpacity > 0 && (
        <FragpunkLogo
          idPrefix={`${idPrefix}-logo`}
          opacity={logoOpacity}
          glitch={glitch}
          glitchPhase={glitchPhase}
          scaleX={scaleX}
          scaleY={scaleY}
          x={540 + jitterX}
          y={304 + jitterY}
        />
      )}

      <DarkWipes frame={frame} />

      {/* final horizontal collapse streak */}
      {lineFade > 0 && lineP > 0 && (
        <g opacity={lineFade}>
          <rect
            x={540 - lineHalf}
            y={302}
            width={lineHalf * 2}
            height={4}
            fill={C.limeHot}
            rx={2}
          />
          <rect
            x={540 - lineHalf * 0.7}
            y={301}
            width={lineHalf * 1.4}
            height={2}
            fill="#f4ffc0"
            opacity={0.8}
          />
        </g>
      )}
    </svg>
  );
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const f = Math.min(frame, DURATION - 1);

  return (
    <div
      style={{
        width: WIDTH,
        height: HEIGHT,
        position: 'relative',
        overflow: 'hidden',
        background: C.chrome,
        fontFamily: FONT,
        color: C.white,
        userSelect: 'none',
      }}
    >
      {/* top chrome */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: WIDTH,
          height: HEADER_H,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          boxSizing: 'border-box',
          background: C.chrome,
          borderBottom: '1px solid #1b2227',
        }}
      >
        <span style={{fontSize: 30, fontWeight: 500, letterSpacing: 1.2}}>
          原片 / ORIGINAL
        </span>
        <span style={{fontSize: 25, fontWeight: 400, color: '#e6ecea'}}>
          UP主：太阳鸽鸽棒
        </span>
      </div>

      {/* top panel: original */}
      <div
        style={{
          position: 'absolute',
          top: HEADER_H,
          left: 0,
          width: WIDTH,
          height: PANEL_H,
          overflow: 'hidden',
        }}
      >
        <Stage frame={f} variant="original" />
      </div>

      {/* divider */}
      <div
        style={{
          position: 'absolute',
          top: HEADER_H + PANEL_H,
          left: 0,
          width: WIDTH,
          height: DIVIDER_H,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          boxSizing: 'border-box',
          background: C.divider,
          borderTop: '1px solid #1d2b20',
          borderBottom: '1px solid #1d2b20',
        }}
      >
        <span style={{fontSize: 27, fontWeight: 500, color: C.limeText, letterSpacing: 0.8}}>
          程序化复刻 / PROCEDURAL
        </span>
        <span style={{fontSize: 23, fontWeight: 400, color: '#d6ddd9'}}>
          HyperFrames + GLSL
        </span>
      </div>

      {/* bottom panel: procedural */}
      <div
        style={{
          position: 'absolute',
          top: HEADER_H + PANEL_H + DIVIDER_H,
          left: 0,
          width: WIDTH,
          height: PANEL_H,
          overflow: 'hidden',
        }}
      >
        <Stage frame={f} variant="procedural" />
      </div>

      {/* footer */}
      <div
        style={{
          position: 'absolute',
          top: HEADER_H + PANEL_H * 2 + DIVIDER_H,
          left: 0,
          width: WIDTH,
          height: HEIGHT - (HEADER_H + PANEL_H * 2 + DIVIDER_H),
          background: C.chrome,
          borderTop: '1px solid #1b2227',
          padding: '9px 28px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        <div style={{fontSize: 21, color: '#e9efec', lineHeight: 1.18}}>
          原视频：【AE教程】极致动感！界外狂潮动态logo动画来了，纯AE制作，100%学会
        </div>
        <div style={{fontSize: 20, color: '#cdd5d2', lineHeight: 1.18}}>
          来源：Bilibili · 太阳鸽鸽棒 · BV1CU57zCEtn
        </div>
        <div style={{fontSize: 19, color: '#999e83', lineHeight: 1.18}}>
          音轨取自原片前 4 秒；上下画面同步播放；已裁去重复开头
        </div>
      </div>
    </div>
  );
};
