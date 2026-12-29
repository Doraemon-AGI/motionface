import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from './theme';

export const Desk: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 72% 62% at 50% 42%, ${C.deskLight} 0%, ${C.deskMid} 46%, ${C.deskDark} 100%)`,
      overflow: 'hidden',
    }}
  >
    {/* 木纹 */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.16,
        backgroundImage: `repeating-linear-gradient(0deg, transparent 0px, transparent 22px, rgba(0,0,0,0.5) 23px, transparent 25px)`,
      }}
    />
    {/* 暖光晕 */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 50% 42% at 52% 38%, rgba(255,208,140,0.14), transparent 70%)',
      }}
    />
    {/* 四周暗角 */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        boxShadow: 'inset 0 0 260px 90px rgba(0,0,0,0.65)',
      }}
    />
  </AbsoluteFill>
);
