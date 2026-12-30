import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * Rico® Supply — The Ring · Remotion 复刻
 * 720×900 / 30fps / 270 frames (9.0s seamless orbital carousel)
 *
 * Light grey Swiss brutalist stage (#EEEEEE) with "Push" centered inside an
 * orbiting ring of 16 square graphic-design tiles. Whichever tile passes through
 * the 3-o'clock focal zone smoothly expands to 2.5× scale while neighbors yield
 * angular spacing around it.
 */

const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';

interface TileSpec {
  bg: string;
  fg: string;
  label: string;
  sub?: string;
  kind: 'type' | 'circle' | 'portrait';
}

const TILES: TileSpec[] = [
  {bg: '#121212', fg: '#F5F5F5', label: 'a', kind: 'type'},
  {bg: '#B8F348', fg: '#151515', label: '∞', kind: 'circle'},
  {bg: '#0D2A8A', fg: '#FFFFFF', label: 'SSSIII', kind: 'type'},
  {bg: '#EEEEEE', fg: '#E11D24', label: 'YEP.', kind: 'type'},
  {bg: '#18181B', fg: '#F43F5E', label: 'R®', sub: 'SUPPLY', kind: 'portrait'},
  {bg: '#D9231E', fg: '#F8F8F8', label: 'OH', sub: 'Sattel', kind: 'type'},
  {bg: '#E4E4E7', fg: '#18181B', label: '07', sub: 'ARCH', kind: 'portrait'},
  {bg: '#111111', fg: '#FFFFFF', label: 'e', kind: 'type'},
  {bg: '#D4D4D8', fg: '#18181B', label: '◎', kind: 'circle'},
  {bg: '#E11D24', fg: '#FFFFFF', label: 'OH', kind: 'type'},
  {bg: '#27272A', fg: '#E4E4E7', label: 'a', kind: 'type'},
  {bg: '#B8F348', fg: '#18181B', label: '02', kind: 'circle'},
  {bg: '#0D2A8A', fg: '#FFFFFF', label: 'RICO', kind: 'type'},
  {bg: '#F4F4F5', fg: '#DC2626', label: 'YEP.', kind: 'type'},
  {bg: '#1C1917', fg: '#FAFAF9', label: 'M', sub: 'MONO', kind: 'portrait'},
  {bg: '#9CA3AF', fg: '#111827', label: '⊕', kind: 'circle'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Continuous clockwise rotation: 1 full turn over 270 frames
  const baseRot = (f / 270) * Math.PI * 2;
  const N = TILES.length;
  const CX = 330;
  const CY = 450;
  const R = 258;

  const items = TILES.map((tile, i) => {
    // Wrap angle into [-π, π], where 0 = 3-o'clock focal point
    let a = (i / N) * Math.PI * 2 + baseRot;
    a = ((a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;

    // Gaussian focal magnification centered at angle = 0 (3 o'clock)
    const focus = Math.exp(-(a * a) / (2 * 0.24 * 0.24));
    // Push neighbors slightly away from 0 so the enlarged hero tile doesn't crowd them
    const pushedAngle = a + Math.sin(a) * 0.22 * Math.exp(-(a * a) / 0.55);

    const size = 56 + focus * 112;
    const rad = R + focus * 18;
    const x = CX + Math.cos(pushedAngle) * rad;
    const y = CY + Math.sin(pushedAngle) * rad;

    return {tile, i, x, y, size, focus};
  }).sort((p, q) => p.focus - q.focus);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#EEEEEE',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Center static label */}
      <div
        style={{
          position: 'absolute',
          left: CX - 80,
          top: CY - 24,
          width: 160,
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 34,
          fontWeight: 500,
          color: '#161616',
          letterSpacing: -0.6,
        }}
      >
        Push
      </div>

      {/* Orbiting Swiss Design Tiles */}
      {items.map(({tile, i, x, y, size, focus}) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x - size * 0.5,
            top: y - size * 0.5,
            width: size,
            height: size,
            borderRadius: 4 + focus * 4,
            backgroundColor: tile.bg,
            color: tile.fg,
            boxShadow:
              focus > 0.3
                ? `0 16px 34px rgba(0, 0, 0, ${(0.18 * focus).toFixed(3)})`
                : '0 3px 8px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {tile.kind === 'portrait' ? (
            <svg width={size} height={size} viewBox="0 0 100 100">
              <circle cx={58} cy={40} r={24} fill={tile.fg} opacity={0.85} />
              <path d="M 15 100 Q 50 62 88 100 Z" fill={tile.fg} opacity={0.55} />
              <text x={14} y={26} fontSize={20} fontWeight={800} fill={tile.fg}>
                {tile.label}
              </text>
            </svg>
          ) : (
            <>
              <span
                style={{
                  fontSize: size * (tile.label.length > 2 ? 0.27 : 0.64),
                  fontWeight: 900,
                  lineHeight: 0.92,
                  letterSpacing: -1,
                }}
              >
                {tile.label}
              </span>
              {tile.sub && focus > 0.35 && (
                <span
                  style={{
                    marginTop: 4,
                    fontSize: size * 0.14,
                    fontWeight: 600,
                    opacity: focus,
                  }}
                >
                  {tile.sub}
                </span>
              )}
            </>
          )}
        </div>
      ))}
    </AbsoluteFill>
  );
};
