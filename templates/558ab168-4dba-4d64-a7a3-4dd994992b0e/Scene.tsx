import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Cyber2 开场 · 动态标题模板
 * 2048×1152 / 30fps / 485 frames (16.2s)
 *
 * High-resolution 2K cyber-indigo opener (#110730 -> #2C1068):
 * Sweeping luminous cyan-violet energy ribbons cross behind a precision corner-node
 * neon marquee drawn by an electric cursor. Top-left slanted magenta pill "Part.02"
 * pops onto the frame as crisp white heading "如何编辑和导出" illuminates alongside
 * pulsing cyan chevrons ">>>" and starlight glints.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // 3 clean 161-frame showcase loops inside 485 frames
  const cf = f % 162;

  const drawP = interpolate(cf, [8, 42], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const exitOp = interpolate(cf, [132, 154], [1, 0], CLAMP);
  const badgeIn = interpolate(cf, [28, 46], [0, 1], {...CLAMP, easing: Easing.out(Easing.back(1.5))});
  const textIn = interpolate(cf, [38, 66], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const fxIn = interpolate(cf, [48, 78], [0, 1], CLAMP);

  const curX = interpolate(drawP, [0, 1], [440, 1625]);
  const curY = interpolate(drawP, [0, 1], [375, 810]);

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 68% 68% at 48% 48%, #321378 0%, #16093E 52%, #09041E 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#FFFFFF',
      }}
    >
      <AbsoluteFill style={{opacity: exitOp}}>
        <svg width={2048} height={1152} viewBox="0 0 2048 1152" style={{position: 'absolute', inset: 0}}>
          <defs>
            <linearGradient id="c2Ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.1" />
              <stop offset="45%" stopColor="#60A5FA" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#C084FC" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="c2Box" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#E879F9" />
            </linearGradient>
            <filter id="c2Glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Sweeping Cyber Energy Arcs */}
          <path
            d="M 110 1050 C 420 420, 1080 280, 1980 120"
            fill="none"
            stroke="url(#c2Ribbon)"
            strokeWidth={4}
            opacity={0.75 * fxIn}
          />
          <path
            d="M 220 1120 C 560 510, 1220 350, 2040 210"
            fill="none"
            stroke="url(#c2Ribbon)"
            strokeWidth={2.5}
            opacity={0.55 * fxIn}
          />

          {/* Main Neon Marquee Rectangle */}
          <rect
            x={420}
            y={360}
            width={1208}
            height={446}
            rx={16}
            fill="rgba(18, 12, 54, 0.56)"
            stroke="url(#c2Box)"
            strokeWidth={4}
            filter="url(#c2Glow)"
            strokeDasharray={3400}
            strokeDashoffset={3400 * (1 - drawP)}
          />

          {/* 4 Glowing Cyan Anchor Dots at Corners */}
          {[
            [420, 360],
            [1628, 360],
            [420, 806],
            [1628, 806],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={8}
              fill="#67E8F9"
              filter="url(#c2Glow)"
              opacity={drawP}
            />
          ))}

          {/* Top-right 4-point star sparkle */}
          <polygon
            points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6"
            fill="#BAE6FD"
            filter="url(#c2Glow)"
            opacity={fxIn * (0.6 + Math.sin(f * 0.24) * 0.4)}
            transform="translate(1788, 252)"
          />
          <polygon
            points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4"
            fill="#E9D5FF"
            opacity={fxIn * 0.85}
            transform="translate(275, 290)"
          />

          {/* Electric Cursor */}
          <g transform={`translate(${curX.toFixed(1)}, ${curY.toFixed(1)})`} filter="url(#c2Glow)">
            <polygon points="0,0 20,62 34,38 58,36" fill="#FFFFFF" stroke="#38BDF8" strokeWidth={3} />
          </g>
        </svg>

        {/* Top-left Slanted Magenta-Violet Badge "Part.02" */}
        <div
          style={{
            position: 'absolute',
            left: 448,
            top: 306,
            padding: '12px 44px',
            borderRadius: 12,
            background: 'linear-gradient(90deg, #6366F1 0%, #D946EF 100%)',
            boxShadow: '0 0 36px rgba(217, 70, 239, 0.78)',
            fontFamily: MONO,
            fontSize: 42,
            fontWeight: 800,
            fontStyle: 'italic',
            transform: `skewX(-12deg) scale(${badgeIn.toFixed(3)})`,
            opacity: badgeIn,
          }}
        >
          Part.02
        </div>

        {/* Top-right Cyan Chevrons >>> */}
        <div
          style={{
            position: 'absolute',
            right: 298,
            top: 232,
            fontFamily: MONO,
            fontSize: 46,
            fontWeight: 900,
            letterSpacing: 6,
            color: '#38BDF8',
            textShadow: '0 0 22px rgba(56, 189, 248, 0.85)',
            opacity: fxIn,
          }}
        >
          &gt;&gt;&gt;
        </div>

        {/* Bottom-left Subtle Chevrons >> */}
        <div
          style={{
            position: 'absolute',
            left: 448,
            bottom: 266,
            fontFamily: MONO,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: 4,
            color: '#818CF8',
            opacity: fxIn * 0.85,
          }}
        >
          &gt;&gt;
        </div>

        {/* Main Center Title */}
        <div
          style={{
            position: 'absolute',
            left: 420,
            top: 360,
            width: 1208,
            height: 446,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 136,
            fontWeight: 900,
            letterSpacing: 8,
            color: '#F8FAFC',
            textShadow: '0 0 38px rgba(129, 140, 248, 0.7)',
            opacity: textIn,
            transform: `scale(${(0.92 + textIn * 0.08).toFixed(3)})`,
          }}
        >
          如何编辑和导出
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
