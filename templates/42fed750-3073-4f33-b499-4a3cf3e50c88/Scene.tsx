import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 文字滑动（welcome to AGI）
 * 1920×1080 / 60fps / 390 frames (6.5s)
 *
 * Crisp geometric sans-serif characters of "welcome to AGI" glide and spring
 * from staggered vertical/diagonal offsets onto a shared center baseline over
 * a deep obsidian canvas (#0D100F).
 */

const TEXT = 'welcome to AGI';
const CHAR_OFFSETS: Array<{dx: number; dy: number; rot: number; delay: number}> = [
  {dx: -40, dy: 85, rot: -12, delay: 4},    // w
  {dx: 24, dy: -135, rot: 14, delay: 14},   // e
  {dx: -18, dy: 150, rot: -10, delay: 22},  // l
  {dx: 36, dy: -75, rot: 12, delay: 28},    // c
  {dx: 28, dy: -115, rot: -8, delay: 36},   // o
  {dx: 42, dy: -95, rot: 9, delay: 42},     // m
  {dx: 30, dy: 90, rot: -11, delay: 50},    // e
  {dx: 0, dy: 0, rot: 0, delay: 54},        // space
  {dx: 45, dy: 105, rot: 15, delay: 62},    // t
  {dx: 35, dy: -88, rot: -12, delay: 72},   // o
  {dx: 0, dy: 0, rot: 0, delay: 76},        // space
  {dx: 60, dy: -120, rot: 16, delay: 84},   // A
  {dx: 48, dy: 115, rot: -10, delay: 98},   // G
  {dx: 32, dy: 95, rot: 8, delay: 114},     // I
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0D100F',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Inter", "SF Pro Display", "Helvetica Neue", Arial, sans-serif',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          fontSize: 136,
          fontWeight: 600,
          color: '#F4F6F5',
          letterSpacing: -1.5,
        }}
      >
        {TEXT.split('').map((ch, idx) => {
          if (ch === ' ') {
            return <span key={idx} style={{display: 'inline-block', width: 44}} />;
          }
          const cfg = CHAR_OFFSETS[idx];
          if (f < cfg.delay) {
            return (
              <span key={idx} style={{opacity: 0}}>
                {ch}
              </span>
            );
          }
          const sp = spring({
            frame: f - cfg.delay,
            fps,
            config: {damping: 14, stiffness: 120, mass: 0.85},
          });
          const inv = 1 - sp;
          const opacity = Math.min(1, (f - cfg.delay) / 10);

          return (
            <span
              key={idx}
              style={{
                display: 'inline-block',
                opacity,
                transform: `translate(${(cfg.dx * inv).toFixed(2)}px, ${(cfg.dy * inv).toFixed(2)}px) rotate(${(cfg.rot * inv).toFixed(2)}deg)`,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
