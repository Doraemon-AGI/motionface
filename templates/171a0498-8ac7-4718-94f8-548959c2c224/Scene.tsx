import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 霓虹电路 · 动态标题模板
 * 2048×1152 / 30fps / 487 frames (16.2s)
 *
 * High-res 2K dark neon PCB circuit frame (#0A0A1E -> #0F3446):
 * Glowing cyan & magenta circuit paths wrap the canvas with pulsing concentric target
 * nodes and zig-zag signal accents. A centered translucent neon glass card expands
 * with slanted gradient badge "Part.02" and crisp white title "如何编辑和导出".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Three clean 162-frame circuit cycles inside 487 frames
  const cf = f % 163;

  const traceDraw = interpolate(cf, [0, 38], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const cardOpen = interpolate(cf, [22, 54], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const exitOp = interpolate(cf, [134, 154], [1, 0], CLAMP);
  const badgeIn = interpolate(cf, [36, 56], [0, 1], {...CLAMP, easing: Easing.out(Easing.back(1.4))});
  const textIn = interpolate(cf, [46, 72], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  const pulse = 0.72 + Math.sin(f * 0.2) * 0.28;

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 64% 58% at 50% 52%, #0F384A 0%, #0B1228 56%, #070717 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#FFFFFF',
      }}
    >
      <AbsoluteFill style={{opacity: exitOp}}>
        <svg width={2048} height={1152} viewBox="0 0 2048 1152" style={{position: 'absolute', inset: 0}}>
          <defs>
            <linearGradient id="pcbLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="60%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
            <filter id="pcbGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="7" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Neon PCB Perimeter Traces */}
          <path
            d="M 120 70 L 380 70 L 420 110 L 420 330 L 460 330 L 460 110 L 500 70 L 1660 70 Q 1785 70 1785 195 L 1785 900 Q 1785 1020 1665 1020 L 210 1020"
            fill="none"
            stroke="url(#pcbLine)"
            strokeWidth={3.5}
            filter="url(#pcbGlow)"
            strokeDasharray={5200}
            strokeDashoffset={5200 * (1 - traceDraw)}
          />

          {/* Top circuit vertical pin leads */}
          {[710, 1020].map((x, idx) => (
            <g key={idx} opacity={traceDraw}>
              <path d={`M ${x} 260 L ${x} 140 L ${x + 120} 70`} fill="none" stroke="#F43F5E" strokeWidth={3} opacity={0.8} />
              <circle cx={x} cy={260} r={6} fill="#FB7185" />
            </g>
          ))}

          {/* Right side branch trace */}
          <path
            d="M 1785 600 L 1940 600 L 1940 770"
            fill="none"
            stroke="#F43F5E"
            strokeWidth={3}
            opacity={traceDraw * 0.85}
          />
          <circle cx={1940} cy={770} r={7} fill="#FB7185" opacity={traceDraw} />

          {/* Pulsing Concentric Cyan Radar Node Top-Left */}
          <g transform="translate(275, 290)" filter="url(#pcbGlow)" opacity={traceDraw}>
            <circle r={54} fill="none" stroke="#22D3EE" strokeWidth={2.5} opacity={0.4 * pulse} />
            <circle r={34} fill="none" stroke="#22D3EE" strokeWidth={3.5} opacity={0.75} />
            <circle r={14} fill="#67E8F9" />
          </g>

          {/* Neon Zigzag Waveform Accents ("M" spark) */}
          <path
            d="M 1835 280 L 1860 220 L 1882 272 L 1904 220 L 1930 280"
            fill="none"
            stroke="#F43F5E"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#pcbGlow)"
            opacity={textIn}
          />
          <path
            d="M 1575 960 L 1592 925 L 1606 955 L 1620 925 L 1636 960"
            fill="none"
            stroke="#F43F5E"
            strokeWidth={3}
            opacity={textIn * 0.8}
          />

          {/* Bottom-left Sparkle Star */}
          <polygon
            points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6"
            fill="#E0F2FE"
            filter="url(#pcbGlow)"
            opacity={textIn * pulse}
            transform="translate(278, 825)"
          />

          {/* Center Neon Glass Title Frame */}
          <g
            transform={`translate(1024, 588) scale(${(0.84 + cardOpen * 0.16).toFixed(3)})`}
            opacity={cardOpen}
          >
            <rect
              x={-610}
              y={-226}
              width={1220}
              height={452}
              rx={28}
              fill="rgba(10, 22, 42, 0.72)"
              stroke="url(#pcbLine)"
              strokeWidth={4.5}
              filter="url(#pcbGlow)"
            />
            {/* Faint center tech ring inside glass */}
            <circle r={126} fill="none" stroke="rgba(34, 211, 238, 0.22)" strokeWidth={2.5} />
          </g>
        </svg>

        {/* Top-left Slanted Gradient Pill "Part.02" */}
        <div
          style={{
            position: 'absolute',
            left: 448,
            top: 404,
            padding: '12px 52px',
            borderRadius: 6,
            background: 'linear-gradient(90deg, #F43F5E 0%, #34D399 100%)',
            boxShadow: '0 0 32px rgba(52, 211, 153, 0.65)',
            fontFamily: MONO,
            fontSize: 40,
            fontWeight: 800,
            fontStyle: 'italic',
            transform: `skewX(-18deg) scale(${badgeIn.toFixed(3)})`,
            opacity: badgeIn,
          }}
        >
          Part.02
        </div>

        {/* Center Main Heading */}
        <div
          style={{
            position: 'absolute',
            left: 414,
            top: 430,
            width: 1220,
            height: 360,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 138,
            fontWeight: 900,
            letterSpacing: 10,
            color: '#F8FAFC',
            textShadow: '0 0 34px rgba(56, 189, 248, 0.65)',
            opacity: textIn,
            transform: `translateY(${((1 - textIn) * 24).toFixed(1)}px)`,
          }}
        >
          如何编辑和导出
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
