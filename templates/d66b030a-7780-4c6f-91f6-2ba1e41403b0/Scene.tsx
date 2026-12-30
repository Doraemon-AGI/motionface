import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 云朵弹跳 · 动态标题模板
 * 1280×720 / 30fps / 485 frames (16.2s)
 *
 * Cheerful sky-blue gradient (#5AA3D6 -> #7AC0E8) playful brand title template:
 * Stitched white rounded product card ("产品图片") bounces into center while bold
 * white letters "BEYOND CLOUD" spring up along a soft arc, surrounded by floating
 * mini clouds, a looping paper airplane, top badge "• Part.01", and a billowy bottom
 * cloud bank labeled "HELLO" and "名称2".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const DISPLAY = '"Arial Black", "Impact", "Helvetica Neue", sans-serif';

const MiniCloud: React.FC<{x: number; y: number; scale?: number; opacity?: number}> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
}) => (
  <svg
    width={90}
    height={52}
    viewBox="0 0 90 52"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      opacity,
      filter: 'drop-shadow(0 6px 10px rgba(32, 92, 138, 0.2))',
    }}
  >
    <path
      d="M 22 44 L 68 44 C 78 44, 84 37, 84 29 C 84 22, 78 16, 70 16 C 67 7, 58 2, 47 2 C 36 2, 27 9, 25 18 C 16 18, 8 24, 8 32 C 8 39, 14 44, 22 44 Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Two lively 242-frame showcase cycles across 485 frames
  const cf = f % 243;

  const cardSpring = spring({
    frame: Math.max(0, cf - 6),
    fps,
    config: {damping: 11, stiffness: 140},
  });
  const cardFloat = Math.sin(f * 0.08) * 7;

  const cloudBankY = interpolate(cf, [32, 68, 210, 236], [140, 0, 0, 140], {
    ...CLAMP,
    easing: Easing.out(Easing.back(1.1)),
  });

  const planeAngle = interpolate(cf, [42, 180], [0, Math.PI * 2], CLAMP);
  const planeX = 640 + Math.cos(planeAngle) * 410;
  const planeY = 390 + Math.sin(planeAngle) * 110;

  const letters = 'BEYOND  CLOUD'.split('');

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #6BB5E0 0%, #589FD1 55%, #4B8EC2 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* Top-left Pill "• Part.01" */}
      <div
        style={{
          position: 'absolute',
          left: 44,
          top: 38,
          padding: '8px 20px',
          borderRadius: 999,
          backgroundColor: 'rgba(255, 255, 255, 0.24)',
          border: '1.5px solid rgba(255, 255, 255, 0.48)',
          color: '#FFFFFF',
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: '#FDE047'}} />
        <span>Part.01</span>
      </div>

      {/* Drifting Fluffy Mini Clouds */}
      <MiniCloud x={290 + Math.sin(f * 0.04) * 16} y={248} scale={0.95} opacity={0.95} />
      <MiniCloud x={985 + Math.cos(f * 0.045) * 18} y={245} scale={0.82} opacity={0.92} />
      <MiniCloud x={492 + Math.sin(f * 0.05 + 1) * 14} y={482} scale={0.72} opacity={0.88} />
      <MiniCloud x={755 + Math.cos(f * 0.05 + 2) * 14} y={488} scale={0.68} opacity={0.88} />

      {/* Center Stitched Product Image Placeholder Card */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 235 + cardFloat,
          width: 356,
          height: 356,
          borderRadius: 34,
          backgroundColor: '#EAECEE',
          boxShadow: '0 24px 52px rgba(24, 72, 112, 0.34)',
          transform: `translate(-50%, -50%) scale(${cardSpring.toFixed(3)})`,
          padding: 16,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            border: '3px dashed #B5BEC8',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
          }}
        >
          {/* Mountain & Sun Gallery Icon */}
          <svg width={150} height={116} viewBox="0 0 150 116">
            <circle cx={108} cy={28} r={14} fill="#8D96A0" />
            <polygon points="10,108 62,36 106,108" fill="#8D96A0" />
            <polygon points="74,108 108,60 144,108" fill="#76808B" />
          </svg>
          <div style={{fontSize: 38, fontWeight: 700, color: '#58626E', letterSpacing: 4}}>
            产品图片
          </div>
        </div>
      </div>

      {/* Bouncing Typography: BEYOND CLOUD */}
      <div
        style={{
          position: 'absolute',
          top: 412,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          gap: 10,
          fontFamily: DISPLAY,
          fontSize: 78,
          fontWeight: 900,
          color: '#FFFFFF',
          textShadow: '0 8px 20px rgba(24, 72, 112, 0.32)',
        }}
      >
        {letters.map((ch, idx) => {
          const sp = spring({
            frame: Math.max(0, cf - (18 + idx * 2)),
            fps,
            config: {damping: 10, stiffness: 180},
          });
          const bounceY = (1 - sp) * 60 + Math.sin(f * 0.1 + idx * 0.5) * 4;
          return (
            <span
              key={idx}
              style={{
                display: 'inline-block',
                minWidth: ch === ' ' ? 26 : undefined,
                opacity: sp,
                transform: `translateY(${bounceY.toFixed(1)}px) scale(${(0.7 + sp * 0.3).toFixed(3)})`,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>

      {/* Orbiting Paper Plane & Dashed Loop */}
      <svg width={1280} height={720} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <ellipse
          cx={640}
          cy={390}
          rx={410}
          ry={110}
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth={2}
          strokeDasharray="8 10"
        />
        <g transform={`translate(${planeX.toFixed(1)}, ${planeY.toFixed(1)}) rotate(${((planeAngle * 180) / Math.PI + 90).toFixed(1)})`}>
          <polygon points="0,-14 14,12 0,6 -14,12" fill="#FFFFFF" stroke="#3B7AA8" strokeWidth={2} />
        </g>
      </svg>

      {/* Billowy Bottom White Cloud Bank */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 118,
          transform: `translateY(${cloudBankY.toFixed(1)}px)`,
        }}
      >
        <svg width={1280} height={118} viewBox="0 0 1280 118" style={{display: 'block'}}>
          <path
            d="M -20 118 L -20 56 C 25 22, 95 22, 145 50 C 195 16, 285 16, 335 48 C 395 14, 485 14, 545 48 C 605 18, 695 18, 755 50 C 815 16, 905 16, 965 48 C 1025 18, 1115 18, 1175 48 C 1225 24, 1275 30, 1300 54 L 1300 118 Z"
            fill="#FFFFFF"
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            left: 56,
            bottom: 24,
            fontSize: 28,
            fontWeight: 900,
            color: '#2B4257',
            letterSpacing: 2,
          }}
        >
          HELLO
        </div>
        <div
          style={{
            position: 'absolute',
            right: 56,
            bottom: 24,
            fontSize: 28,
            fontWeight: 800,
            color: '#3B556E',
          }}
        >
          名称2
        </div>
      </div>
    </AbsoluteFill>
  );
};
