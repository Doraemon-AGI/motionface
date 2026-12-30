import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 四项检查图解｜竖屏设备检查 B-roll
 * 1080×1920 / 30fps / 150 frames (5.0s)
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", -apple-system, sans-serif';

const enterProgress = (frame: number, start: number, dur = 8) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

interface CheckCardProps {
  index: number;
  label: string;
  x: number;
  y: number;
  progress: number;
  pulse: number;
}

const CheckCard: React.FC<CheckCardProps> = ({index, label, x, y, progress, pulse}) => {
  if (progress <= 0.001) return null;
  const translateY = (1 - progress) * 18;
  const borderAlpha = 0.28 + 0.36 * pulse;
  const bgAlpha = 0.56 + 0.14 * pulse;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 438,
        height: 154,
        borderRadius: 24,
        backgroundColor: `rgba(22, 38, 60, ${bgAlpha.toFixed(3)})`,
        border: `2px solid rgba(114, 158, 214, ${borderAlpha.toFixed(3)})`,
        boxShadow:
          pulse > 0.02
            ? `0 8px 28px rgba(72, 138, 255, ${(0.18 * pulse).toFixed(3)})`
            : '0 6px 20px rgba(3, 8, 16, 0.35)',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 32,
        boxSizing: 'border-box',
        opacity: progress,
        transform: `translateY(${translateY.toFixed(2)}px)`,
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: '#4D8EF7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#0A1628',
          fontSize: 32,
          fontWeight: 800,
          marginRight: 24,
          flexShrink: 0,
        }}
      >
        {index}
      </div>
      <div
        style={{
          color: '#EEF3FA',
          fontSize: 50,
          fontWeight: 700,
          letterSpacing: 1,
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  const headerIn = enterProgress(frame, 0, 10);
  const p1 = enterProgress(frame, 1, 8);
  const p2 = enterProgress(frame, 58, 8);
  const p3 = enterProgress(frame, 76, 8);
  const p4 = enterProgress(frame, 104, 8);

  const pulseOf = (start: number) =>
    interpolate(frame, [start, start + 5, start + 18], [0, 1, 0], CLAMP);

  const screenHighlight = p3;
  const screenStrokeWidth = interpolate(screenHighlight, [0, 1], [5.5, 13], CLAMP);
  const screenR = Math.round(interpolate(screenHighlight, [0, 1], [116, 105], CLAMP));
  const screenG = Math.round(interpolate(screenHighlight, [0, 1], [146, 163], CLAMP));
  const screenB = Math.round(interpolate(screenHighlight, [0, 1], [178, 255], CLAMP));
  const screenStroke = `rgb(${screenR}, ${screenG}, ${screenB})`;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0C1520',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Ambient radial lighting matching right-center soft blue glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle 760px at 74% 38%, rgba(42, 82, 138, 0.34) 0%, rgba(19, 36, 58, 0.16) 52%, rgba(10, 18, 28, 0) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(16, 26, 39, 0.65) 0%, rgba(9, 17, 27, 0.2) 50%, rgba(8, 14, 22, 0.85) 100%)',
        }}
      />

      {/* Top editorial header */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 174,
          opacity: headerIn,
          transform: `translateY(${((1 - headerIn) * 10).toFixed(2)}px)`,
        }}
      >
        <div
          style={{
            color: '#9AB0C7',
            fontSize: 38,
            fontWeight: 600,
            letterSpacing: 1.5,
            marginBottom: 24,
          }}
        >
          设备检查 · 图解模板
        </div>
        <div
          style={{
            color: '#F3F7FC',
            fontSize: 74,
            fontWeight: 800,
            letterSpacing: 1.5,
            lineHeight: 1.18,
          }}
        >
          这四项，要看清
        </div>
        <div
          style={{
            marginTop: 38,
            width: 120,
            height: 7,
            borderRadius: 3.5,
            backgroundColor: '#4D8AF8',
          }}
        />
      </div>

      {/* Central laptop wireframe + 4 progressive diagnostic modules */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
      >
        <defs>
          <filter id="scr-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Laptop screen bezel (highlights on step 3: 屏幕) */}
        <rect
          x={220}
          y={568}
          width={640}
          height={368}
          rx={24}
          fill="#0B141F"
          stroke={screenStroke}
          strokeWidth={screenStrokeWidth}
          filter={screenHighlight > 0.2 ? 'url(#scr-glow)' : undefined}
        />

        {/* Laptop base trapezoid */}
        <path
          d="M 222 962 L 858 962 L 926 1014 Q 936 1022 924 1029 L 156 1029 Q 144 1022 154 1014 Z"
          fill="rgba(22, 37, 56, 0.55)"
          stroke="#7290AE"
          strokeWidth={5.5}
          strokeLinejoin="round"
        />
        <line
          x1={456}
          y1={993}
          x2={624}
          y2={993}
          stroke="#7896B4"
          strokeWidth={6}
          strokeLinecap="round"
        />

        {/* 1. Battery icon (top-left inside screen) */}
        <g
          opacity={p1}
          transform={`translate(0 ${((1 - p1) * 10).toFixed(2)})`}
        >
          <rect
            x={284}
            y={640}
            width={162}
            height={86}
            rx={12}
            fill="rgba(74, 141, 248, 0.06)"
            stroke="#4A8DF8"
            strokeWidth={5.5}
          />
          <path
            d="M 446 664 L 460 664 Q 464 664 464 668 L 464 698 Q 464 702 460 702 L 446 702"
            fill="none"
            stroke="#4A8DF8"
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          {[308, 338, 368].map((bx) => (
            <line
              key={bx}
              x1={bx}
              y1={663}
              x2={bx}
              y2={703}
              stroke="#5BA0FF"
              strokeWidth={6}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* 2. Storage / HDD icon (bottom-left inside screen) */}
        {p2 > 0.001 && (
          <g
            opacity={p2}
            transform={`translate(0 ${((1 - p2) * 12).toFixed(2)})`}
          >
            <rect
              x={284}
              y={790}
              width={180}
              height={90}
              rx={13}
              fill="rgba(74, 141, 248, 0.06)"
              stroke="#4A8DF8"
              strokeWidth={5.5}
            />
            <line
              x1={310}
              y1={818}
              x2={420}
              y2={818}
              stroke="#5BA0FF"
              strokeWidth={6}
              strokeLinecap="round"
            />
            <line
              x1={310}
              y1={844}
              x2={388}
              y2={844}
              stroke="#5BA0FF"
              strokeWidth={6}
              strokeLinecap="round"
            />
            <line
              x1={418}
              y1={862}
              x2={440}
              y2={862}
              stroke="#5BA0FF"
              strokeWidth={6}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* 4. Performance / CPU chip icon (right inside screen) */}
        {p4 > 0.001 && (
          <g
            opacity={p4}
            transform={`translate(0 ${((1 - p4) * 12).toFixed(2)})`}
          >
            {[618, 654, 690, 726].map((px) => (
              <React.Fragment key={px}>
                <line
                  x1={px}
                  y1={654}
                  x2={px}
                  y2={674}
                  stroke="#5BA0FF"
                  strokeWidth={5.5}
                  strokeLinecap="round"
                />
                <line
                  x1={px}
                  y1={836}
                  x2={px}
                  y2={856}
                  stroke="#5BA0FF"
                  strokeWidth={5.5}
                  strokeLinecap="round"
                />
              </React.Fragment>
            ))}
            <rect
              x={606}
              y={690}
              width={132}
              height={132}
              rx={16}
              fill="rgba(74, 141, 248, 0.07)"
              stroke="#4A8DF8"
              strokeWidth={5.5}
            />
            <polyline
              points="634,782 662,750 682,764 712,726"
              fill="none"
              stroke="#63A6FF"
              strokeWidth={6.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>

      {/* 2x2 checklist cards */}
      <CheckCard index={1} label="电池数据" x={80} y={1112} progress={p1} pulse={pulseOf(1)} />
      <CheckCard index={2} label="硬盘" x={562} y={1112} progress={p2} pulse={pulseOf(58)} />
      <CheckCard index={3} label="屏幕" x={80} y={1304} progress={p3} pulse={pulseOf(76)} />
      <CheckCard index={4} label="性能" x={562} y={1304} progress={p4} pulse={pulseOf(104)} />

      {/* Footer disclaimer */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 1514,
          color: '#8DA3BC',
          fontSize: 33,
          fontWeight: 500,
          letterSpacing: 1,
          opacity: headerIn,
        }}
      >
        检查目标示意 · 不代表检测结果
      </div>
    </AbsoluteFill>
  );
};
