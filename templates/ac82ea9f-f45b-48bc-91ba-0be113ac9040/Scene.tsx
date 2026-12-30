import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Mindset · FrameCo 动态思维模式 · Remotion 复刻
 * 720×1280 / 60fps / 592 frames (9.87s)
 *
 * Act 1 (0..155): "our br[brain]ins operates in two distinct modes" on clean light paper.
 * Act 2 (155..365): Sculpted coral-red 3D brain glides in on the right; italic serif
 *   System 1 traits ("· Fast / · Automatic / · Unconscious") appear top-left.
 * Act 3 (365..592): Brain shifts upper-left along a sweeping architectural grey arc;
 *   System 2 traits ("· Slow / · Conscious / · Effortfull") appear bottom-right.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';

const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

const StylizedBrain: React.FC<{colorMode: 'grey' | 'coral'; size: number}> = ({
  colorMode,
  size,
}) => {
  const base = colorMode === 'coral' ? '#DF5A4E' : '#8A8A8A';
  const hi = colorMode === 'coral' ? '#F38B7E' : '#AEAEAE';
  const fold = colorMode === 'coral' ? '#8F241C' : '#4E4E4E';
  const stem = colorMode === 'coral' ? '#C94B40' : '#737373';

  return (
    <svg
      width={size}
      height={size * 0.86}
      viewBox="0 0 320 275"
      style={{filter: 'drop-shadow(0 18px 28px rgba(40, 20, 18, 0.16))'}}
    >
      <defs>
        <radialGradient id={`br-grad-${colorMode}`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor={hi} />
          <stop offset="58%" stopColor={base} />
          <stop offset="100%" stopColor={fold} />
        </radialGradient>
      </defs>

      {/* Cerebellum & brainstem */}
      <ellipse cx={218} cy={205} rx={48} ry={34} fill={stem} />
      <path
        d="M 185 206 H 252 M 190 218 H 246 M 196 194 H 242"
        stroke={fold}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <path d="M 176 210 L 190 262 L 214 256 L 198 206 Z" fill={stem} />

      {/* Main cerebral hemisphere silhouette */}
      <path
        d="M 46 164 C 24 152, 18 116, 38 92 C 44 58, 78 32, 118 28 C 156 16, 208 22, 244 48 C 282 72, 298 118, 282 158 C 268 188, 232 198, 190 194 C 154 202, 112 204, 82 186 C 64 184, 52 174, 46 164 Z"
        fill={`url(#br-grad-${colorMode})`}
      />

      {/* Sulci / cortical gyri folds */}
      <g fill="none" stroke={fold} strokeWidth={5.5} strokeLinecap="round" opacity={0.78}>
        <path d="M 62 118 C 78 96, 114 96, 126 118 C 138 140, 168 136, 182 114" />
        <path d="M 76 74 C 98 58, 134 62, 148 84 C 162 62, 198 58, 218 78" />
        <path d="M 118 38 C 126 62, 154 66, 168 44" />
        <path d="M 196 42 C 194 68, 224 82, 248 72" />
        <path d="M 218 106 C 234 96, 262 108, 264 134 C 242 146, 226 168, 246 178" />
        <path d="M 54 148 C 82 142, 102 164, 126 156 C 152 146, 174 172, 204 162" />
        <path d="M 96 184 C 118 172, 144 176, 162 192" />
        <path d="M 152 98 C 176 92, 196 112, 208 134" />
      </g>

      {/* Specular gyri highlights */}
      <g fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth={3.2} strokeLinecap="round">
        <path d="M 82 64 Q 112 48 138 64" />
        <path d="M 164 46 Q 196 42 222 60" />
        <path d="M 52 110 Q 74 92 102 100" />
      </g>
    </svg>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const isAct1 = f < 156;

  // Act 1 text progression
  const wOp = easeOut(f, 22, 36);
  const wTwo = easeOut(f, 52, 68);
  const wModes = easeOut(f, 92, 110);

  // Act 2 & 3 camera + brain pose
  // Act 2 (156..365): Brain sits right-center (430, 560); Act 3 (365..592): Brain glides to upper-left (190, 470)
  const enterBrain = interpolate(f, [156, 202], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const shiftAct3 = interpolate(f, [356, 412], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const brainX =
    interpolate(enterBrain, [0, 1], [520, 425]) + interpolate(shiftAct3, [0, 1], [0, -235]);
  const brainY =
    interpolate(enterBrain, [0, 1], [530, 565]) + interpolate(shiftAct3, [0, 1], [0, -95]);
  const brainScale = interpolate(enterBrain, [0, 1], [0.54, 1.22]);

  // System 1 traits (Act 2: frames 210..356)
  const s1Out = 1 - interpolate(f, [348, 372], [0, 1], CLAMP);
  const fastIn = easeOut(f, 208, 226) * s1Out;
  const autoIn = easeOut(f, 232, 250) * s1Out;
  const uncoIn = easeOut(f, 268, 286) * s1Out;

  // System 2 traits (Act 3: frames 418..592)
  const slowIn = easeOut(f, 416, 436);
  const consIn = easeOut(f, 452, 472);
  const effoIn = easeOut(f, 488, 508);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#EFEFEF',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Subtle micro-dot background matrix */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.08) 1px, transparent 1.2px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Top-right @frameco watermark */}
      <div
        style={{
          position: 'absolute',
          right: 54,
          top: 238,
          fontFamily: SANS,
          fontSize: 22,
          fontWeight: 700,
          color: '#1C1C1C',
          letterSpacing: -0.4,
        }}
      >
        @frameco
      </div>

      {isAct1 ? (
        /* Act 1: "our br[brain]ins operates in two distinct modes" */
        <>
          {/* Vertical stem line from brain icon down to bottom */}
          <div
            style={{
              position: 'absolute',
              left: 344,
              top: 525,
              width: 3,
              height: 760,
              backgroundColor: '#8E8E8E',
            }}
          />

          {/* Tiny zig-zag neural spark squiggles */}
          <svg width={720} height={1280} style={{position: 'absolute', inset: 0}}>
            <polyline
              points="460,315 472,298 485,316 498,300"
              fill="none"
              stroke="#222"
              strokeWidth={3}
              opacity={wOp}
            />
            <polyline
              points="612,860 626,842 639,862 652,845"
              fill="none"
              stroke="#222"
              strokeWidth={3}
              opacity={wTwo}
            />
          </svg>

          <div
            style={{
              position: 'absolute',
              left: 84,
              top: 410,
              fontFamily: SANS,
            }}
          >
            <div style={{fontSize: 26, fontWeight: 700, color: '#222222', marginBottom: -12}}>
              our
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: 132,
                fontWeight: 800,
                color: '#141414',
                letterSpacing: -5,
                lineHeight: 1,
              }}
            >
              <span>br</span>
              <div style={{margin: '0 4px', transform: 'translateY(6px)'}}>
                <StylizedBrain colorMode="grey" size={126} />
              </div>
              <span>ins</span>
            </div>

            <div
              style={{
                marginTop: 8,
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                fontSize: 27,
                fontWeight: 700,
                color: '#1E1E1E',
                letterSpacing: -0.5,
              }}
            >
              <span style={{opacity: wOp}}>operates</span>
              <span style={{opacity: wTwo}}>in two distinct</span>
              <span
                style={{
                  fontSize: 44,
                  fontWeight: 700,
                  color: '#EE6055',
                  opacity: wModes,
                  transform: `translateY(${((1 - wModes) * 8).toFixed(1)}px)`,
                }}
              >
                modes
              </span>
            </div>
          </div>
        </>
      ) : (
        /* Act 2 & Act 3: Sweeping Architectural Arc + Coral 3D Brain + Serif Traits */
        <>
          <svg width={720} height={1280} viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
            <path
              d="M -60 40 C 310 340, 490 760, 615 1320"
              fill="none"
              stroke="rgba(160, 160, 160, 0.28)"
              strokeWidth={46}
            />
          </svg>

          {/* Coral 3D Brain */}
          <div
            style={{
              position: 'absolute',
              left: brainX - 180,
              top: brainY - 150,
              transform: `scale(${brainScale.toFixed(4)})`,
            }}
          >
            <StylizedBrain colorMode="coral" size={360} />
          </div>

          {/* System 1 Traits (Top-Left) */}
          <div
            style={{
              position: 'absolute',
              left: 58,
              top: 215,
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: 64,
              lineHeight: 1.24,
              color: '#181818',
            }}
          >
            {fastIn > 0.01 && (
              <div style={{opacity: fastIn, transform: `translateY(${((1 - fastIn) * 12).toFixed(1)}px)`}}>
                · Fast
              </div>
            )}
            {autoIn > 0.01 && (
              <div style={{opacity: autoIn, transform: `translateY(${((1 - autoIn) * 12).toFixed(1)}px)`}}>
                · Automatic
              </div>
            )}
            {uncoIn > 0.01 && (
              <div style={{opacity: uncoIn, transform: `translateY(${((1 - uncoIn) * 12).toFixed(1)}px)`}}>
                · Unconscious
              </div>
            )}
          </div>

          {/* System 2 Traits (Bottom-Right) */}
          <div
            style={{
              position: 'absolute',
              left: 268,
              top: 840,
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: 64,
              lineHeight: 1.24,
              color: '#181818',
            }}
          >
            {slowIn > 0.01 && (
              <div style={{opacity: slowIn, transform: `translateY(${((1 - slowIn) * 12).toFixed(1)}px)`}}>
                · Slow
              </div>
            )}
            {consIn > 0.01 && (
              <div style={{opacity: consIn, transform: `translateY(${((1 - consIn) * 12).toFixed(1)}px)`}}>
                · Conscious
              </div>
            )}
            {effoIn > 0.01 && (
              <div style={{opacity: effoIn, transform: `translateY(${((1 - effoIn) * 12).toFixed(1)}px)`}}>
                · Effortfull
              </div>
            )}
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
