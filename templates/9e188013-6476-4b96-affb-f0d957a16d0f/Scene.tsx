import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 炫酷科技点阵背景
 * 1920×1080 / 30fps / 180 frames (6.0s seamless loop)
 *
 * Measured 36×36px precision tech dot matrix on #030406 with a traveling diagonal
 * harmonic brightness wave and subtle node pulses.
 */

const COLS = 54;
const ROWS = 30;
const PITCH = 36;

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const angle = (f / 180) * Math.PI * 2;

  return (
    <AbsoluteFill style={{backgroundColor: '#030406', overflow: 'hidden'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
        {Array.from({length: ROWS}, (_, r) => {
          const cy = 18 + r * PITCH;
          return Array.from({length: COLS}, (__, c) => {
            const cx = 17 + c * PITCH;
            const wave1 = Math.sin(angle * 2 - c * 0.16 - r * 0.19);
            const wave2 = Math.cos(angle - c * 0.09 + r * 0.14);
            const shimmer = Math.sin(angle * 3 + (c * 13 + r * 29) * 0.7);
            const energy = Math.max(0, 0.48 + 0.28 * wave1 + 0.16 * wave2 + 0.12 * shimmer);
            const alpha = 0.07 + 0.22 * energy * energy;
            const radius = 1.2 + 0.55 * Math.max(0, energy - 0.5);
            return (
              <circle
                key={`${r}-${c}`}
                cx={cx}
                cy={cy}
                r={radius}
                fill="#A8B0BE"
                opacity={alpha}
              />
            );
          });
        })}
      </svg>
    </AbsoluteFill>
  );
};
