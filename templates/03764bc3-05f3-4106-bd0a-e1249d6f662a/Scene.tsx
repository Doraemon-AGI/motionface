import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 八步流程 · 巡游连线（CONTENT WORKFLOW）
 * 1920×1080 / 60fps / 450 frames (7.5s)
 *
 * Dark emerald-obsidian canvas (#131313) with glossy 3D lime-green pill nodes
 * ("Aroll" -> "Broll" -> "动效" -> "花字" -> "音乐" -> "音效" -> "调色" -> "输出")
 * arranged in a serpentine vertical cascade as a smooth camera follows the growing
 * neon-green connector curves downward.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const STEPS: Array<{label: string; x: number; y: number}> = [
  {label: 'Aroll', x: 460, y: 310},
  {label: 'Broll', x: 855, y: 535},
  {label: '动效', x: 1125, y: 760},
  {label: '花字', x: 765, y: 985},
  {label: '音乐', x: 445, y: 1210},
  {label: '音效', x: 785, y: 1435},
  {label: '调色', x: 1035, y: 1660},
  {label: '输出', x: 725, y: 1885},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Camera smoothly tracks down from y=0 to y=1060 across frames 24..395
  const camY = interpolate(f, [18, 400], [0, 1065], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#131313',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Subtle bottom-right lime-green ambient glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle 680px at 84% 92%, rgba(84, 152, 22, 0.28) 0%, rgba(19, 19, 19, 0) 75%)',
        }}
      />

      {/* Scrolling Workflow World */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1920,
          height: 2400,
          transform: `translateY(${(-camY).toFixed(2)}px)`,
        }}
      >
        {/* Top editorial serif title */}
        <div
          style={{
            position: 'absolute',
            left: 280,
            top: 96,
            fontSize: 64,
            fontFamily: '"Times New Roman", Georgia, serif',
            fontStyle: 'italic',
            fontWeight: 500,
            color: '#F2F5EE',
            letterSpacing: 1.5,
          }}
        >
          CONTENT WORKFLOW
        </div>

        {/* Serpentine Bezier connectors */}
        <svg width={1920} height={2200} viewBox="0 0 1920 2200" style={{position: 'absolute', inset: 0}}>
          {STEPS.slice(0, -1).map((cur, idx) => {
            const nxt = STEPS[idx + 1];
            const segStart = 12 + idx * 46;
            const draw = interpolate(f, [segStart, segStart + 42], [0, 1], {
              ...CLAMP,
              easing: Easing.inOut(Easing.quad),
            });
            if (draw <= 0.005) return null;
            const y1 = cur.y + 52;
            const y2 = nxt.y - 52;
            const midY = (y1 + y2) * 0.5;
            const d = `M ${cur.x} ${y1} C ${cur.x} ${midY + 25}, ${nxt.x} ${midY - 25}, ${nxt.x} ${y2}`;
            return (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke="#6BC91A"
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeDasharray={620}
                strokeDashoffset={620 * (1 - draw)}
              />
            );
          })}
        </svg>

        {/* Glossy 3D Emerald-Lime Pill Nodes */}
        {STEPS.map((st, idx) => {
          const appearStart = idx === 0 ? 0 : idx * 46 - 4;
          const p = interpolate(f, [appearStart, appearStart + 24], [0, 1], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          });
          if (p <= 0.01) return null;

          return (
            <div
              key={st.label}
              style={{
                position: 'absolute',
                left: st.x - 185,
                top: st.y - 52,
                width: 370,
                height: 104,
                borderRadius: 52,
                background:
                  'radial-gradient(ellipse 80% 70% at 50% 24%, #82E61E 0%, #3E980B 56%, #1C5205 100%)',
                border: '2px solid rgba(178, 255, 102, 0.65)',
                boxShadow:
                  '0 16px 36px rgba(0, 0, 0, 0.55), inset 0 3px 10px rgba(220, 255, 165, 0.55)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#F7FBF2',
                fontSize: 38,
                fontFamily: 'Georgia, "Songti SC", "Noto Serif CJK SC", serif',
                fontStyle: 'italic',
                fontWeight: 600,
                letterSpacing: 1.5,
                opacity: p,
                transform: `scale(${(0.88 + 0.12 * p).toFixed(3)})`,
              }}
            >
              {st.label}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
