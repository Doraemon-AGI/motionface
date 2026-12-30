import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 网格标题 · 动态标题模板
 * 1920×1080 / 30fps / 486 frames (16.2s)
 *
 * Clean pale-ice blueprint grid backdrop (#EEF4FC) hosting a crisp floating white
 * showcase card: top-left pixel-dot badge "Part.01", bold charcoal heading
 * "重新定义随身影像" underlined by a wavy cobalt stroke and "PIXEL CRAFT SERIES",
 * paired with a minimalist blue line-art camera wrapped in delicate orbital rings.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const BLUE = '#3B7AD9';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Two crisp 243-frame showcase cycles inside 486 frames
  const cf = f % 243;

  const cardSpring = spring({
    frame: Math.max(0, cf - 10),
    fps,
    config: {damping: 14, stiffness: 135},
  });
  const cardExit = interpolate(cf, [208, 232], [1, 0], {
    ...CLAMP,
    easing: Easing.in(Easing.cubic),
  });
  const textIn = interpolate(cf, [28, 60], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const ringDraw = interpolate(cf, [44, 96], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#EEF4FC',
        backgroundImage:
          'linear-gradient(to right, rgba(164, 192, 228, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(164, 192, 228, 0.25) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#1E293B',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Floating Decorative Sparkles & Diamonds Outside Card */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{position: 'absolute', inset: 0, opacity: cardExit * ringDraw}}
      >
        {[
          {x: 340, y: 215, kind: 'diamond', col: '#1E293B'},
          {x: 295, y: 720, kind: 'plus', col: BLUE},
          {x: 1620, y: 270, kind: 'star', col: BLUE},
          {x: 1660, y: 470, kind: 'diamond', col: '#1E293B'},
          {x: 1560, y: 815, kind: 'plus', col: '#64748B'},
        ].map((d, i) => {
          const dy = Math.sin(f * 0.07 + i) * 10;
          if (d.kind === 'diamond') {
            return (
              <rect
                key={i}
                x={d.x - 10}
                y={d.y - 10 + dy}
                width={20}
                height={20}
                fill={d.col}
                transform={`rotate(45 ${d.x} ${d.y + dy})`}
              />
            );
          }
          if (d.kind === 'plus') {
            return (
              <g key={i} stroke={d.col} strokeWidth={3.5} transform={`translate(${d.x}, ${d.y + dy})`}>
                <line x1={-12} y1={0} x2={12} y2={0} />
                <line x1={0} y1={-12} x2={0} y2={12} />
              </g>
            );
          }
          return (
            <polygon
              key={i}
              points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4"
              fill="none"
              stroke={d.col}
              strokeWidth={2.5}
              transform={`translate(${d.x}, ${d.y + dy})`}
            />
          );
        })}
      </svg>

      {/* Main White Elevated Showcase Card */}
      <div
        style={{
          width: 1120,
          height: 675,
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          border: '2px solid rgba(147, 184, 232, 0.45)',
          boxShadow: '0 32px 72px rgba(59, 122, 217, 0.14)',
          padding: '64px 76px',
          boxSizing: 'border-box',
          position: 'relative',
          transform: `scale(${(0.86 + cardSpring * 0.14).toFixed(3)})`,
          opacity: cardExit * Math.min(1, cf / 12),
        }}
      >
        {/* Top-left Pixel Dot Badge "Part.01" */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 44,
            opacity: textIn,
          }}
        >
          <div style={{display: 'grid', gridTemplateColumns: '8px 8px', gap: 4}}>
            <span style={{width: 8, height: 8, backgroundColor: BLUE}} />
            <span style={{width: 8, height: 8, backgroundColor: '#93C5FD'}} />
            <span style={{width: 8, height: 8, backgroundColor: '#93C5FD'}} />
            <span style={{width: 8, height: 8, backgroundColor: BLUE}} />
          </div>
          <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: BLUE}}>
            Part.01
          </span>
        </div>

        {/* Left Main Heading + Wavy Underline + Subtitle */}
        <div
          style={{
            maxWidth: 680,
            opacity: textIn,
            transform: `translateY(${((1 - textIn) * 24).toFixed(1)}px)`,
          }}
        >
          <div
            style={{
              fontSize: 78,
              fontWeight: 900,
              letterSpacing: 3,
              color: '#1E293B',
              lineHeight: 1.15,
            }}
          >
            重新定义随身影像
          </div>
          {/* Wavy cobalt underline */}
          <svg width={560} height={24} viewBox="0 0 560 24" style={{marginTop: 10, display: 'block'}}>
            <path
              d="M 0 12 Q 70 2, 140 12 T 280 12 T 420 12 T 560 12"
              fill="none"
              stroke={BLUE}
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray={600}
              strokeDashoffset={600 * (1 - ringDraw)}
            />
          </svg>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 18,
              letterSpacing: 6,
              color: '#7D95B5',
              marginTop: 18,
            }}
          >
            PIXEL CRAFT SERIES
          </div>
        </div>

        {/* Right Minimalist Line-Art Pocket Camera with Orbital Ring */}
        <div
          style={{
            position: 'absolute',
            right: 54,
            bottom: 44,
            width: 390,
            height: 390,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width={390} height={390} viewBox="-195 -195 390 390">
            {/* Orbital Blueprint Circles */}
            <circle
              r={174}
              fill="none"
              stroke={BLUE}
              strokeWidth={2}
              opacity={0.45 * ringDraw}
              strokeDasharray="1100"
              strokeDashoffset={1100 * (1 - ringDraw)}
            />
            <circle
              r={138}
              fill="none"
              stroke="#93C5FD"
              strokeWidth={1.5}
              strokeDasharray="8 10"
              opacity={0.75 * ringDraw}
              transform={`rotate(${(f * 0.4).toFixed(1)})`}
            />

            {/* Rounded Line-Art Camera Body */}
            <g transform={`scale(${(0.85 + cardSpring * 0.15).toFixed(3)})`}>
              <rect
                x={-118}
                y={-96}
                width={236}
                height={196}
                rx={34}
                fill="#FFFFFF"
                stroke={BLUE}
                strokeWidth={5}
              />
              {/* Top viewfinder strip */}
              <line x1={-118} y1={-46} x2={118} y2={-46} stroke={BLUE} strokeWidth={3} opacity={0.6} />
              <rect x={-92} y={-80} width={38} height={18} rx={6} fill="#DBEAFE" stroke={BLUE} strokeWidth={3} />
              <line x1={58} y1={-76} x2={96} y2={-76} stroke={BLUE} strokeWidth={4} strokeLinecap="round" />
              <line x1={68} y1={-62} x2={96} y2={-62} stroke={BLUE} strokeWidth={4} strokeLinecap="round" />

              {/* Center Concentric Camera Lens */}
              <circle cx={0} cy={22} r={58} fill="#EFF6FF" stroke={BLUE} strokeWidth={5} />
              <circle cx={0} cy={22} r={36} fill="#1E293B" stroke={BLUE} strokeWidth={4} />
              <circle cx={0} cy={22} r={16} fill="#3B7AD9" />
              <circle cx={-10} cy={12} r={6} fill="#FFFFFF" />
            </g>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
