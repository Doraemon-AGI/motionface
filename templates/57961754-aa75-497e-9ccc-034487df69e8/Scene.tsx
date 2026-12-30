import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 棱镜阵列 · 原创 02
 * 1280×720 / 30fps / 240 frames (8.0s seamless loop)
 *
 * Diagonal cyan-blue to magenta-violet neon light bars backdrop behind 9 translucent
 * Dichroic glass prism plates that spiral-fan open, stretch out along a diagonal
 * domino array while flipping in 3D, and smoothly collapse back into a stacked helix.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const loop = (f / 240) * Math.PI * 2;

  // Expansion curve: 0 (spiral stack) -> 1 (extended diagonal domino array at f=95..145) -> 0
  const expandUp = interpolate(f, [24, 92], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const collapseDown = interpolate(f, [148, 216], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const spread = expandUp * (1 - collapseDown);

  const count = 9;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(115deg, #1E3E62 0%, #3E3660 48%, #6B2D5C 100%)',
        overflow: 'hidden',
        perspective: '1100px',
      }}
    >
      {/* Diagonal glowing neon light tubes background */}
      <div
        style={{
          position: 'absolute',
          inset: -200,
          transform: 'rotate(-16deg)',
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0.13) 26px, rgba(255,255,255,0) 56px, rgba(0,0,0,0.18) 105px)',
          filter: 'blur(6px)',
        }}
      />

      {/* Ambient cyan left & magenta right soft spotlights */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle 480px at 22% 35%, rgba(72, 182, 245, 0.25) 0%, transparent 75%), radial-gradient(circle 520px at 78% 68%, rgba(236, 82, 168, 0.25) 0%, transparent 75%)',
        }}
      />

      {/* 9 Dichroic Frosted Glass Prism Slabs */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformStyle: 'preserve-3d',
        }}
      >
        {Array.from({length: count}, (_, i) => {
          const u = i / (count - 1) - 0.5; // -0.5 .. +0.5

          // Spiral stack pose vs Diagonal domino line pose
          const tx = u * 860 * spread + Math.cos(loop + i * 0.35) * 14 * (1 - spread);
          const ty = u * 290 * spread + i * 4 * (1 - spread);
          const tz = (i - 4) * 24 * (1 - spread * 0.5);

          const rotZ = -22 + i * 11 * (1 - spread * 0.85) + Math.sin(loop) * 18;
          const rotY =
            interpolate(spread, [0, 1], [28, 62]) + Math.sin(loop * 2 + i * 0.42) * 24;
          const rotX = 22 - spread * 10 + Math.cos(loop + i * 0.3) * 12;

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 210,
                height: 210,
                marginLeft: -105,
                marginTop: -105,
                borderRadius: 8,
                background:
                  'linear-gradient(135deg, rgba(165, 228, 255, 0.42) 0%, rgba(224, 215, 245, 0.26) 48%, rgba(248, 138, 204, 0.38) 100%)',
                border: '2px solid rgba(235, 245, 255, 0.58)',
                boxShadow:
                  '0 16px 36px rgba(14, 12, 32, 0.32), inset 0 0 22px rgba(255, 190, 238, 0.35), 6px 0 0 rgba(120, 215, 255, 0.45)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
              }}
            >
              {/* Specular prism sheen */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 6,
                  background:
                    'linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.45) 48%, transparent 68%)',
                }}
              />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
