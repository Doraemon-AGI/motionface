import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 炫酷斜向文字滚动背景
 * 1920×1080 / 30fps / 180 frames (6.0s seamless loop)
 */

const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
const TILE_W = 280; // seamless repeat unit along each row

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  // 1 full tile shift every 90 frames -> exact integer cycle at 180 frames
  const shift = ((f % 90) / 90) * TILE_W;

  const rows = Array.from({length: 19}, (_, r) => r - 9);
  const cols = Array.from({length: 16}, (_, c) => c);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#010101',
        overflow: 'hidden',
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
          height: 2600,
          transform: 'translate(-50%, -50%) rotate(-45deg)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 26,
        }}
      >
        {rows.map((r) => {
          const dir = r % 2 === 0 ? -1 : 1;
          const stagger = (r & 1) * (TILE_W * 0.5);
          const tx = dir * shift - stagger;
          return (
            <div
              key={r}
              style={{
                display: 'flex',
                transform: `translateX(${tx.toFixed(2)}px)`,
                whiteSpace: 'nowrap',
              }}
            >
              {cols.map((c) => (
                <div
                  key={c}
                  style={{
                    width: TILE_W,
                    flexShrink: 0,
                    fontSize: 94,
                    fontWeight: 800,
                    lineHeight: 1.02,
                    letterSpacing: -2,
                    color: '#676767',
                  }}
                >
                  @DIV
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
