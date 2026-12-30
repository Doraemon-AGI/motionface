import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 三步操作引导｜独立竖屏动效
 * 1080×1920 / 30fps / 180 frames (6.0s)
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", -apple-system, sans-serif';

const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

interface StepRowProps {
  num: number;
  title: string;
  cy: number;
  enter: number;
  activeStrength: number; // 1 = highlighted current step, 0 = retained previous step
}

const StepRow: React.FC<StepRowProps> = ({num, title, cy, enter, activeStrength}) => {
  if (enter <= 0.001) return null;

  const circleFill = `rgba(76, 142, 252, ${activeStrength.toFixed(3)})`;
  const circleBg = `rgba(22, 41, 66, ${(1 - activeStrength).toFixed(3)})`;
  const borderAlpha = 0.34 + 0.54 * activeStrength;
  const textAlpha = 0.62 + 0.38 * activeStrength;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: cy - 77,
        width: 1080,
        height: 154,
        opacity: enter,
        transform: `translateY(${((1 - enter) * 16).toFixed(2)}px)`,
      }}
    >
      {/* Left numbered badge centered at x=124 */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 33,
          width: 88,
          height: 88,
          borderRadius: 44,
          backgroundColor: activeStrength > 0.5 ? circleFill : circleBg,
          border: `3px solid rgba(92, 152, 248, ${(0.48 + 0.52 * activeStrength).toFixed(3)})`,
          boxShadow:
            activeStrength > 0.1
              ? `0 0 26px rgba(76, 142, 252, ${(0.35 * activeStrength).toFixed(3)})`
              : undefined,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#F4F8FF',
          fontSize: 40,
          fontWeight: 700,
        }}
      >
        {num}
      </div>

      {/* Right step content card */}
      <div
        style={{
          position: 'absolute',
          left: 206,
          top: 0,
          width: 794,
          height: 154,
          borderRadius: 20,
          backgroundColor: `rgba(21, 39, 62, ${(0.46 + 0.22 * activeStrength).toFixed(3)})`,
          border: `2.4px solid rgba(88, 148, 246, ${borderAlpha.toFixed(3)})`,
          boxShadow:
            activeStrength > 0.1
              ? `0 8px 28px rgba(58, 122, 238, ${(0.18 * activeStrength).toFixed(3)})`
              : undefined,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 42,
          color: `rgba(242, 247, 255, ${textAlpha.toFixed(3)})`,
          fontSize: 54,
          fontWeight: 700,
          letterSpacing: 1.5,
        }}
      >
        {title}
      </div>
    </div>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const headerIn = easeOut(f, 0, 10);
  const s1In = easeOut(f, 8, 17);
  const s2In = easeOut(f, 44, 53);
  const s3In = easeOut(f, 80, 89);

  // Active focus shifts from Step 1 -> Step 2 -> Step 3 while keeping prior steps visible
  const s1Active = s1In * (1 - easeOut(f, 44, 52));
  const s2Active = s2In * (1 - easeOut(f, 80, 88));
  const s3Active = s3In;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0D1723',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Center ambient blue glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle 720px at 54% 48%, rgba(40, 82, 134, 0.38) 0%, rgba(20, 42, 68, 0.18) 54%, rgba(11, 20, 31, 0) 100%)',
        }}
      />

      {/* Header */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 500,
          opacity: headerIn,
          transform: `translateY(${((1 - headerIn) * 10).toFixed(2)}px)`,
        }}
      >
        <div
          style={{
            color: '#A2B7CE',
            fontSize: 38,
            fontWeight: 600,
            letterSpacing: 1.5,
            marginBottom: 26,
          }}
        >
          流程说明 · 三步引导
        </div>
        <div
          style={{
            color: '#F4F8FD',
            fontSize: 74,
            fontWeight: 800,
            letterSpacing: 1.5,
          }}
        >
          一步一步，做清楚
        </div>
      </div>

      {/* Vertical connector lines between numbered circles (x=124) */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
      >
        {s2In > 0.01 && (
          <line
            x1={124}
            y1={898}
            x2={124}
            y2={898 + 98 * s2In}
            stroke="#4C82C6"
            strokeWidth={3.5}
          />
        )}
        {s3In > 0.01 && (
          <line
            x1={124}
            y1={1088}
            x2={124}
            y2={1088 + 98 * s3In}
            stroke="#4C82C6"
            strokeWidth={3.5}
          />
        )}
      </svg>

      {/* Three progressive step rows */}
      <StepRow num={1} title="准备素材" cy={852} enter={s1In} activeStrength={s1Active} />
      <StepRow num={2} title="执行操作" cy={1042} enter={s2In} activeStrength={s2Active} />
      <StepRow num={3} title="检查结果" cy={1232} enter={s3In} activeStrength={s3Active} />

      {/* Footer note */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 1384,
          color: '#93A9C2',
          fontSize: 33,
          fontWeight: 500,
          letterSpacing: 1,
          opacity: headerIn,
        }}
      >
        当前步骤突出 · 前一步保留
      </div>
    </AbsoluteFill>
  );
};
