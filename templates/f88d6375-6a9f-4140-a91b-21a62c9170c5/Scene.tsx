import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 柔光流彩颗粒背景
 * 1920×1080 / 30fps / 180 frames (6.0s seamless loop)
 *
 * Soft moody slate-silver radial light blobs drifting smoothly over a deep
 * obsidian canvas with fine tactile film grain.
 */

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const a = (f / 180) * Math.PI * 2;

  const x1 = 44 + 8 * Math.cos(a);
  const y1 = 43 + 7 * Math.sin(a);
  const x2 = 56 + 9 * Math.sin(a);
  const y2 = 52 + 6 * Math.cos(a);

  return (
    <AbsoluteFill style={{backgroundColor: '#06070B', overflow: 'hidden'}}>
      {/* Primary soft slate-silver ambient orb */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 54% 48% at ${x1.toFixed(2)}% ${y1.toFixed(2)}%, rgba(62, 68, 82, 0.56) 0%, rgba(32, 36, 46, 0.32) 48%, rgba(6, 7, 11, 0) 88%)`,
        }}
      />

      {/* Secondary counter-drifting cool mist orb */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 46% 42% at ${x2.toFixed(2)}% ${y2.toFixed(2)}%, rgba(50, 56, 70, 0.36) 0%, rgba(22, 25, 34, 0.18) 52%, rgba(6, 7, 11, 0) 86%)`,
        }}
      />

      {/* Fine film grain overlay */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{position: 'absolute', inset: 0, opacity: 0.11, mixBlendMode: 'overlay'}}
      >
        <defs>
          <filter id="soft-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves={2}
              seed={12 + (f % 6)}
              stitchTiles="stitch"
            />
          </filter>
        </defs>
        <rect width={1920} height={1080} filter="url(#soft-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
