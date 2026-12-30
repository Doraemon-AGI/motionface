import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 炫酷3D透视文字背景
 * 1920×1080 / 30fps / 180 frames (6.0s seamless loop)
 */

const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
const TILE_W = 272;

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  // Seamless loop over 90 frames (2 cycles in 180 frames)
  const shift = ((f % 90) / 90) * TILE_W;

  const rows = Array.from({length: 17}, (_, i) => i - 8);
  const cols = Array.from({length: 15}, (_, i) => i);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020202',
        overflow: 'hidden',
        perspective: '920px',
        fontFamily: FONT,
        userSelect: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 3400,
          height: 2400,
          transform:
            'translate(-50%, -50%) rotateX(28deg) rotateY(8deg) rotateZ(-13deg) scale(1.06)',
          transformStyle: 'preserve-3d',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        {rows.map((r) => {
          const dir = r % 2 === 0 ? -1 : 1;
          const offset = dir * shift - (r & 1) * (TILE_W * 0.45);
          return (
            <div
              key={r}
              style={{
                display: 'flex',
                transform: `translateX(${offset.toFixed(2)}px)`,
                whiteSpace: 'nowrap',
              }}
            >
              {cols.map((c) => (
                <div
                  key={c}
                  style={{
                    width: TILE_W,
                    flexShrink: 0,
                    fontSize: 90,
                    fontWeight: 800,
                    lineHeight: 1.04,
                    letterSpacing: -2,
                    color: '#646464',
                  }}
                >
                  @DIV
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Subtle depth vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 85% 80% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.58) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
