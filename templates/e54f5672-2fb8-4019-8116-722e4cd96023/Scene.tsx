import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 极简科技网格背景
 * 1920×1080 / 30fps / 180 frames (6.0s seamless loop)
 *
 * Measured 64×64px crisp minimal orthogonal grid on #06070B with smooth endless
 * pan and a subtle roaming ambient spotlight.
 */

const CELL = 64;

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  // Seamless 1-cell pan across 180 frames
  const panX = ((f % 180) / 180) * CELL;
  const panY = (((f % 180) / 180) * CELL) * 0.5;
  const ang = (f / 180) * Math.PI * 2;
  const spotX = 50 + 22 * Math.cos(ang);
  const spotY = 50 + 16 * Math.sin(ang);

  return (
    <AbsoluteFill style={{backgroundColor: '#06070B', overflow: 'hidden'}}>
      {/* Roaming subtle spotlight highlighting grid intersections */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle 620px at ${spotX.toFixed(2)}% ${spotY.toFixed(2)}%, rgba(28, 32, 46, 0.36) 0%, rgba(6, 7, 11, 0) 75%)`,
        }}
      />

      {/* Base 64px orthogonal grid */}
      <div
        style={{
          position: 'absolute',
          inset: -CELL * 2,
          transform: `translate(${panX.toFixed(2)}px, ${panY.toFixed(2)}px)`,
          backgroundImage:
            'linear-gradient(to right, rgba(145, 155, 185, 0.085) 1px, transparent 1px), linear-gradient(to bottom, rgba(145, 155, 185, 0.085) 1px, transparent 1px)',
          backgroundSize: `${CELL}px ${CELL}px`,
        }}
      />

      {/* Highlighted major grid every 4 cells (256px) */}
      <div
        style={{
          position: 'absolute',
          inset: -CELL * 4,
          transform: `translate(${panX.toFixed(2)}px, ${panY.toFixed(2)}px)`,
          backgroundImage:
            'linear-gradient(to right, rgba(175, 185, 215, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(175, 185, 215, 0.055) 1px, transparent 1px)',
          backgroundSize: `${CELL * 4}px ${CELL * 4}px`,
        }}
      />
    </AbsoluteFill>
  );
};
