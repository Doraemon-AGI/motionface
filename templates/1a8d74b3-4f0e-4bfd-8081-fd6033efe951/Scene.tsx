import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 芯片弹跳 · 动态标题模板
 * 1280×720 / 30fps / 486 frames (16.2s)
 *
 * Dark silicon PCB circuit backdrop (#091017) with glowing golden via nodes & traces.
 * A metallic square AI processor die ringed with 32 illuminated amber pins springs
 * into center holding a framed "产品图片" placeholder, crowned by bold glowing
 * typography "AI CHIP" and top-left badge "Part.01".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const DISPLAY = '"Arial Black", "Impact", "Helvetica Neue", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const GOLD = '#F5C43E';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Two clean 243-frame showcase cycles inside 486 frames
  const cf = f % 243;

  const chipSpring = spring({
    frame: Math.max(0, cf - 6),
    fps,
    config: {damping: 11, stiffness: 150},
  });
  const powerOn = interpolate(cf, [26, 54, 212, 234], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const titlePop = spring({
    frame: Math.max(0, cf - 28),
    fps,
    config: {damping: 12, stiffness: 165},
  });

  const pinPulse = 0.72 + Math.sin(f * 0.22) * 0.28;
  const pins = Array.from({length: 8}, (_, i) => i);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 52%, #111F2A 0%, #091118 58%, #05090E 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#F8FAFC',
      }}
    >
      {/* PCB Traces & Glowing Gold Solder Nodes */}
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
        <g stroke="#1C3344" strokeWidth={2} fill="none">
          <path d="M 40 90 L 380 90 L 420 130 L 420 260" />
          <path d="M 1240 90 L 900 90 L 860 130 L 860 260" />
          <path d="M 40 615 L 410 615 L 450 575 L 450 470" />
          <path d="M 1240 615 L 870 615 L 830 575 L 830 470" />
          <path d="M 190 40 L 190 680" opacity={0.45} />
          <path d="M 1090 40 L 1090 680" opacity={0.45} />
          <path d="M 40 360 L 420 360" opacity={0.5} />
          <path d="M 860 360 L 1240 360" opacity={0.5} />
        </g>

        {/* Illuminated Gold Via Pads */}
        {[
          [85, 90],
          [378, 90],
          [902, 90],
          [1195, 90],
          [85, 615],
          [240, 615],
          [1040, 615],
          [1195, 615],
          [190, 360],
          [1090, 360],
        ].map(([x, y], i) => {
          const glow = powerOn * (0.55 + Math.sin(f * 0.16 + i * 0.9) * 0.45);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={12} fill={GOLD} opacity={glow * 0.28} />
              <circle cx={x} cy={y} r={4.5} fill={GOLD} opacity={0.35 + glow * 0.65} />
            </g>
          );
        })}
      </svg>

      {/* Top-left Pill Badge "Part.01" */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 52,
          padding: '7px 22px',
          borderRadius: 999,
          border: `2px solid ${GOLD}`,
          backgroundColor: 'rgba(18, 28, 36, 0.85)',
          color: GOLD,
          fontFamily: MONO,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          opacity: powerOn,
          boxShadow: `0 0 18px rgba(245, 196, 62, 0.35)`,
        }}
      >
        <span style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: GOLD}} />
        <span>Part.01</span>
      </div>

      {/* Hero Title Above Chip: AI / CHIP */}
      <div
        style={{
          position: 'absolute',
          top: 76,
          width: '100%',
          textAlign: 'center',
          fontFamily: DISPLAY,
          lineHeight: 0.95,
          opacity: powerOn,
          transform: `scale(${(0.75 + titlePop * 0.25).toFixed(3)}) translateY(${((1 - titlePop) * 24).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            fontSize: 54,
            letterSpacing: 10,
            color: '#FFFFFF',
            textShadow: '0 0 26px rgba(245, 196, 62, 0.55)',
          }}
        >
          AI
        </div>
        <div
          style={{
            fontSize: 72,
            letterSpacing: 12,
            color: '#FFFFFF',
            textShadow: '0 0 32px rgba(245, 196, 62, 0.6)',
          }}
        >
          CHIP
        </div>
      </div>

      {/* Center Bouncing AI Silicon Chip Package */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 432,
          width: 396,
          height: 396,
          transform: `translate(-50%, -50%) scale(${(0.55 + chipSpring * 0.45).toFixed(3)})`,
        }}
      >
        {/* Outer Golden Pin Ring */}
        {pins.map((i) => {
          const pos = 52 + i * 42;
          const activeGlow = powerOn * pinPulse;
          const pinStyle: React.CSSProperties = {
            position: 'absolute',
            backgroundColor: GOLD,
            borderRadius: 4,
            opacity: 0.22 + activeGlow * 0.78,
            boxShadow: activeGlow > 0.2 ? `0 0 16px ${GOLD}` : 'none',
          };
          return (
            <React.Fragment key={i}>
              <div style={{...pinStyle, left: pos - 6, top: -18, width: 12, height: 24}} />
              <div style={{...pinStyle, left: pos - 6, bottom: -18, width: 12, height: 24}} />
              <div style={{...pinStyle, left: -18, top: pos - 6, width: 24, height: 12}} />
              <div style={{...pinStyle, right: -18, top: pos - 6, width: 24, height: 12}} />
            </React.Fragment>
          );
        })}

        {/* Dark Ceramic Package Body */}
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 34,
            background: 'linear-gradient(145deg, #1E252D 0%, #0E1318 100%)',
            border: `3px solid ${powerOn > 0.2 ? 'rgba(245, 196, 62, 0.72)' : '#334155'}`,
            boxShadow:
              powerOn > 0.2
                ? '0 0 54px rgba(245, 196, 62, 0.35), inset 0 0 28px rgba(245, 196, 62, 0.14)'
                : '0 24px 48px rgba(0, 0, 0, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 36,
            boxSizing: 'border-box',
          }}
        >
          {/* Inner Die Cavity & Product Image Placeholder */}
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 22,
              backgroundColor: '#EAECEF',
              border: '3px dashed #B0B8C2',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <svg width={128} height={98} viewBox="0 0 150 116">
              <circle cx={108} cy={28} r={14} fill="#8A94A0" />
              <polygon points="10,108 62,36 106,108" fill="#8A94A0" />
              <polygon points="74,108 108,60 144,108" fill="#707A85" />
            </svg>
            <div style={{fontSize: 32, fontWeight: 800, color: '#4B5563', letterSpacing: 3}}>
              产品图片
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
