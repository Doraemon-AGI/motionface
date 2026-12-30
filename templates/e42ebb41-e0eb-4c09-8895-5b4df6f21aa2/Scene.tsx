import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Windows · 彩色文件夹与手势 (e42ebb41-e0eb-4c09-8895-5b4df6f21aa2)
 * 720×1280 · 30fps · 145 frames (4.83s)
 *
 * Timeline breakdown:
 * - F000..F007: Clean cream stage (#F1EEE7) with top electric-indigo badge ("organize your work")
 *               and centered cyan-to-indigo 3D flat folder with angled white inner sheets.
 * - F007..F022: Bold yellow cartoon hand pointer with black fingernails rises from bottom edge.
 * - F021..F036: Five depth-of-field blurred folders bloom outward around the foreground frame.
 * - F044..F062: Hand arcs up-right (+16°); at F056, all folders snap to pink/coral theme
 *               and badge switches to "color files".
 * - F063..F086: Hand sweeps back left (-11.5°); at F080, all folders snap back to cyan/indigo
 *               and badge switches to "stay clean!".
 * - F092..F097: Inner stacked white papers pop upward from the hero folder as the front flap
 *               opens slightly, while the hand settles right and exits downward (F098..F111).
 * - F109..F123: Dolly zoom-out transition — foreground stage scales down and fades away while
 *               a crisp 3×2 grid of six tidy blue folders expands into place and holds to F144.
 */

const kf = (f: number, input: number[], output: number[]) =>
  interpolate(f, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

type FolderTheme = 'blue' | 'pink';

interface FolderIconProps {
  uid: string;
  theme: FolderTheme;
  /** 0..1 lift of the stacked white sheets inside the folder (activates F092..F097 on hero). */
  paperLift?: number;
  /** 0..1 slight forward opening of the front flap revealing the back bottom lip. */
  openAmount?: number;
}

/**
 * 1:1 geometric recreation of the angled flat-gradient folder (base viewBox 432×350).
 */
const FolderIcon: React.FC<FolderIconProps> = ({
  uid,
  theme,
  paperLift = 0,
  openAmount = 0,
}) => {
  const isPink = theme === 'pink';
  const backColor = isPink ? '#FC6246' : '#472DF7';
  const gradId = `folder-flap-grad-${uid}`;

  // Secondary (rear) white sheet offset
  const p2x = -6 * paperLift;
  const p2y = -22 * paperLift;

  // Primary (front) white sheet offset
  const p1x = 5 * paperLift;
  const p1y = -29 * paperLift;

  // Front flap dynamic vertices for subtle F092..F097 opening
  const tlX = 1 + 4 * openAmount;
  const tlY = 16 + 18 * openAmount;
  const shStartX = 110 + 1 * openAmount;
  const shStartY = 16 + 17 * openAmount;
  const midTopY = 44 + 13 * openAmount;
  const trX = 360 - 6 * openAmount;
  const trY = 40 + 13 * openAmount;
  const brX = 393 - 9 * openAmount;
  const brY = 337 - 12 * openAmount;
  const blX = 21 - 2 * openAmount;
  const blY = 340 - 6 * openAmount;

  const flapPath = [
    `M ${tlX.toFixed(2)} ${tlY.toFixed(2)}`,
    `L ${shStartX.toFixed(2)} ${shStartY.toFixed(2)}`,
    `C ${(shStartX + 14).toFixed(2)} ${shStartY.toFixed(2)}, 129 ${midTopY.toFixed(2)}, 138 ${midTopY.toFixed(2)}`,
    `L ${trX.toFixed(2)} ${trY.toFixed(2)}`,
    `L ${brX.toFixed(2)} ${brY.toFixed(2)}`,
    `L ${blX.toFixed(2)} ${blY.toFixed(2)}`,
    'Z',
  ].join(' ');

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 432 350"
      style={{display: 'block', overflow: 'visible'}}
    >
      <defs>
        {isPink ? (
          <linearGradient id={gradId} x1="20%" y1="18%" x2="82%" y2="93%">
            <stop offset="0%" stopColor="#E1C1E2" />
            <stop offset="44%" stopColor="#E2B5DC" />
            <stop offset="58%" stopColor="#E0A4CF" />
            <stop offset="78%" stopColor="#DE7B88" />
            <stop offset="100%" stopColor="#DC6268" />
          </linearGradient>
        ) : (
          <linearGradient id={gradId} x1="20%" y1="18%" x2="82%" y2="93%">
            <stop offset="0%" stopColor="#AEFBF8" />
            <stop offset="42%" stopColor="#B3E4F2" />
            <stop offset="56%" stopColor="#A8C9F2" />
            <stop offset="76%" stopColor="#7377F4" />
            <stop offset="100%" stopColor="#4230F9" />
          </linearGradient>
        )}
      </defs>

      {/* Layer 1: Back plate + rounded trapezoidal top tab */}
      <path
        d="M 23 339 L 18 36 L 132 34 L 144 12 Q 149 4 160 4 L 267 3 Q 279 3 285 13 L 297 32 L 431 31 L 374 332 Z"
        fill={backColor}
      />

      {/* Layer 2a: Rear stacked white paper (peeks out at top-left when lifted) */}
      {paperLift > 0.01 && (
        <polygon
          points={`${(89 + p2x).toFixed(2)},${(45 + p2y).toFixed(2)} ${(401 + p2x).toFixed(2)},${(39 + p2y).toFixed(2)} ${(383 + p2x).toFixed(2)},${(325 + p2y).toFixed(2)} ${(83 + p2x).toFixed(2)},${(329 + p2y).toFixed(2)}`}
          fill="#F4F7F7"
          stroke="#CFD3D9"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}

      {/* Layer 2b: Primary angled white paper sheet */}
      <polygon
        points={`${(96 + p1x).toFixed(2)},${(43 + p1y).toFixed(2)} ${(410 + p1x).toFixed(2)},${(40 + p1y).toFixed(2)} ${(392 + p1x).toFixed(2)},${(332 + p1y).toFixed(2)} ${(88 + p1x).toFixed(2)},${(334 + p1y).toFixed(2)}`}
        fill="#F7FBFA"
        stroke="#D4D8DE"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Layer 3: Gradient front flap */}
      <path d={flapPath} fill={`url(#${gradId})`} />
    </svg>
  );
};

/**
 * Top electric-indigo sticky badge (120×122, sharp corners except 24px top-right radius).
 */
const TopBadge: React.FC<{mode: 'organize' | 'color' | 'clean'}> = ({mode}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 302,
        top: 221,
        width: 120,
        height: 122,
        backgroundColor: '#4525F4',
        borderRadius: '0 24px 0 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFE000',
        fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif',
        fontWeight: 800,
        userSelect: 'none',
        boxSizing: 'border-box',
      }}
    >
      {mode === 'organize' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            lineHeight: 1.04,
          }}
        >
          <span style={{fontSize: 22.5, letterSpacing: -0.5, marginBottom: 2}}>
            organize
          </span>
          <span style={{fontSize: 31, letterSpacing: -0.6}}>your</span>
          <span style={{fontSize: 31, letterSpacing: -0.6}}>work</span>
        </div>
      )}
      {mode === 'color' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            lineHeight: 1.08,
            fontSize: 32.5,
            letterSpacing: -0.6,
          }}
        >
          <span>color</span>
          <span>files</span>
        </div>
      )}
      {mode === 'clean' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            lineHeight: 1.08,
            fontSize: 31,
            letterSpacing: -0.6,
          }}
        >
          <span>stay</span>
          <span>clean!</span>
        </div>
      )}
    </div>
  );
};

/**
 * Cartoon yellow hand pointer with warm orange side shading, thick black outline,
 * palm crease lines, and black oval fingernails.
 * Coordinate system anchors the index fingernail centroid at (270, 76) inside 430×430.
 */
const HandPointerSVG: React.FC = () => {
  const handOutlinePath = [
    'M 212 222',
    'L 215 84',
    'C 216 52, 232 38, 249 38',
    'C 268 38, 283 54, 285 84',
    'L 290 198',
    'C 316 204, 342 224, 355 245',
    'C 361 249, 364 255, 362 261',
    'C 382 273, 392 298, 387 325',
    'C 382 355, 354 390, 327 412',
    'L 152 411',
    'C 144 380, 92 346, 35 296',
    'C 19 280, 21 256, 37 243',
    'C 52 230, 74 231, 96 244',
    'L 126 263',
    'C 142 224, 158 203, 177 203',
    'C 193 203, 204 211, 212 222',
    'Z',
  ].join(' ');

  return (
    <svg
      width={430}
      height={430}
      viewBox="0 0 430 430"
      style={{display: 'block', overflow: 'visible'}}
    >
      <defs>
        <clipPath id="hand-body-clip">
          <path d={handOutlinePath} />
        </clipPath>
        <linearGradient id="hand-orange-shade" x1="56%" y1="45%" x2="93%" y2="62%">
          <stop offset="0%" stopColor="#FFD843" stopOpacity="0" />
          <stop offset="48%" stopColor="#FFA93A" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#FF712C" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      {/* Base yellow fill + clipped warm orange shading along curled right fingers */}
      <g clipPath="url(#hand-body-clip)">
        <rect x="0" y="0" width="430" height="430" fill="#FFD843" />
        <rect x="210" y="180" width="210" height="240" fill="url(#hand-orange-shade)" />
      </g>

      {/* Bold black outer contour */}
      <path
        d={handOutlinePath}
        fill="none"
        stroke="#0E0D0C"
        strokeWidth="8.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Inner thumb-webbing smile crease & curled finger creases */}
      <path
        d="M 126 263 C 148 286, 182 298, 212 278"
        fill="none"
        stroke="#0E0D0C"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 290 198 C 304 220, 315 242, 319 262"
        fill="none"
        stroke="#0E0D0C"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 355 245 C 364 263, 365 280, 361 296"
        fill="none"
        stroke="#0E0D0C"
        strokeWidth="7.5"
        strokeLinecap="round"
      />

      {/* Glossy solid black fingernails */}
      <ellipse
        cx="270"
        cy="76"
        rx="13.5"
        ry="25"
        fill="#0E0D0C"
        transform="rotate(-3 270 76)"
      />
      <ellipse
        cx="44"
        cy="278"
        rx="20"
        ry="11.5"
        fill="#0E0D0C"
        transform="rotate(26 44 278)"
      />
    </svg>
  );
};

interface FloatingFolderSpec {
  id: string;
  cx: number;
  cy: number;
  scale: number;
  blur: number;
  dx: number;
  dy: number;
}

const FLOATING_SPECS: FloatingFolderSpec[] = [
  {id: 'fl-tl', cx: 2, cy: 244, scale: 0.62, blur: 6.5, dx: 10, dy: -34},
  {id: 'fl-tr', cx: 708, cy: 202, scale: 0.53, blur: 5.5, dx: -34, dy: 4},
  {id: 'fl-bl', cx: 16, cy: 926, scale: 0.44, blur: 4.5, dx: 20, dy: 40},
  {id: 'fl-br', cx: 626, cy: 1012, scale: 0.835, blur: 8.5, dx: -16, dy: 8},
  {id: 'fl-mr', cx: 805, cy: 632, scale: 0.36, blur: 4.2, dx: -44, dy: 18},
];

// Rigid-body hand tracking keyframes anchored at the index fingernail centroid (ix, iy)
const HAND_F = [
  0, 6, 8, 10, 13, 16, 19, 22, 26, 32, 37, 40, 44, 48, 52, 54, 56, 60, 63, 68,
  72, 76, 80, 83, 86, 90, 95, 97, 99, 102, 105, 108, 110, 112,
];
const HAND_IX = [
  374, 374, 373, 372.3, 369.9, 366.4, 363.2, 360.3, 356, 351.8, 350.3, 350.5,
  369.5, 406.8, 449.9, 469.7, 485.4, 499.7, 491, 452.7, 409.7, 371.1, 347.3,
  345.2, 357, 383.5, 422.7, 436.5, 447.3, 456.1, 458.5, 460.6, 468, 472,
];
const HAND_IY = [
  1355, 1345, 1291, 1241.1, 1159.4, 1094.9, 1066, 1061.9, 1051, 1031, 1013.2,
  1006.3, 999, 966.5, 934.8, 930.9, 935.9, 958.9, 976.5, 988.9, 985.7, 983.5,
  983, 983, 982.7, 983, 985.1, 988.8, 1008.1, 1065, 1141.3, 1229.5, 1272, 1338,
];
const HAND_ROT = [
  -3.5, -3.5, -3.2, -3, -2.8, -2.8, -3.1, -2.64, -1.7, -0.8, 0, -0.08, 1.01,
  4.74, 9.8, 12.37, 13.87, 16.04, 14.6, 9.17, 2.52, -4.21, -9.95, -11.55,
  -11.1, -7.4, 0.24, 3.17, 6.07, 9.2, 10.5, 11, 11.2, 11.5,
];

const GRID_COLS = [191, 359.5, 527];
const GRID_ROWS = [518, 707];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Theme & badge text state switches cleanly on F056 and F080
  const theme: FolderTheme = f >= 56 && f < 80 ? 'pink' : 'blue';
  const badgeMode: 'organize' | 'color' | 'clean' =
    f < 56 ? 'organize' : f < 80 ? 'color' : 'clean';

  // Hero folder subtle tilt, vertical response, and F092..F097 paper pop-out
  const heroRot = kf(
    f,
    [0, 36, 44, 48, 52, 55, 56, 60, 72, 76, 80, 84, 88, 96, 108],
    [0, 0.6, 0.7, 2.8, 2.9, 2.0, 0.9, -0.4, -1.2, 0.1, 1.5, -0.2, -2.3, -2.4, -2.3]
  );
  const heroOffsetY = kf(
    f,
    [0, 36, 44, 50, 56, 62, 72, 80, 88, 96, 108],
    [0, -2, -3, 12, 3, 1, 7, 22, 6, -4, -6]
  );
  const paperPop = interpolate(f, [92, 97], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Floating depth-of-field folders bloom (F021..F035) & slow parallax drift (F035..F108)
  const floatAppearProgress = interpolate(f, [21, 35], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const floatOpacity = kf(f, [20.5, 23.5], [0, 1]);
  const floatDrift = kf(f, [35, 108], [0, 1]);

  // Foreground stage zoom-out & fade during F108..F122
  const stageScale = kf(
    f,
    [108, 110, 112, 114, 116, 119, 122],
    [1, 0.91, 0.76, 0.6, 0.48, 0.36, 0.28]
  );
  const stageOpacity = kf(
    f,
    [109, 112, 115, 118, 121, 122],
    [1, 0.7, 0.38, 0.2, 0.07, 0]
  );
  const stageBlur = kf(f, [108, 110, 115, 122], [0, 2.1, 2.8, 3.8]);

  // Hand pointer pose & fast entry/exit motion blur
  const handIx = kf(f, HAND_F, HAND_IX);
  const handIy = kf(f, HAND_F, HAND_IY);
  const handRot = kf(f, HAND_F, HAND_ROT);
  const handMotionBlur =
    f <= 12
      ? kf(f, [7, 11], [2.4, 0])
      : f >= 106
        ? kf(f, [106, 110], [0, 2.2])
        : 0;

  // Back 3×2 organized grid container expansion (F110..F124)
  const gridGroupScale = interpolate(f, [110, 122], [0.58, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F1EEE7',
        overflow: 'hidden',
      }}
    >
      {/* Layer A: Clean 3×2 organized blue folder grid emerging from F110..F144 */}
      {f >= 110 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '359.5px 612.5px',
            transform: `scale(${gridGroupScale})`,
          }}
        >
          {GRID_ROWS.map((ry, rIdx) =>
            GRID_COLS.map((cx, cIdx) => {
              const stagger = cIdx * 1.1 + rIdx * 0.4;
              const s0 = 110 + stagger;
              const s1 = 121.5 + stagger;
              const grow = interpolate(f, [s0, s1], [0.12, 1], {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const itemScale = 0.264 * grow;
              const itemOpacity = kf(f, [s0, s0 + 2.5, s1], [0, 0.68, 1]);
              const itemBlur = kf(f, [s0, s1 - 1, s1 + 1], [3.2, 0.6, 0]);

              if (itemOpacity <= 0.01) {
                return null;
              }

              return (
                <div
                  key={`grid-${rIdx}-${cIdx}`}
                  style={{
                    position: 'absolute',
                    left: cx,
                    top: ry,
                    width: 432,
                    height: 350,
                    transform: `translate(-50%, -50%) scale(${itemScale})`,
                    opacity: itemOpacity,
                    filter: itemBlur > 0.05 ? `blur(${itemBlur}px)` : undefined,
                  }}
                >
                  <FolderIcon uid={`grid-${rIdx}-${cIdx}`} theme="blue" />
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Layer B: Foreground Stage (Hero Folder + Top Badge + 5 Blurred Folders) */}
      {stageOpacity > 0.005 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: '360px 565px',
            transform: `scale(${stageScale})`,
            opacity: stageOpacity,
            filter: stageBlur > 0.05 ? `blur(${stageBlur}px)` : undefined,
          }}
        >
          {/* Top electric-indigo text badge */}
          <TopBadge mode={badgeMode} />

          {/* Center hero folder */}
          <div
            style={{
              position: 'absolute',
              left: 144,
              top: 416 + heroOffsetY,
              width: 432,
              height: 350,
              transformOrigin: '50% 60%',
              transform: `rotate(${heroRot}deg)`,
            }}
          >
            <FolderIcon
              uid="hero"
              theme={theme}
              paperLift={paperPop}
              openAmount={paperPop}
            />
          </div>

          {/* 5 surrounding depth-of-field blurred folders */}
          {f >= 21 &&
            FLOATING_SPECS.map((spec) => {
              const curScale =
                spec.scale * (0.08 + 0.92 * floatAppearProgress);
              const pullIn = 1 - floatAppearProgress;
              const x =
                spec.cx +
                (360 - spec.cx) * 0.16 * pullIn +
                spec.dx * floatDrift;
              const y =
                spec.cy +
                (590 - spec.cy) * 0.16 * pullIn +
                spec.dy * floatDrift;

              return (
                <div
                  key={spec.id}
                  style={{
                    position: 'absolute',
                    left: x,
                    top: y,
                    width: 432,
                    height: 350,
                    transform: `translate(-50%, -50%) scale(${curScale})`,
                    opacity: floatOpacity,
                    filter: `blur(${spec.blur}px)`,
                    pointerEvents: 'none',
                  }}
                >
                  <FolderIcon uid={spec.id} theme={theme} />
                </div>
              );
            })}
        </div>
      )}

      {/* Layer C: Foreground Cartoon Hand Pointer (F007..F111) */}
      {f >= 7 && f <= 111 && (
        <div
          style={{
            position: 'absolute',
            left: handIx - 270,
            top: handIy - 76,
            width: 430,
            height: 430,
            transformOrigin: '270px 76px',
            transform: `rotate(${handRot}deg)`,
            filter:
              handMotionBlur > 0.05 ? `blur(${handMotionBlur}px)` : undefined,
            pointerEvents: 'none',
          }}
        >
          <HandPointerSVG />
        </div>
      )}
    </AbsoluteFill>
  );
};
