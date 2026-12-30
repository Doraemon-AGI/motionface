import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 液态铬镜 · 动态标题模板
 * 1920×1080 / 30fps / 488 frames (16.3s)
 *
 * Obsidian metallic studio (#0A0C0F) with a subtle horizon reflection line:
 * A molten liquid-chrome puddle morphs upward into a sculpted toroidal mercury ring
 * cradling a levitating chrome sphere while orbiting droplets detach and re-merge,
 * framed by reflective chrome typography "液态 / 金属 · LIQUID CHROME".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two sleek 244-frame liquid chrome showcase cycles inside 488 frames
  const cf = f % 244;

  // Stage 1 (0..48): Puddle rises & swells into metallic orb
  // Stage 2 (48..112): Torus ring splits around floating core + typography reveals
  // Stage 3 (112..204): Poised chrome hover with orbiting droplets
  // Stage 4 (204..244): Collapses back into liquid pool
  const swell = interpolate(cf, [0, 42, 206, 238], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const ringSplit = interpolate(cf, [42, 86, 194, 218], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const textIn = interpolate(cf, [64, 100, 192, 214], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const hoverY = Math.sin(f * 0.07) * 8;
  const dropletAng = f * 0.045;

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 66% 58% at 50% 48%, #22262D 0%, #101216 52%, #060709 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#E6ECF2',
      }}
    >
      {/* Subtle reflective studio floor line */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 846,
          height: 1.5,
          background:
            'linear-gradient(90deg, transparent 0%, rgba(190,205,220,0.35) 50%, transparent 100%)',
        }}
      />

      {/* Top Meta Header */}
      <div
        style={{
          position: 'absolute',
          top: 86,
          width: '100%',
          textAlign: 'center',
          fontFamily: MONO,
          fontSize: 18,
          letterSpacing: 5,
          color: '#8894A4',
          opacity: textIn,
        }}
      >
        Part.01
      </div>

      {/* Upper Chrome Typography: 液态 */}
      <div
        style={{
          position: 'absolute',
          top: 196,
          width: '100%',
          textAlign: 'center',
          fontSize: 108,
          fontWeight: 900,
          letterSpacing: 16,
          background:
            'linear-gradient(180deg, #FFFFFF 0%, #C7D1DC 38%, #525B68 56%, #E2E8F0 78%, #828E9E 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 10px 24px rgba(0, 0, 0, 0.72))',
          opacity: textIn,
          transform: `translateY(${((1 - textIn) * 32).toFixed(1)}px)`,
        }}
      >
        液态
      </div>

      {/* Central Sculpted Liquid Chrome Ring & Core SVG */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{position: 'absolute', inset: 0}}
      >
        <defs>
          <linearGradient id="chromeBand" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="18%" stopColor="#9EA9B8" />
            <stop offset="44%" stopColor="#161A20" />
            <stop offset="56%" stopColor="#F1F5F9" />
            <stop offset="76%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#262C36" />
          </linearGradient>
          <radialGradient id="chromeOrb" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="28%" stopColor="#C8D4E2" />
            <stop offset="62%" stopColor="#4A5564" />
            <stop offset="86%" stopColor="#1A2029" />
            <stop offset="100%" stopColor="#8A99AA" />
          </radialGradient>
        </defs>

        {/* Ground reflection shadow */}
        <ellipse
          cx={960}
          cy={852}
          rx={180 + swell * 90}
          ry={14}
          fill="rgba(0,0,0,0.65)"
          style={{filter: 'blur(8px)'}}
        />

        {/* Sculpted Chrome Ring & Core */}
        <g transform={`translate(960, ${(536 + hoverY).toFixed(1)})`}>
          {/* Outer morphing chrome shell */}
          <ellipse
            cx={0}
            cy={0}
            rx={170 + swell * 58}
            ry={54 + swell * 154}
            fill="url(#chromeBand)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth={2}
          />

          {/* Carved dark inner cavity when torus opens */}
          {ringSplit > 0.02 && (
            <ellipse
              cx={0}
              cy={12}
              rx={136 * ringSplit}
              ry={128 * ringSplit}
              fill="#0A0C10"
              stroke="rgba(200,215,230,0.35)"
              strokeWidth={2}
            />
          )}

          {/* Levitating liquid mercury sphere inside torus */}
          {ringSplit > 0.02 && (
            <circle
              cx={0}
              cy={-10 + Math.cos(f * 0.09) * 6}
              r={104 * ringSplit}
              fill="url(#chromeOrb)"
            />
          )}

          {/* Orbiting detached chrome droplets */}
          {[
            {a: dropletAng, r: 280, sz: 22},
            {a: dropletAng + 2.4, r: 252, sz: 14},
            {a: -dropletAng * 0.8 + 1.2, r: 305, sz: 10},
          ].map((d, i) => (
            <circle
              key={i}
              cx={Math.cos(d.a) * d.r}
              cy={Math.sin(d.a) * d.r * 0.56}
              r={d.sz * swell}
              fill="url(#chromeOrb)"
              opacity={0.9 * swell}
            />
          ))}
        </g>
      </svg>

      {/* Lower Chrome Typography: 金属 & LIQUID CHROME */}
      <div
        style={{
          position: 'absolute',
          bottom: 132,
          width: '100%',
          textAlign: 'center',
          opacity: textIn,
          transform: `translateY(${((1 - textIn) * -28).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            fontSize: 108,
            fontWeight: 900,
            letterSpacing: 16,
            background:
              'linear-gradient(180deg, #FFFFFF 0%, #CBD5E1 40%, #525B68 58%, #E2E8F0 80%, #8693A3 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 10px 24px rgba(0, 0, 0, 0.72))',
          }}
        >
          金属
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 18,
            letterSpacing: 10,
            color: '#94A3B8',
            marginTop: 12,
          }}
        >
          LIQUID CHROME
        </div>
      </div>
    </AbsoluteFill>
  );
};
