import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 金缮合缝 · 动态标题模板
 * 1920×1080 / 30fps / 482 frames (16.1s)
 *
 * Refined Wabi-Sabi porcelain title card (#F2F0E8):
 * Two fractured ceramic halves drift together across an organic jagged fissure,
 * sealed top-to-bottom by a flowing river of liquid Kintsugi gold (#DFAF3C).
 * Calm serif typography reveals "Part.01 / 残缺本身就是完整 / KINTSUGI" paired with
 * a dark ceramic shard emblem traced in gold ("AU PATCH").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SERIF = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const CRACK_D =
  'M 940 -20 L 966 90 L 950 165 L 1015 290 L 1002 380 L 1068 510 L 1054 620 L 1118 760 L 1106 870 L 1164 1100';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two serene 240-frame Kintsugi cycles inside 482 frames
  const cf = f % 241;

  // Crack opens then closes cleanly
  const gap = interpolate(cf, [0, 32, 78, 210, 238], [26, 22, 0, 0, 24], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  // Liquid gold lacquer pours along the crack
  const goldPour = interpolate(cf, [52, 134], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const goldGlow = interpolate(cf, [110, 165, 220], [0.4, 1, 0.5], CLAMP);

  // Typography reveal
  const textIn = interpolate(cf, [90, 130], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const metaIn = interpolate(cf, [118, 152], [0, 1], CLAMP);
  const shardIn = interpolate(cf, [122, 160], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#1E1D1B',
        overflow: 'hidden',
        fontFamily: SERIF,
      }}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="porcelainL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6F5EF" />
            <stop offset="70%" stopColor="#EBE8DE" />
            <stop offset="100%" stopColor="#DDD9CC" />
          </linearGradient>
          <linearGradient id="porcelainR" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3F1E9" />
            <stop offset="55%" stopColor="#ECE9DF" />
            <stop offset="100%" stopColor="#D6D2C4" />
          </linearGradient>
          <linearGradient id="kintsugiGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F3D06B" />
            <stop offset="45%" stopColor="#D49B2A" />
            <stop offset="100%" stopColor="#F4CE62" />
          </linearGradient>
          <filter id="goldShimmer" x="-20%" y="-10%" width="140%" height="120%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Ceramic Plate Half */}
        <g transform={`translate(${(-gap).toFixed(2)}, 0)`}>
          <path
            d={`M -60 -20 L 940 -20 L 966 90 L 950 165 L 1015 290 L 1002 380 L 1068 510 L 1054 620 L 1118 760 L 1106 870 L 1164 1100 L -60 1100 Z`}
            fill="url(#porcelainL)"
          />
        </g>

        {/* Right Ceramic Plate Half */}
        <g transform={`translate(${gap.toFixed(2)}, 0)`}>
          <path
            d={`M 940 -20 L 1980 -20 L 1980 1100 L 1164 1100 L 1106 870 L 1118 760 L 1054 620 L 1068 510 L 1002 380 L 1015 290 L 950 165 L 966 90 Z`}
            fill="url(#porcelainR)"
          />
        </g>

        {/* Subtle Ceramic Seam Shadow */}
        {gap < 6 && (
          <path d={CRACK_D} fill="none" stroke="rgba(40,36,28,0.28)" strokeWidth={6} />
        )}

        {/* Flowing Liquid Kintsugi Gold Seam */}
        {goldPour > 0.01 && (
          <g filter="url(#goldShimmer)" opacity={0.85 + goldGlow * 0.15}>
            <path
              d={CRACK_D}
              fill="none"
              stroke="url(#kintsugiGold)"
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={1350}
              strokeDashoffset={1350 * (1 - goldPour)}
            />
            <path
              d={CRACK_D}
              fill="none"
              stroke="#FFF6CE"
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={1350}
              strokeDashoffset={1350 * (1 - goldPour)}
              opacity={0.75}
            />
          </g>
        )}
      </svg>

      {/* Editorial Left Typography */}
      <div
        style={{
          position: 'absolute',
          left: 145,
          top: 235,
          fontFamily: MONO,
          fontSize: 20,
          letterSpacing: 5,
          color: '#A59B87',
          opacity: metaIn,
        }}
      >
        Part.01
      </div>

      <div
        style={{
          position: 'absolute',
          left: 145,
          top: 465,
          fontSize: 96,
          fontWeight: 400,
          letterSpacing: 14,
          color: '#5E574A',
          opacity: textIn,
          transform: `translateY(${((1 - textIn) * 24).toFixed(1)}px)`,
        }}
      >
        残缺本身就是完整
      </div>

      <div
        style={{
          position: 'absolute',
          left: 145,
          bottom: 225,
          opacity: metaIn,
        }}
      >
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 10, color: '#9E9481'}}>
          KINTSUGI
        </div>
        <div style={{fontFamily: MONO, fontSize: 12, letterSpacing: 5, color: '#B8AF9C', marginTop: 10}}>
          REPAIR WITH GOLD · WABI SABI
        </div>
      </div>

      {/* Right Gold-Edged Ceramic Shard Patch */}
      <div
        style={{
          position: 'absolute',
          right: 210,
          top: 390,
          opacity: shardIn,
          transform: `scale(${(0.85 + shardIn * 0.15).toFixed(3)})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <svg width={320} height={310} viewBox="0 0 320 310" style={{filter: 'drop-shadow(0 18px 28px rgba(40,35,28,0.18))'}}>
          <polygon
            points="65,30 235,55 292,165 210,275 45,232 22,124"
            fill="#32302E"
            stroke="#DFB03E"
            strokeWidth={6}
          />
          <line x1={96} y1={182} x2={162} y2={156} stroke="#DFB03E" strokeWidth={4} strokeLinecap="round" />
          <line x1={184} y1={214} x2={240} y2={198} stroke="#DFB03E" strokeWidth={3} strokeLinecap="round" />
        </svg>
        <div style={{fontFamily: MONO, fontSize: 14, letterSpacing: 6, color: '#9D9380'}}>
          AU PATCH
        </div>
      </div>
    </AbsoluteFill>
  );
};
