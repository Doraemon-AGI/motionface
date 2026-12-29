import React from 'react';
import {C} from './theme';

/** Angular graffiti paths of the FRAGPUNK wordmark in a 1000x380 coordinate space. */
const GLYPHS: string[] = [
  // F — slanted top wedge
  'M 58 68 L 286 86 L 274 110 L 128 98 L 108 120 L 66 114 L 92 92 Z',
  // F — middle crossbar
  'M 92 140 L 244 156 L 235 178 L 84 162 Z',
  // F — long slanted stem with sharp tail
  'M 118 96 L 156 92 L 210 318 L 180 292 L 166 244 L 140 156 Z',
  // R — stem
  'M 208 130 L 250 124 L 282 300 L 250 274 Z',
  // R — angular bowl
  'M 216 128 L 318 146 L 288 208 L 254 196 L 300 154 L 230 150 Z',
  // R — kicked leg
  'M 264 192 L 362 290 L 322 274 L 246 210 Z',
  // A — left rising leg
  'M 296 158 L 338 148 L 374 286 L 342 266 Z',
  // A — right leg
  'M 338 148 L 424 276 L 386 258 L 322 180 Z',
  // A — crossbar
  'M 318 222 L 402 212 L 410 232 L 314 242 Z',
  // G/P junction — sweeping G tail
  'M 424 232 L 542 140 L 558 164 L 480 250 L 434 264 Z',
  // P — tall slanted stem with bottom blade
  'M 520 276 L 566 62 L 606 52 L 558 288 L 528 328 Z',
  // P — big top wedge
  'M 562 62 L 708 36 L 692 78 L 592 98 Z',
  // P — triangular bowl
  'M 584 92 L 690 66 L 650 156 L 576 166 L 600 130 L 650 118 L 656 90 L 590 110 Z',
  // U — left bar
  'M 594 166 L 632 158 L 656 274 L 622 264 Z',
  // U — jagged bottom
  'M 622 264 L 656 274 L 714 192 L 702 266 L 660 308 L 624 292 Z',
  // U — right spike
  'M 692 148 L 728 140 L 716 234 L 696 220 Z',
  // N — left stem
  'M 714 134 L 752 126 L 778 274 L 744 260 Z',
  // N — diagonal stroke
  'M 744 132 L 826 106 L 802 262 L 770 248 L 788 152 L 752 166 Z',
  // N — right stem
  'M 798 122 L 838 110 L 860 252 L 826 240 Z',
  // K — stem
  'M 810 62 L 852 54 L 884 272 L 848 250 Z',
  // K — upper arm
  'M 846 160 L 926 72 L 942 92 L 868 190 Z',
  // K — lower arm
  'M 854 176 L 938 228 L 918 250 L 842 198 Z',
  // accents — sharp graffiti shards
  'M 914 146 L 968 114 L 956 146 L 926 170 Z',
  'M 44 150 L 78 138 L 60 176 Z',
  'M 470 336 L 494 288 L 512 346 Z',
  'M 280 296 L 304 280 L 312 312 Z',
];

const G_RING =
  'M 382 52 L 402 36 L 400 62 L 452 46 L 502 68 L 528 114 L 514 168 L 478 216 L 430 238 L 384 210 L 362 160 L 366 106 Z ' +
  'M 406 92 L 444 78 L 484 92 L 498 130 L 482 174 L 444 196 L 404 182 L 386 138 Z';

const SKULL_DETAILS: string[] = [
  // horns
  'M 366 78 L 328 100 L 356 110 Z',
  'M 476 44 L 500 26 L 498 62 Z',
  // eyes
  'M 408 108 L 438 104 L 423 134 Z',
  'M 452 104 L 482 112 L 464 136 Z',
  // nose
  'M 438 136 L 450 136 L 444 149 Z',
  // jagged teeth
  'M 410 152 L 422 167 L 433 152 L 444 169 L 455 152 L 467 167 L 478 152 L 471 181 L 418 181 Z',
];

const Shapes: React.FC<{fill: string}> = ({fill}) => (
  <>
    {GLYPHS.map((d, i) => (
      <path key={i} d={d} fill={fill} />
    ))}
    <path d={G_RING} fill={fill} fillRule="evenodd" />
    {SKULL_DETAILS.map((d, i) => (
      <path key={`s${i}`} d={d} fill={fill} />
    ))}
  </>
);

const GLITCH_BANDS = [
  {y: 24, h: 66, color: C.cyan, dx: -16},
  {y: 90, h: 56, color: C.purple, dx: 14},
  {y: 146, h: 54, color: C.limeHot, dx: -9},
  {y: 200, h: 62, color: C.orange, dx: 20},
  {y: 262, h: 86, color: C.magenta, dx: -13},
];

const GLITCH_SETS = [
  [C.cyan, C.purple, C.limeHot, C.orange, C.cyan],
  [C.purple, C.cyan, C.yellow, C.magenta, C.orange],
  [C.lime, C.cyan, C.orange, C.magenta, C.blue],
  [C.cyan, C.magenta, C.limeHot, C.purple, C.orange],
];

export type FragpunkLogoProps = {
  idPrefix: string;
  glitch?: number;
  glitchPhase?: number;
  opacity?: number;
  scaleX?: number;
  scaleY?: number;
  x?: number;
  y?: number;
  glow?: number;
  flatFill?: string;
};

export const FragpunkLogo: React.FC<FragpunkLogoProps> = ({
  idPrefix,
  glitch = 0,
  glitchPhase = 0,
  opacity = 1,
  scaleX = 1,
  scaleY = 1,
  x = 540,
  y = 304,
  glow = 1,
  flatFill,
}) => {
  const gradId = `${idPrefix}-lime`;
  const glowId = `${idPrefix}-glow`;
  const clipBase = `${idPrefix}-band`;

  return (
    <g
      opacity={opacity}
      transform={`translate(${x} ${y}) rotate(-6) scale(${scaleX * 0.72} ${scaleY * 0.72}) translate(-500 -190)`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="95%" y2="100%">
          <stop offset="0%" stopColor="#e6ff62" />
          <stop offset="38%" stopColor="#b9ff3c" />
          <stop offset="72%" stopColor="#86ff33" />
          <stop offset="100%" stopColor="#62f536" />
        </linearGradient>
        <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        {GLITCH_BANDS.map((b, i) => (
          <clipPath id={`${clipBase}${i}`} key={i}>
            <rect x={-30} y={b.y} width={1060} height={b.h} />
          </clipPath>
        ))}
      </defs>

      {/* soft neon bloom */}
      {glow > 0 && (
        <g
          filter={`url(#${glowId})`}
          opacity={0.28 * glow}
          transform="translate(0 0)"
        >
          <Shapes fill={C.lime} />
        </g>
      )}

      {!flatFill && (
        <>
          {/* chromatic aberration fringes */}
          <g opacity={0.42} transform="translate(-3.5 -1.5)">
            <Shapes fill={C.cyan} />
          </g>
          <g opacity={0.4} transform="translate(3.5 1.5)">
            <Shapes fill={C.magenta} />
          </g>
        </>
      )}

      {/* main lime wordmark */}
      <Shapes fill={flatFill ?? `url(#${gradId})`} />

      {/* horizontal colour-slice glitch bursts */}
      {glitch > 0.01 && (
        <g opacity={glitch}>
          {GLITCH_BANDS.map((b, i) => {
            const palette = GLITCH_SETS[glitchPhase % GLITCH_SETS.length];
            const shift = b.dx * (0.6 + 0.6 * (glitch % 1));
            return (
              <g key={i} clipPath={`url(#${clipBase}${i})`}>
                <rect
                  x={-40}
                  y={b.y}
                  width={1080}
                  height={b.h}
                  fill="#080a0b"
                  opacity={0.55 * glitch}
                />
                <g transform={`translate(${shift} 0)`}>
                  <Shapes fill={palette[i]} />
                </g>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};
