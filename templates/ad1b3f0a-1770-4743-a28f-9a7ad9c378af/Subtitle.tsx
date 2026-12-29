import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {CAPTIONS, C} from './theme';

export const Subtitle: React.FC = () => {
  const f = useCurrentFrame();
  const item = CAPTIONS.find((c) => f >= c.from && f < c.to);
  if (!item) return null;
  const fadeIn = interpolate(f, [item.from, item.from + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rise = interpolate(f, [item.from, item.from + 8], [10, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 44,
        display: 'flex',
        justifyContent: 'center',
        opacity: fadeIn,
        transform: `translateY(${rise}px)`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: '#f7f1e3',
          color: C.ink,
          padding: '14px 46px',
          fontSize: 40,
          fontFamily: '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif',
          fontWeight: 800,
          letterSpacing: 1,
          clipPath: 'polygon(1% 6%, 99% 0%, 100% 94%, 0% 100%)',
          boxShadow: '0 8px 26px rgba(0,0,0,0.45)',
          whiteSpace: 'nowrap',
        }}
      >
        {item.text}
      </div>
    </div>
  );
};
