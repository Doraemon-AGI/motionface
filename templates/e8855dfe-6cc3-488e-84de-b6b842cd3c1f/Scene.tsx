import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 未来蜂巢光网背景
 * 1920×1080 / 30fps / 180 frames (6.0s seamless loop)
 *
 * Flat-top hexagonal honeycomb wireframe mesh on #06070B with left-edge fade
 * and a drifting luminous energy pulse along the hex edges.
 */

const R = 48; // hexagon circumradius
const DX = R * 1.5;
const DY = R * Math.sqrt(3);

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const phase = (f / 180) * Math.PI * 2;

  // Roaming highlight center across the right two-thirds of the canvas
  const gx = 1180 + 360 * Math.cos(phase);
  const gy = 520 + 220 * Math.sin(phase);

  const cols = 30;
  const rows = 16;

  return (
    <AbsoluteFill style={{backgroundColor: '#06070B', overflow: 'hidden'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
        <defs>
          <linearGradient id="hex-left-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="black" />
            <stop offset="18%" stopColor="#555" />
            <stop offset="48%" stopColor="white" />
            <stop offset="100%" stopColor="white" />
          </linearGradient>
          <mask id="hex-mask">
            <rect width={1920} height={1080} fill="url(#hex-left-fade)" />
          </mask>
        </defs>

        <g mask="url(#hex-mask)">
          {Array.from({length: cols}, (_, c) => {
            const cx = -40 + c * DX;
            const yOffset = (c & 1) * (DY * 0.5);
            return Array.from({length: rows}, (__, r) => {
              const cy = -40 + r * DY + yOffset;
              const dist = Math.hypot(cx - gx, cy - gy);
              const boost = Math.max(0, 1 - dist / 520);
              const strokeAlpha = 0.08 + 0.14 * boost * boost;
              return (
                <polygon
                  key={`${c}-${r}`}
                  points={hexPoints(cx, cy, R)}
                  fill="none"
                  stroke={`rgba(165, 175, 198, ${strokeAlpha.toFixed(3)})`}
                  strokeWidth={1.15}
                />
              );
            });
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
