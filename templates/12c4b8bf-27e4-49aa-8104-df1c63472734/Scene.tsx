import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 液态金属环 · 原创 01
 * 1280×720 / 30fps / 240 frames (8.0s seamless 3D rotation loop)
 *
 * A 5-lobed organic liquid-chrome metallic ring rotating 360° smoothly in 3D space
 * against a deep slate studio backdrop (#262B31), rendered via 3D parametric tube
 * projection with cool steel specular highlights and warm amber rim reflections.
 */

const W = 1280;
const H = 720;
const SEGMENTS = 220;

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  // Full 2π Y-axis rotation over 120 frames -> 2 seamless turns in 240 frames
  const yaw = (f / 120) * Math.PI * 2;
  const morphPhase = (f / 240) * Math.PI * 2;

  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const tiltX = 0.22;
  const cosX = Math.cos(tiltX);
  const sinX = Math.sin(tiltX);

  const pts3d: Array<{sx: number; sy: number; z: number; nx: number; ny: number}> = [];

  for (let i = 0; i <= SEGMENTS; i++) {
    const u = (i / SEGMENTS) * Math.PI * 2;
    // 5-petal organic flower wave + secondary liquid undulation
    const r =
      215 +
      46 * Math.cos(5 * u + Math.sin(morphPhase) * 0.4) +
      14 * Math.sin(10 * u - morphPhase);
    const lx = r * Math.cos(u);
    const ly = r * Math.sin(u);
    const lz = 48 * Math.sin(5 * u + morphPhase) + 18 * Math.cos(3 * u);

    // Rotate around Y then slight X tilt
    const x1 = lx * cosY + lz * sinY;
    const z1 = -lx * sinY + lz * cosY;
    const y2 = ly * cosX - z1 * sinX;
    const z2 = ly * sinX + z1 * cosX;

    // Perspective projection
    const fov = 920;
    const persp = fov / (fov + z2);
    const sx = W * 0.5 + x1 * persp;
    const sy = H * 0.5 + y2 * persp;

    pts3d.push({sx, sy, z: z2, nx: Math.cos(u + yaw * 0.3), ny: Math.sin(u)});
  }

  // Sort short overlapping tube segments back-to-front (painter's algorithm) for true 3D occlusion
  const quads = Array.from({length: SEGMENTS}, (_, i) => {
    const a = pts3d[i];
    const b = pts3d[i + 1];
    const zm = (a.z + b.z) * 0.5;
    const persp = 920 / (920 + zm);
    const thick = 34 * persp;
    return {a, b, zm, thick, idx: i};
  }).sort((p, q) => q.zm - p.zm); // far (larger z2) drawn first

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle 620px at 50% 50%, #3E4651 0%, #262B31 72%, #1C2025 100%)',
        overflow: 'hidden',
      }}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{display: 'block'}}>
        {/* Soft center studio shadow */}
        <ellipse cx={640} cy={368} rx={210} ry={190} fill="rgba(12, 15, 20, 0.24)" />

        {quads.map(({a, b, thick, idx, zm}) => {
          const dx = b.sx - a.sx;
          const dy = b.sy - a.sy;
          const len = Math.hypot(dx, dy) || 1;
          const px = -dy / len;
          const py = dx / len;

          // Directional studio lighting: top-left cool key light + bottom-right warm copper rim
          const lightDot = px * -0.62 + py * -0.78;
          const rimDot = px * 0.72 + py * 0.65;
          const depthShade = Math.max(0.55, Math.min(1.12, 1 - zm / 620));

          const baseR = Math.round((84 + 34 * lightDot) * depthShade);
          const baseG = Math.round((96 + 38 * lightDot) * depthShade);
          const baseB = Math.round((112 + 42 * lightDot) * depthShade);

          return (
            <g key={idx}>
              {/* Outer dark chrome body */}
              <line
                x1={a.sx}
                y1={a.sy}
                x2={b.sx}
                y2={b.sy}
                stroke={`rgb(${baseR}, ${baseG}, ${baseB})`}
                strokeWidth={thick}
                strokeLinecap="round"
              />

              {/* Warm amber-copper rim reflection */}
              {rimDot > 0.15 && (
                <line
                  x1={a.sx + px * thick * 0.34}
                  y1={a.sy + py * thick * 0.34}
                  x2={b.sx + px * thick * 0.34}
                  y2={b.sy + py * thick * 0.34}
                  stroke={`rgba(218, 152, 114, ${(0.55 * rimDot).toFixed(3)})`}
                  strokeWidth={thick * 0.22}
                  strokeLinecap="round"
                />
              )}

              {/* Crisp liquid-silver specular highlight */}
              <line
                x1={a.sx - px * thick * 0.24}
                y1={a.sy - py * thick * 0.24}
                x2={b.sx - px * thick * 0.24}
                y2={b.sy - py * thick * 0.24}
                stroke={`rgba(235, 244, 255, ${(0.42 + 0.45 * Math.max(0, lightDot)).toFixed(3)})`}
                strokeWidth={thick * 0.2}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
