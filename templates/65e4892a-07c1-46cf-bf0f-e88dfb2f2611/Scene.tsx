import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 数字时光隧道
 * 1920×1080 / 30fps / 330 frames (11.0s)
 *
 * Deep cyber-navy radial tunnel with glowing cyan core, concentric orbital rings,
 * sweeping golden radar arcs, flying starlight streaks, and perspective year milestones
 * (2022 -> 2023 -> 2024 -> 2025 -> 2026) rushing forward through the vortex.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Arial Black", "Helvetica Neue", "Inter", sans-serif';

const YEARS: Array<{label: string; start: number; peak: number; end: number; tilt: number}> = [
  {label: '2022', start: 6, peak: 52, end: 72, tilt: -2.5},
  {label: '2023', start: 60, peak: 112, end: 136, tilt: -4.2},
  {label: '2024', start: 122, peak: 174, end: 202, tilt: 0},
  {label: '2025', start: 186, peak: 232, end: 256, tilt: 2.8},
  {label: '2026', start: 236, peak: 282, end: 318, tilt: 1.5},
];

const RAYS = Array.from({length: 36}, (_, i) => (i * 360) / 36);
const PARTICLES = Array.from({length: 72}, (_, i) => {
  const angle = ((i * 137.508) % 360) * (Math.PI / 180);
  const speed = 0.65 + ((i * 29) % 100) / 95;
  const phase = (i * 0.137) % 1;
  const size = 1.6 + (i % 4) * 0.9;
  const len = 14 + (i % 5) * 9;
  const gold = i % 7 === 0;
  return {angle, speed, phase, size, len, gold};
});

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 960;
  const cy = 540;

  // Subtle breathing camera drift
  const camX = Math.sin(f * 0.032) * 18;
  const camY = Math.cos(f * 0.025) * 10;
  const baseRot = f * 0.18;

  // 10 infinite looping depth rings
  const ringSlots = Array.from({length: 10}, (_, i) => {
    const raw = ((f * 0.0115 + i / 10) % 1);
    const depth = Math.pow(raw, 2.15);
    const rx = 56 + depth * 960;
    const ry = rx * 0.72;
    const opacity = interpolate(raw, [0, 0.14, 0.78, 1], [0, 0.55, 0.42, 0], CLAMP);
    const isGold = i % 3 === 0;
    return {raw, rx, ry, opacity, isGold, rot: (i * 37 + f * (i % 2 === 0 ? 0.35 : -0.28)) % 360};
  });

  // Hero golden ring pulse synchronized with year appearances
  const goldCycle = (f % 66) / 66;
  const goldScale = interpolate(goldCycle, [0, 1], [0.42, 1.38], {
    ...CLAMP,
    easing: Easing.in(Easing.quad),
  });
  const goldOpacity = interpolate(goldCycle, [0, 0.2, 0.75, 1], [0, 0.85, 0.7, 0], CLAMP);

  // End fade into luminous core
  const endDim = interpolate(f, [312, 330], [1, 0.35], CLAMP);

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 75% 75% at 50% 50%, #0C324F 0%, #051626 52%, #020810 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* Ambient cyan core glow */}
      <div
        style={{
          position: 'absolute',
          left: cx - 320 + camX * 0.5,
          top: cy - 320 + camY * 0.5,
          width: 640,
          height: 640,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(64,186,238,0.42) 0%, rgba(22,102,158,0.22) 38%, rgba(4,16,30,0) 72%)',
          filter: 'blur(18px)',
          opacity: 0.9 * endDim,
        }}
      />

      {/* Tunnel SVG Grid, Rings & Speed Particles */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: endDim,
          transform: `translate(${camX.toFixed(1)}px, ${camY.toFixed(1)}px)`,
        }}
      >
        <defs>
          <radialGradient id="rayFade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#58CCF5" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#2679A8" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#081E30" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6B86E" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#B47F3D" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F5CF86" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Radial perspective spokes */}
        <g transform={`rotate(${(baseRot * 0.25).toFixed(2)} ${cx} ${cy})`}>
          {RAYS.map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const r1 = 38;
            const r2 = 1050;
            return (
              <line
                key={idx}
                x1={cx + Math.cos(rad) * r1}
                y1={cy + Math.sin(rad) * r1 * 0.78}
                x2={cx + Math.cos(rad) * r2}
                y2={cy + Math.sin(rad) * r2 * 0.78}
                stroke="url(#rayFade)"
                strokeWidth={idx % 3 === 0 ? 1.4 : 0.75}
                strokeDasharray={idx % 2 === 0 ? 'none' : '8 14'}
              />
            );
          })}
        </g>

        {/* Concentric flying wireframe rings */}
        {ringSlots.map((slot, idx) => (
          <g
            key={idx}
            opacity={slot.opacity}
            transform={`rotate(${slot.rot.toFixed(1)} ${cx} ${cy})`}
          >
            <ellipse
              cx={cx}
              cy={cy}
              rx={slot.rx}
              ry={slot.ry}
              fill="none"
              stroke={slot.isGold ? 'url(#goldArc)' : '#3BA4D8'}
              strokeWidth={slot.isGold ? 2.2 : 1.1}
              strokeDasharray={slot.isGold ? '220 34 90 18' : '16 10 4 10'}
            />
            {slot.rx > 140 && (
              <ellipse
                cx={cx}
                cy={cy}
                rx={slot.rx * 0.94}
                ry={slot.ry * 0.94}
                fill="none"
                stroke="#6BD3FA"
                strokeWidth={0.7}
                strokeDasharray="2 16"
                opacity={0.65}
              />
            )}
          </g>
        ))}

        {/* Primary golden HUD orbital ring */}
        <g opacity={goldOpacity}>
          <ellipse
            cx={cx}
            cy={cy}
            rx={450 * goldScale}
            ry={340 * goldScale}
            fill="none"
            stroke="url(#goldArc)"
            strokeWidth={3}
            strokeDasharray="680 42 210 28"
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx={472 * goldScale}
            ry={356 * goldScale}
            fill="none"
            stroke="#59BFE8"
            strokeWidth={1.1}
            strokeDasharray="6 18"
            opacity={0.55}
          />
        </g>

        {/* Outward warp particles & data streaks */}
        {PARTICLES.map((p, i) => {
          const t = (p.phase + f * 0.015 * p.speed) % 1;
          const d = Math.pow(t, 2.2);
          const rStart = 42 + d * 940;
          const rEnd = rStart + p.len * (0.4 + d * 2.2);
          const x1 = cx + Math.cos(p.angle) * rStart;
          const y1 = cy + Math.sin(p.angle) * rStart * 0.76;
          const x2 = cx + Math.cos(p.angle) * rEnd;
          const y2 = cy + Math.sin(p.angle) * rEnd * 0.76;
          const op = interpolate(t, [0, 0.15, 0.85, 1], [0, 0.85, 0.65, 0], CLAMP);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={p.gold ? '#F4CB7C' : '#7FD8FF'}
              strokeWidth={p.size * (0.6 + d)}
              strokeLinecap="round"
              opacity={op}
            />
          );
        })}

        {/* Central luminous vortex ring */}
        <circle cx={cx} cy={cy} r={24 + Math.sin(f * 0.12) * 4} fill="#8AE4FF" opacity={0.35} />
        <circle cx={cx} cy={cy} r={10} fill="#E6FAFF" opacity={0.85} />
      </svg>

      {/* Perspective Years Rushing Out of the Tunnel */}
      {YEARS.map((yr) => {
        if (f < yr.start || f > yr.end) return null;
        const enterP = interpolate(f, [yr.start, yr.peak], [0, 1], {
          ...CLAMP,
          easing: Easing.out(Easing.cubic),
        });
        const exitP = interpolate(f, [yr.peak, yr.end], [0, 1], {
          ...CLAMP,
          easing: Easing.in(Easing.exp),
        });

        const scale =
          f <= yr.peak
            ? interpolate(enterP, [0, 1], [0.16, 1.04])
            : interpolate(exitP, [0, 1], [1.04, 7.2]);

        const opacity =
          f <= yr.peak
            ? interpolate(enterP, [0, 0.3, 1], [0, 0.78, 1])
            : interpolate(exitP, [0, 0.65, 1], [1, 0.92, 0]);

        const blur = f > yr.peak ? exitP * 4.5 : (1 - enterP) * 2.5;
        const yShift = (1 - enterP) * 14 - exitP * 18;

        return (
          <div
            key={yr.label}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                fontSize: 178,
                fontWeight: 900,
                letterSpacing: 6,
                color: '#F3FAFF',
                textShadow:
                  '0 0 28px rgba(84,200,255,0.55), 0 8px 34px rgba(2,12,24,0.85)',
                opacity,
                filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
                transform: `translate(${(camX * 0.45).toFixed(1)}px, ${(camY * 0.45 + yShift).toFixed(1)}px) rotate(${yr.tilt}deg) scale(${scale.toFixed(3)})`,
              }}
            >
              {yr.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
