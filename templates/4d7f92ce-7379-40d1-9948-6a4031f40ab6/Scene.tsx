import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 黑胶落针 · 动态标题模板
 * 1920×1080 / 30fps / 487 frames (16.2s)
 *
 * Warm vintage parchment backdrop (#F4E7D5) featuring an oversized spinning espresso-brown
 * vinyl LP with terracotta center label. A sleek silver tonearm swings gracefully onto the
 * grooves, sparking rhythmic soundwave rings and revealing bold retro typography
 * "转过的每一圈都算数" with an animated audio waveform bar ("NEEDLE DROP").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two smooth 243-frame showcase cycles inside 487 frames
  const cf = f % 244;

  const vinylIn = interpolate(cf, [4, 34, 214, 238], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  // Tonearm rotates from resting (-18 deg) onto vinyl groove (0 deg)
  const armDrop = interpolate(cf, [26, 62, 206, 230], [-20, 4, 4, -20], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const needleOn = cf >= 56 && cf < 210;
  const textIn = interpolate(cf, [58, 92, 202, 228], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const spinDeg = f * 2.4;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #F6EBDC 0%, #EFE0CC 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#462814',
      }}
    >
      {/* Top-left Label "Part.01" */}
      <div
        style={{
          position: 'absolute',
          left: 108,
          top: 90,
          fontFamily: MONO,
          fontSize: 18,
          letterSpacing: 4,
          color: '#A6886C',
          opacity: vinylIn,
        }}
      >
        Part.01
      </div>

      {/* Main Spinning Vinyl LP + Tonearm SVG */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{position: 'absolute', inset: 0, opacity: vinylIn}}
      >
        <defs>
          <radialGradient id="vinylDisc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6D452B" />
            <stop offset="42%" stopColor="#5A351E" />
            <stop offset="82%" stopColor="#4A2916" />
            <stop offset="100%" stopColor="#3B1F0F" />
          </radialGradient>
          <linearGradient id="vinylSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,235,208,0.22)" />
            <stop offset="38%" stopColor="rgba(255,235,208,0)" />
            <stop offset="62%" stopColor="rgba(255,235,208,0)" />
            <stop offset="100%" stopColor="rgba(255,235,208,0.18)" />
          </linearGradient>
        </defs>

        {/* Vinyl Record Group centered at (1190, 690) */}
        <g transform={`translate(1190, 690)`}>
          {/* Soft drop shadow */}
          <circle cx={14} cy={18} r={592} fill="rgba(68, 36, 16, 0.22)" />
          {/* Main LP Disc */}
          <g transform={`rotate(${spinDeg.toFixed(1)})`}>
            <circle r={590} fill="url(#vinylDisc)" />
            {/* Concentric micro grooves */}
            {Array.from({length: 22}, (_, i) => (
              <circle
                key={i}
                r={215 + i * 16.5}
                fill="none"
                stroke="rgba(244, 224, 198, 0.08)"
                strokeWidth={i % 4 === 0 ? 1.8 : 0.9}
              />
            ))}
            {/* Diagonal light sheen */}
            <circle r={590} fill="url(#vinylSheen)" />
            {/* Terracotta Orange Center Label */}
            <circle r={176} fill="#D96528" />
            <circle r={156} fill="none" stroke="rgba(255, 240, 220, 0.35)" strokeWidth={2} />
            <text
              x={0}
              y={-96}
              textAnchor="middle"
              fill="#FBE7D0"
              fontFamily={MONO}
              fontSize={16}
              letterSpacing={5}
            >
              SIDE A · 33 RPM
            </text>
            <circle r={18} fill="#F4E7D5" stroke="#5A351E" strokeWidth={4} />
          </g>

          {/* Sonic ripple rings where needle touches vinyl */}
          {needleOn &&
            [0, 1, 2].map((k) => {
              const p = ((f * 0.04 + k * 0.33) % 1);
              return (
                <circle
                  key={k}
                  cx={285}
                  cy={-225}
                  r={18 + p * 76}
                  fill="none"
                  stroke="#F4E3CC"
                  strokeWidth={2}
                  opacity={(1 - p) * 0.65}
                />
              );
            })}
        </g>

        {/* Sleek Silver Tonearm pivoted at top-right (1835, 195) */}
        <g transform={`translate(1835, 195) rotate(${armDrop.toFixed(2)})`}>
          <circle r={30} fill="#7B624E" stroke="#4D3626" strokeWidth={5} />
          <circle r={12} fill="#EFE2D0" />
          {/* Tonearm shaft */}
          <line x1={0} y1={0} x2={-355} y2={266} stroke="#C8CED6" strokeWidth={11} strokeLinecap="round" />
          <line x1={0} y1={0} x2={-355} y2={266} stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
          {/* Headshell cartridge */}
          <rect x={-385} y={252} width={44} height={22} rx={5} fill="#5C4434" transform="rotate(-36 -363 263)" />
        </g>
      </svg>

      {/* Bold Headline Overlapping Left Edge of Vinyl */}
      <div
        style={{
          position: 'absolute',
          left: 108,
          top: 280,
          fontSize: 94,
          fontWeight: 900,
          letterSpacing: 6,
          color: '#4B2A15',
          opacity: textIn,
          transform: `translateY(${((1 - textIn) * 28).toFixed(1)}px)`,
          textShadow: '0 2px 18px rgba(244, 231, 213, 0.55)',
        }}
      >
        转过的每一圈都算数
      </div>

      {/* Bottom-Left Audio Waveform & Metadata */}
      <div
        style={{
          position: 'absolute',
          left: 108,
          bottom: 120,
          opacity: textIn,
        }}
      >
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 6, color: '#8C6C52', marginBottom: 14}}>
          NEEDLE DROP
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 6, height: 42}}>
          {Array.from({length: 36}, (_, i) => {
            const amp = needleOn
              ? 4 + Math.abs(Math.sin(f * 0.28 + i * 0.65) * Math.sin(i * 0.35)) * 34
              : 3;
            return (
              <div
                key={i}
                style={{
                  width: 4,
                  height: amp,
                  borderRadius: 2,
                  backgroundColor: '#A97852',
                }}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
