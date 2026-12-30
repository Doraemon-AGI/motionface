import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 赛博地平线背景
 * 1920×1080 / 30fps / 180 frames (6.0s seamless perspective grid loop)
 */

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const W = 1920;
  const H = 1080;
  const VP_X = 960;
  const HORIZON_Y = 415;

  // Seamless forward motion (period = 30 frames)
  const phase = (f % 30) / 30;
  const numRows = 22;

  const horizontalYs: Array<{y: number; alpha: number}> = [];
  for (let i = 0; i < numRows; i++) {
    const t = (i + phase) / numRows; // 0 at horizon -> 1 at bottom
    // Perspective depth projection: y = H_y + (H - H_y) * t^2.55
    const depth = Math.pow(t, 2.55);
    const y = HORIZON_Y + (H - HORIZON_Y + 40) * depth;
    const alpha = Math.min(1, Math.pow(t, 1.35) * 1.15);
    if (y <= H + 2) {
      horizontalYs.push({y, alpha});
    }
  }

  // Radial perspective rays converging toward (VP_X, HORIZON_Y)
  const rayOffsets = Array.from({length: 33}, (_, i) => (i - 16) * 185);

  return (
    <AbsoluteFill style={{backgroundColor: '#06070B', overflow: 'hidden'}}>
      {/* Subtle horizon atmospheric haze */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 68% 22% at 50% 39%, rgba(44, 45, 58, 0.42) 0%, rgba(20, 21, 28, 0.22) 55%, rgba(6, 7, 11, 0) 100%)',
        }}
      />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{display: 'block'}}>
        <defs>
          <linearGradient id="ray-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3C3E47" stopOpacity="0" />
            <stop offset="18%" stopColor="#3C3E47" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#464852" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Converging longitudinal grid lines */}
        <g clipPath="inset(415px 0 0 0)">
          {rayOffsets.map((bx, idx) => (
            <line
              key={idx}
              x1={VP_X}
              y1={HORIZON_Y}
              x2={VP_X + bx}
              y2={H}
              stroke="url(#ray-fade)"
              strokeWidth={1.25}
            />
          ))}

          {/* Advancing latitudinal perspective lines */}
          {horizontalYs.map((row, idx) => (
            <line
              key={idx}
              x1={0}
              y1={row.y}
              x2={W}
              y2={row.y}
              stroke="#43454F"
              strokeWidth={1.15}
              opacity={row.alpha * 0.85}
            />
          ))}
        </g>

        {/* Soft horizon glow mask */}
        <rect
          x={0}
          y={HORIZON_Y - 36}
          width={W}
          height={76}
          fill="url(#horizon-fog)"
        />
        <defs>
          <linearGradient id="horizon-fog" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06070B" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#14151D" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#06070B" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </AbsoluteFill>
  );
};
