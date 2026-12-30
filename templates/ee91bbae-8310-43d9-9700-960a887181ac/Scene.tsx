import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Cyber 章节卡 · 动态标题模板
 * 1280×720 / 30fps / 484 frames (16.1s)
 *
 * Neon cyber-violet (#0C0624 -> #270F5A) chapter card template:
 * A glowing cursor sweeps out a chamfered cyan-to-magenta neon border box, a tilted
 * vibrant purple pill badge "Part.02" snaps onto the top-left corner, bold white title
 * "如何编辑和导出" types in with cyber chevron accents ">>>>", orbital glow rings,
 * and sparkling 4-point stars across three clean showcase cycles.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const TITLE = '如何编辑和导出';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // 3 repeating 161-frame motion cycles across 484 frames
  const cf = f % 161;
  const drawP = interpolate(cf, [8, 42], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const exitOp = interpolate(cf, [132, 152], [1, 0], CLAMP);
  const badgeIn = interpolate(cf, [28, 46], [0, 1], {...CLAMP, easing: Easing.out(Easing.back(1.6))});
  const charCount = Math.floor(interpolate(cf, [42, 74], [0, TITLE.length], CLAMP));
  const ringIn = interpolate(cf, [52, 82], [0, 1], CLAMP);

  // Cursor drags from top-left to bottom-right corner of the chamfered frame
  const curX = interpolate(drawP, [0, 1], [190, 1085]);
  const curY = interpolate(drawP, [0, 1], [195, 525]);

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 68% 68% at 50% 48%, #261057 0%, #130833 52%, #080318 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#FFFFFF',
      }}
    >
      {/* Subtle Cyber Dot Matrix */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(167, 139, 250, 0.2) 1.5px, transparent 0)',
          backgroundSize: '36px 36px',
          opacity: 0.45,
        }}
      />

      <AbsoluteFill style={{opacity: exitOp}}>
        <svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
          <defs>
            <linearGradient id="cyberStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Sweeping tilted orbital energy ellipse */}
          <ellipse
            cx={640}
            cy={370}
            rx={515}
            ry={185}
            fill="none"
            stroke="url(#cyberStroke)"
            strokeWidth={2.5}
            opacity={ringIn * 0.55}
            transform={`rotate(-12 640 370)`}
            strokeDasharray="1600"
            strokeDashoffset={1600 * (1 - ringIn)}
          />

          {/* Chamfered Cyber Box */}
          <path
            d="M 218 205 L 1062 205 L 1086 229 L 1086 492 L 1062 516 L 218 516 L 194 492 L 194 229 Z"
            fill="rgba(16, 10, 42, 0.52)"
            stroke="url(#cyberStroke)"
            strokeWidth={3.5}
            filter="url(#neonGlow)"
            strokeDasharray={2400}
            strokeDashoffset={2400 * (1 - drawP)}
          />

          {/* Top-right 4-point sparkles */}
          {[
            {x: 1110, y: 120, s: 1.1},
            {x: 244, y: 472, s: 0.7},
          ].map((st, idx) => (
            <polygon
              key={idx}
              points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4"
              fill="#E0F2FE"
              opacity={ringIn * (0.6 + Math.sin(f * 0.25 + idx) * 0.4)}
              transform={`translate(${st.x}, ${st.y}) scale(${st.s})`}
            />
          ))}

          {/* Glowing Cyber Cursor Arrow */}
          <g
            transform={`translate(${curX.toFixed(1)}, ${curY.toFixed(1)})`}
            filter="url(#neonGlow)"
            opacity={drawP > 0.02 ? 1 : 0}
          >
            <polygon points="0,0 14,44 24,28 42,26" fill="#FFFFFF" stroke="#C084FC" strokeWidth={2} />
          </g>
        </svg>

        {/* Top-left Tilted Neon Badge "Part.02" */}
        <div
          style={{
            position: 'absolute',
            left: 162,
            top: 122,
            padding: '10px 30px',
            borderRadius: 10,
            background: 'linear-gradient(90deg, #6366F1 0%, #D946EF 100%)',
            boxShadow: '0 0 28px rgba(217, 70, 239, 0.75)',
            fontFamily: MONO,
            fontSize: 30,
            fontWeight: 800,
            fontStyle: 'italic',
            transform: `rotate(-8deg) scale(${badgeIn.toFixed(3)})`,
            opacity: badgeIn,
          }}
        >
          Part.02
        </div>

        {/* Chevron Accents */}
        <div
          style={{
            position: 'absolute',
            right: 292,
            top: 138,
            fontFamily: MONO,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: -4,
            color: '#C084FC',
            opacity: ringIn,
          }}
        >
          &gt;&gt;&gt;&gt;
        </div>
        <div
          style={{
            position: 'absolute',
            left: 230,
            bottom: 204,
            fontFamily: MONO,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: -3,
            color: '#818CF8',
            opacity: ringIn,
          }}
        >
          &lt;&lt;&lt;&lt;
        </div>

        {/* Center Main Cyber Title */}
        <div
          style={{
            position: 'absolute',
            left: 194,
            top: 205,
            width: 892,
            height: 311,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: 6,
            textShadow: '0 0 28px rgba(168, 85, 247, 0.65)',
          }}
        >
          {TITLE.slice(0, charCount)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
