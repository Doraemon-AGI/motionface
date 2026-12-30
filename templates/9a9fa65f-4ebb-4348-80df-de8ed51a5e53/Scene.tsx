import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 朦胧渐隐点阵背景
 * 1920×1080 / 30fps / 180 frames (6.0s seamless loop)
 *
 * 27×27px micro-dot matrix on #06070B that softly fades from top-left toward
 * bottom-right while a gentle atmospheric luminosity wave drifts across it.
 */

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const phase = (f / 180) * Math.PI * 2;

  // Drifting soft radial mist center
  const glowX = 32 + 16 * Math.cos(phase);
  const glowY = 34 + 14 * Math.sin(phase);

  return (
    <AbsoluteFill style={{backgroundColor: '#06070B', overflow: 'hidden'}}>
      {/* 27px micro-dot lattice */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 1.5px 1.5px, rgba(165, 175, 205, 0.24) 1.35px, transparent 1.6px)',
          backgroundSize: '27px 27px',
          backgroundPosition: '12px 12px',
          WebkitMaskImage: `radial-gradient(ellipse 88% 86% at ${glowX.toFixed(2)}% ${glowY.toFixed(2)}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.52) 48%, rgba(0,0,0,0.06) 85%, transparent 100%)`,
          maskImage: `radial-gradient(ellipse 88% 86% at ${glowX.toFixed(2)}% ${glowY.toFixed(2)}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.52) 48%, rgba(0,0,0,0.06) 85%, transparent 100%)`,
        }}
      />

      {/* Secondary subtle ambient haze */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle 680px at ${glowX.toFixed(2)}% ${glowY.toFixed(2)}%, rgba(28, 32, 48, 0.22) 0%, rgba(6, 7, 11, 0) 76%)`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
