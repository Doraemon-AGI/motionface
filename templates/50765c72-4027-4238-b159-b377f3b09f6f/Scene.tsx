import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 蓝图制图台 · 动态标题模板
 * 1920×1080 / 30fps / 487 frames (16.2s)
 *
 * Crisp pale-cyan architectural blueprint drafting table (#DCEBF7):
 * Four precision drafting corner brackets frame a tilted cobalt stamp "Part.01",
 * bold navy engineering heading "重新定义随身影像" flanked by dimension callouts,
 * subtitle "PIXEL CRAFT SERIES", bottom segmented scale bar, and a rotating
 * concentric compass/target blueprint diagram on the right.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const COBALT = '#3B78D8';
const NAVY = '#1E3148';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two poised 243-frame drafting cycles inside 487 frames
  const cf = f % 244;

  const drawP = interpolate(cf, [8, 62], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const exitOp = interpolate(cf, [206, 232], [1, 0], CLAMP);
  const titleIn = interpolate(cf, [22, 54], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const compassDraw = interpolate(cf, [38, 102], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const scaleFill = interpolate(cf, [68, 118], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 55% 48%, #EBF4FB 0%, #D9E9F7 62%, #C9DFF2 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: NAVY,
      }}
    >
      {/* Faint Technical Drafting Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(59, 120, 216, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 120, 216, 0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <AbsoluteFill style={{opacity: exitOp}}>
        {/* Blueprint Vectors, Corner Brackets & Right Compass Target */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          {/* Four Technical L-Brackets */}
          <g stroke={COBALT} strokeWidth={3.5} fill="none" opacity={0.8}>
            <path d="M 90 156 L 90 90 L 156 90" />
            <path d="M 1764 90 L 1830 90 L 1830 156" />
            <path d="M 90 924 L 90 990 L 156 990" />
            <path d="M 1764 990 L 1830 990 L 1830 924" />
          </g>

          {/* Horizontal Dimension Callout Lines around Main Title */}
          <g stroke={COBALT} strokeWidth={2} opacity={drawP * 0.85}>
            <line x1={148} y1={372} x2={148 + 980 * drawP} y2={372} />
            <line x1={148} y1={362} x2={148} y2={382} />
            <line x1={1128} y1={362} x2={1128} y2={382} opacity={drawP > 0.9 ? 1 : 0} />

            <line x1={148} y1={556} x2={148 + 980 * drawP} y2={556} />
            <line x1={148} y1={650} x2={148 + 460 * drawP} y2={650} strokeWidth={1.5} opacity={0.65} />
          </g>

          {/* Right Blueprint Concentric Compass / Reticle Diagram */}
          <g transform="translate(1485, 558)">
            {[226, 178, 128, 72].map((r, i) => (
              <circle
                key={i}
                r={r}
                fill="none"
                stroke={COBALT}
                strokeWidth={i === 0 ? 3 : i === 2 ? 2.5 : 1.5}
                strokeDasharray={i === 1 ? '10 8' : `${(2 * Math.PI * r).toFixed(0)}`}
                strokeDashoffset={i === 1 ? 0 : (2 * Math.PI * r) * (1 - compassDraw)}
                opacity={i === 1 ? 0.55 * compassDraw : 0.88}
                transform={`rotate(${(f * (i % 2 === 0 ? 0.28 : -0.22)).toFixed(1)})`}
              />
            ))}
            {/* Crosshair axes */}
            <line x1={-268} y1={0} x2={268} y2={0} stroke={COBALT} strokeWidth={1.2} opacity={0.55 * compassDraw} />
            <line x1={0} y1={-268} x2={0} y2={268} stroke={COBALT} strokeWidth={1.2} opacity={0.55 * compassDraw} />
            <circle r={12} fill={COBALT} opacity={compassDraw} />

            {/* Diagonal leader callout to upper-right label */}
            <path
              d="M 160 -160 L 240 -230 L 315 -230"
              fill="none"
              stroke={COBALT}
              strokeWidth={2}
              opacity={compassDraw}
            />
            <rect x={248} y={-258} width={88} height={24} rx={4} fill="#FFFFFF" stroke={COBALT} strokeWidth={1.8} opacity={compassDraw} />
            <text x={292} y={-241} textAnchor="middle" fill={COBALT} fontFamily={MONO} fontSize={12} fontWeight={700} opacity={compassDraw}>
              R=226mm
            </text>

            {/* Curved architectural flow arrow bottom-left of compass */}
            <path
              d="M -290 185 Q -195 190 -165 120"
              fill="none"
              stroke={COBALT}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={compassDraw}
            />
          </g>
        </svg>

        {/* Top-left Tilted Stamp Badge "Part.01" */}
        <div
          style={{
            position: 'absolute',
            left: 148,
            top: 162,
            padding: '10px 26px',
            borderRadius: 10,
            border: `3px solid ${COBALT}`,
            backgroundColor: 'rgba(255, 255, 255, 0.62)',
            fontFamily: MONO,
            fontSize: 28,
            fontWeight: 800,
            color: COBALT,
            transform: 'rotate(-6deg)',
            opacity: drawP,
          }}
        >
          Part.01
        </div>

        {/* Main Drafting Title */}
        <div
          style={{
            position: 'absolute',
            left: 148,
            top: 410,
            fontSize: 106,
            fontWeight: 900,
            letterSpacing: 6,
            color: NAVY,
            opacity: titleIn,
            transform: `translateY(${((1 - titleIn) * 26).toFixed(1)}px)`,
          }}
        >
          重新定义随身影像
        </div>

        {/* Monospace Technical Subtitle */}
        <div
          style={{
            position: 'absolute',
            left: 148,
            top: 590,
            fontFamily: MONO,
            fontSize: 24,
            letterSpacing: 8,
            color: '#4E7298',
            opacity: titleIn,
          }}
        >
          PIXEL CRAFT SERIES
        </div>

        {/* Bottom Segmented Blueprint Scale Ruler */}
        <div
          style={{
            position: 'absolute',
            left: 148,
            bottom: 138,
            display: 'flex',
            width: 480,
            height: 22,
            border: `2.5px solid ${COBALT}`,
            borderRadius: 4,
            overflow: 'hidden',
            opacity: scaleFill,
          }}
        >
          {Array.from({length: 8}, (_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                backgroundColor: i % 2 === 0 ? COBALT : '#FFFFFF',
              }}
            />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
