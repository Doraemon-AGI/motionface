import type {FC} from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const palette = {
  background: '#0b0b0f',
  foreground: '#f5f5f7',
  accent: '#7c5cff',
};

export const Motion: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  const titleY = interpolate(enter, [0, 1], [60, 0]);
  const lineWidth = interpolate(enter, [0, 1], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.background,
        justifyContent: 'center',
        alignItems: 'center',
        color: palette.foreground,
        fontFamily: 'system-ui, -apple-system, "PingFang SC", sans-serif',
      }}
    >
      <div
        style={{
          transform: `translateY(${titleY}px)`,
          opacity: enter,
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        Motion Face
      </div>
      <div
        style={{
          marginTop: 24,
          width: lineWidth,
          height: 4,
          backgroundColor: palette.accent,
          borderRadius: 2,
        }}
      />
      <div style={{marginTop: 24, fontSize: 32, opacity: enter * 0.7}}>
        把模板改成你的内容
      </div>
    </AbsoluteFill>
  );
};
