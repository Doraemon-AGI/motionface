import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Glass Conversation Bubbles · Remotion 复刻
 * 720×900 / 60fps / 271 frames (4.52s)
 *
 * Seven layered conversation bubbles (3 warm-orange gradient + 4 frosted white glass
 * with backdrop-filter blur) pop in sequentially with spring physics and gently float
 * before fading out in staggered order.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

interface BubbleSpec {
  id: string;
  kind: 'orange' | 'glass';
  tail: 'left' | 'right';
  x: number;
  y: number;
  w: number;
  h: number;
  rx: number;
  tailSize: number;
  enter: number;
  exit: number;
  zIndex: number;
  floatPhase: number;
}

const BUBBLES: BubbleSpec[] = [
  // Back-layer warm orange gradient bubbles
  {
    id: 'o_top',
    kind: 'orange',
    tail: 'left',
    x: 246,
    y: 246,
    w: 148,
    h: 96,
    rx: 15,
    tailSize: 14,
    enter: 28,
    exit: 184,
    zIndex: 1,
    floatPhase: 0.8,
  },
  {
    id: 'o_mid',
    kind: 'orange',
    tail: 'right',
    x: 335,
    y: 440,
    w: 178,
    h: 132,
    rx: 17,
    tailSize: 17,
    enter: 62,
    exit: 228,
    zIndex: 2,
    floatPhase: 2.1,
  },
  {
    id: 'o_botL',
    kind: 'orange',
    tail: 'left',
    x: 228,
    y: 564,
    w: 80,
    h: 64,
    rx: 11,
    tailSize: 11,
    enter: 96,
    exit: 250,
    zIndex: 2,
    floatPhase: 3.4,
  },
  // Front-layer frosted glass white bubbles
  {
    id: 'w_top',
    kind: 'glass',
    tail: 'right',
    x: 354,
    y: 215,
    w: 90,
    h: 58,
    rx: 11,
    tailSize: 11,
    enter: 19,
    exit: 148,
    zIndex: 4,
    floatPhase: 0.2,
  },
  {
    id: 'w_left',
    kind: 'glass',
    tail: 'right',
    x: 144,
    y: 322,
    w: 228,
    h: 162,
    rx: 20,
    tailSize: 20,
    enter: 36,
    exit: 182,
    zIndex: 5,
    floatPhase: 1.5,
  },
  {
    id: 'w_right',
    kind: 'glass',
    tail: 'left',
    x: 409,
    y: 336,
    w: 178,
    h: 124,
    rx: 18,
    tailSize: 16,
    enter: 50,
    exit: 225,
    zIndex: 5,
    floatPhase: 2.7,
  },
  {
    id: 'w_bot',
    kind: 'glass',
    tail: 'right',
    x: 290,
    y: 548,
    w: 158,
    h: 106,
    rx: 16,
    tailSize: 15,
    enter: 78,
    exit: 240,
    zIndex: 6,
    floatPhase: 4.0,
  },
];

/** Single unified rounded-rect + bottom pointer tail SVG clip-path / shape */
function bubblePath(w: number, h: number, r: number, tail: 'left' | 'right', ts: number): string {
  const tx = tail === 'right' ? w - r - 8 : r + 8;
  if (tail === 'right') {
    return [
      `M ${r} 0`,
      `H ${w - r}`,
      `Q ${w} 0 ${w} ${r}`,
      `V ${h - r}`,
      `Q ${w} ${h} ${w - r} ${h}`,
      `H ${tx + 4}`,
      `V ${h + ts}`,
      `Q ${tx + 1} ${h + ts + 2} ${tx - 2} ${h + ts - 1}`,
      `L ${tx - ts - 2} ${h}`,
      `H ${r}`,
      `Q 0 ${h} 0 ${h - r}`,
      `V ${r}`,
      `Q 0 0 ${r} 0 Z`,
    ].join(' ');
  }
  return [
    `M ${r} 0`,
    `H ${w - r}`,
    `Q ${w} 0 ${w} ${r}`,
    `V ${h - r}`,
    `Q ${w} ${h} ${w - r} ${h}`,
    `H ${tx + ts + 2}`,
    `L ${tx + 2} ${h + ts - 1}`,
    `Q ${tx - 1} ${h + ts + 2} ${tx - 4} ${h + ts}`,
    `V ${h}`,
    `H ${r}`,
    `Q 0 ${h} 0 ${h - r}`,
    `V ${r}`,
    `Q 0 0 ${r} 0 Z`,
  ].join(' ');
}

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #EFF4F9 0%, #E7EEF8 52%, #DCE5F6 100%)',
        overflow: 'hidden',
      }}
    >
      {BUBBLES.map((b) => {
        if (f < b.enter - 1) return null;

        const sp = spring({
          frame: Math.max(0, f - b.enter),
          fps,
          config: {damping: 13, stiffness: 210, mass: 0.68},
        });
        const enterAlpha = interpolate(f, [b.enter, b.enter + 8], [0, 1], CLAMP);
        const exitProgress = interpolate(f, [b.exit, b.exit + 16], [0, 1], {
          ...CLAMP,
          easing: Easing.inOut(Easing.quad),
        });
        const opacity = enterAlpha * (1 - exitProgress);
        if (opacity <= 0.004) return null;

        const scale = sp * (1 - 0.14 * exitProgress);
        const floatY = Math.sin((f - b.enter) * 0.045 + b.floatPhase) * 3.2;
        const originX = b.tail === 'right' ? b.w - 22 : 22;
        const originY = b.h;
        const d = bubblePath(b.w, b.h, b.rx, b.tail, b.tailSize);
        const clipId = `clip-${b.id}`;
        const totalH = b.h + b.tailSize + 4;

        return (
          <div
            key={b.id}
            style={{
              position: 'absolute',
              left: b.x,
              top: b.y + floatY,
              width: b.w,
              height: totalH,
              zIndex: b.zIndex,
              opacity,
              transformOrigin: `${originX}px ${originY}px`,
              transform: `scale(${scale.toFixed(4)})`,
              filter:
                b.kind === 'glass'
                  ? 'drop-shadow(0 18px 26px rgba(48, 68, 110, 0.13))'
                  : 'drop-shadow(0 14px 22px rgba(215, 110, 20, 0.18))',
            }}
          >
            <svg width={0} height={0} style={{position: 'absolute'}}>
              <defs>
                <clipPath id={clipId}>
                  <path d={d} />
                </clipPath>
              </defs>
            </svg>

            {b.kind === 'orange' ? (
              <div
                style={{
                  width: b.w,
                  height: totalH,
                  clipPath: `url(#${clipId})`,
                  WebkitClipPath: `url(#${clipId})`,
                  background: 'linear-gradient(135deg, #FF7118 0%, #FB9214 55%, #F6B118 100%)',
                }}
              />
            ) : (
              <>
                <div
                  style={{
                    width: b.w,
                    height: totalH,
                    clipPath: `url(#${clipId})`,
                    WebkitClipPath: `url(#${clipId})`,
                    background:
                      'linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(248,251,255,0.62) 100%)',
                    backdropFilter: 'blur(20px) saturate(1.15)',
                    WebkitBackdropFilter: 'blur(20px) saturate(1.15)',
                  }}
                />
                {/* Crisp specular glass rim */}
                <svg
                  width={b.w}
                  height={totalH}
                  viewBox={`0 0 ${b.w} ${totalH}`}
                  style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
                >
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.85)"
                    strokeWidth={1.6}
                  />
                </svg>
              </>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
