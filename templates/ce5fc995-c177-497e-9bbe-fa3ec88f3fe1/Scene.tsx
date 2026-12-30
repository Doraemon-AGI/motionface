import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 莫兰迪柔雾 · 动态标题模板
 * 1920×1080 / 30fps / 485 frames (16.2s)
 *
 * Soft blush-cream Morandi mist title template (#F9EFEA):
 * Diffused watercolor rose & sage clouds drift behind delicate wavy silk hairlines,
 * an architectural blush gradient arch with concentric curves rises on the left,
 * and refined italic serif typography reveals "莫兰迪柔雾 / BLUSH MORANDI".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SERIF = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two gentle 242-frame showcase cycles inside 485 frames
  const cf = f % 243;

  const archIn = interpolate(cf, [14, 58, 212, 236], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const titleIn = interpolate(cf, [42, 82, 206, 232], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const waveDraw = interpolate(cf, [6, 56], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  const drift1 = Math.sin(f * 0.035) * 28;
  const drift2 = Math.cos(f * 0.03) * 22;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FAF1EC',
        overflow: 'hidden',
        fontFamily: SERIF,
        color: '#2D2624',
      }}
    >
      {/* Diffused Watercolor Morandi Mist Blobs */}
      {[
        {x: 360 + drift1, y: 170, s: 360, c: 'rgba(244, 186, 192, 0.52)'},
        {x: 820 - drift2, y: 120, s: 250, c: 'rgba(176, 194, 178, 0.48)'},
        {x: 1520 + drift2, y: 175, s: 340, c: 'rgba(242, 168, 178, 0.55)'},
        {x: 1120 + drift1 * 0.7, y: 340, s: 220, c: 'rgba(235, 175, 182, 0.45)'},
        {x: 1840 - drift1, y: 495, s: 300, c: 'rgba(245, 174, 184, 0.52)'},
      ].map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: b.x,
            top: b.y,
            width: b.s,
            height: b.s,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            background: `radial-gradient(circle, ${b.c} 0%, rgba(250,241,236,0) 70%)`,
            filter: 'blur(26px)',
          }}
        />
      ))}

      {/* Delicate Wavy Silk Lines & Blush Arch SVG */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="archFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FCE9E6" stopOpacity="0.4" />
            <stop offset="65%" stopColor="#F8C6C8" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#F2A4AC" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Twin flowing pastel ribbons across upper third */}
        <path
          d={`M -40 280 Q 320 ${210 + drift2 * 0.5}, 680 285 T 1420 275 T 1980 260`}
          fill="none"
          stroke="rgba(186, 152, 146, 0.42)"
          strokeWidth={1.8}
          strokeDasharray={2200}
          strokeDashoffset={2200 * (1 - waveDraw)}
        />
        <path
          d={`M -40 325 Q 380 ${380 - drift1 * 0.4}, 760 315 T 1500 330 T 1980 305`}
          fill="none"
          stroke="rgba(218, 162, 166, 0.36)"
          strokeWidth={1.4}
          strokeDasharray={2200}
          strokeDashoffset={2200 * (1 - waveDraw)}
        />

        {/* Architectural Blush Archway on Left */}
        <g
          transform={`translate(0, ${((1 - archIn) * 160).toFixed(1)})`}
          opacity={archIn}
        >
          {/* Outer hairline arch frame */}
          <path
            d="M 118 1090 L 118 710 A 334 334 0 0 1 786 710 L 786 1090"
            fill="none"
            stroke="#C7A9A4"
            strokeWidth={2.5}
          />
          {/* Inner filled blush gradient arch */}
          <path
            d="M 154 1090 L 154 716 A 298 298 0 0 1 750 716 L 750 1090 Z"
            fill="url(#archFill)"
          />
          {/* Concentric Morandi sunrise arcs inside arch */}
          <path
            d="M 154 1080 A 305 235 0 0 1 750 1080"
            fill="none"
            stroke="#B68B8A"
            strokeWidth={1.8}
            opacity={0.7}
          />
          <path
            d="M 244 1080 A 210 165 0 0 1 660 1080"
            fill="none"
            stroke="#B68B8A"
            strokeWidth={1.5}
            opacity={0.6}
          />
          {/* Sage Morandi floating pearl inside arch */}
          <circle
            cx={364}
            cy={814 + Math.sin(f * 0.06) * 10}
            r={38}
            fill="#C7D2C1"
            opacity={0.82}
          />
        </g>
      </svg>

      {/* Top Meta Labels */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          top: 90,
          fontFamily: MONO,
          fontSize: 18,
          letterSpacing: 4,
          color: '#BBA49E',
          opacity: archIn,
        }}
      >
        Part.01
      </div>
      <div
        style={{
          position: 'absolute',
          right: 132,
          top: 90,
          fontFamily: MONO,
          fontSize: 13,
          letterSpacing: 4,
          color: '#C9B1AA',
          opacity: titleIn,
        }}
      >
        MORANDI · LOW CHROMA STUDY
      </div>

      {/* Right Elegant Italic Title Block */}
      <div
        style={{
          position: 'absolute',
          left: 1105,
          top: 560,
          opacity: titleIn,
          transform: `translateY(${((1 - titleIn) * 28).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 15,
            letterSpacing: 6,
            color: '#C3ABA5',
            marginBottom: 16,
            textAlign: 'right',
          }}
        >
          BLUSH MORANDI
        </div>
        <div
          style={{
            fontSize: 122,
            fontStyle: 'italic',
            fontWeight: 500,
            letterSpacing: 12,
            color: '#2B2422',
            lineHeight: 1.05,
          }}
        >
          莫兰迪柔雾
        </div>
        <div
          style={{
            width: 560,
            height: 1.5,
            background: 'linear-gradient(90deg, rgba(198,158,154,0) 0%, #C69E9A 50%, rgba(198,158,154,0) 100%)',
            marginTop: 28,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
