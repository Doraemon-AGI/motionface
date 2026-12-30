import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Opener 开场 · 动态标题模板
 * 1920×1080 / 30fps / 485 frames (16.2s)
 *
 * Minimalist deep slate-teal HUD title opener (#102330):
 * Faint architectural corner brackets and slow-turning concentric calibration arcs frame
 * a top micro-pill "• Part 01", a crisp horizontal hairline expanding into a centered
 * title frame revealing bold "烧进 Flash", and wide-tracked monospace subtitle
 * "BURNED INTO FLASH" across two poised showcase cycles.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two clean 242-frame HUD cycles inside 485 frames
  const cf = f % 243;

  const pillIn = interpolate(cf, [8, 28, 206, 228], [0, 1, 1, 0], CLAMP);
  const frameOpen = interpolate(cf, [24, 62], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const frameClose = interpolate(cf, [196, 224], [1, 0], {
    ...CLAMP,
    easing: Easing.in(Easing.cubic),
  });
  const boxScale = Math.min(frameOpen, frameClose);

  const titleIn = interpolate(cf, [44, 72], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  }) * frameClose;

  const subIn = interpolate(cf, [64, 92], [0, 1], CLAMP) * frameClose;

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 48%, #1A3646 0%, #112430 52%, #0B1720 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#ECF4F8',
      }}
    >
      {/* Subtle HUD Reticle & Corner Viewfinder SVG */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        {/* Outer rotating calibration circles */}
        <g opacity={0.22}>
          <circle
            cx={960}
            cy={540}
            r={440}
            fill="none"
            stroke="#8CB6CC"
            strokeWidth={1.4}
            strokeDasharray="160 110 80 140"
            transform={`rotate(${(f * 0.16).toFixed(2)} 960 540)`}
          />
          <circle
            cx={960}
            cy={540}
            r={340}
            fill="none"
            stroke="#7CA8C0"
            strokeWidth={1}
            strokeDasharray="6 18"
            transform={`rotate(${(-f * 0.12).toFixed(2)} 960 540)`}
          />
        </g>

        {/* Four subtle HUD L-brackets */}
        <g stroke="rgba(162, 198, 218, 0.28)" strokeWidth={2} fill="none">
          <path d="M 64 110 L 64 64 L 110 64" />
          <path d="M 1810 64 L 1856 64 L 1856 110" />
          <path d="M 64 970 L 64 1016 L 110 1016" />
          <path d="M 1810 1016 L 1856 1016 L 1856 970" />
        </g>
      </svg>

      {/* Center Content Stack */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Top Micro Pill: • Part 01 */}
        <div
          style={{
            position: 'absolute',
            top: 344,
            padding: '6px 20px',
            borderRadius: 999,
            border: '1.5px solid rgba(168, 206, 224, 0.42)',
            backgroundColor: 'rgba(18, 42, 56, 0.65)',
            fontFamily: MONO,
            fontSize: 18,
            letterSpacing: 3,
            color: '#BBD6E4',
            opacity: pillIn,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{width: 7, height: 7, borderRadius: '50%', backgroundColor: '#5EEAD4'}} />
          <span>Part 01</span>
        </div>

        {/* Expanding Precision Title Frame */}
        <div
          style={{
            width: 660,
            height: 176,
            border: '2px solid rgba(208, 232, 244, 0.52)',
            backgroundColor: 'rgba(14, 32, 44, 0.36)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scaleX(${boxScale.toFixed(3)}) scaleY(${(0.08 + boxScale * 0.92).toFixed(3)})`,
            opacity: boxScale,
            position: 'relative',
          }}
        >
          {/* Corner ticks on frame */}
          <div style={{position: 'absolute', left: -5, top: -5, width: 10, height: 10, borderTop: '2px solid #93C5FD', borderLeft: '2px solid #93C5FD'}} />
          <div style={{position: 'absolute', right: -5, top: -5, width: 10, height: 10, borderTop: '2px solid #93C5FD', borderRight: '2px solid #93C5FD'}} />
          <div style={{position: 'absolute', left: -5, bottom: -5, width: 10, height: 10, borderBottom: '2px solid #93C5FD', borderLeft: '2px solid #93C5FD'}} />
          <div style={{position: 'absolute', right: -5, bottom: -5, width: 10, height: 10, borderBottom: '2px solid #93C5FD', borderRight: '2px solid #93C5FD'}} />

          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: 6,
              color: '#F4FAFC',
              textShadow: '0 0 28px rgba(125, 211, 252, 0.35)',
              opacity: titleIn,
              transform: `translateY(${((1 - titleIn) * 18).toFixed(1)}px)`,
            }}
          >
            烧进 Flash
          </div>
        </div>

        {/* Bottom Monospace Subtitle */}
        <div
          style={{
            position: 'absolute',
            top: 668,
            fontFamily: MONO,
            fontSize: 22,
            letterSpacing: 10,
            color: '#95B5C7',
            opacity: subIn,
            transform: `translateY(${((1 - subIn) * 12).toFixed(1)}px)`,
          }}
        >
          BURNED INTO FLASH
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
