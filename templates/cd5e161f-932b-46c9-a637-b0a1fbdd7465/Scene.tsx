import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 薄荷撞色 · 动态标题模板
 * 1920×1080 / 30fps / 488 frames (16.3s)
 *
 * Playful pop-retro cream canvas (#F6F2E7) sliced diagonally by a bold mint-turquoise
 * stripe (#5AD4B5) trimmed in raspberry-magenta (#B9355D):
 * Top-left raspberry pill "Part.01", punchy magenta title "薄荷撞色首发",
 * mint badge "POP MINT", and a neo-brutalist mint sticker card on the right holding
 * a spinning 4-point star outlined in raspberry.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const CREAM = '#F6F2E7';
const MINT = '#5FD4B6';
const BERRY = '#B9335E';
const INK = '#1F2624';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Two bouncy 244-frame pop cycles inside 488 frames
  const cf = f % 244;

  const bandSlide = interpolate(cf, [4, 34], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const exitOp = interpolate(cf, [212, 234], [1, 0], CLAMP);
  const titlePop = spring({
    frame: Math.max(0, cf - 18),
    fps,
    config: {damping: 12, stiffness: 165},
  });
  const stickerPop = spring({
    frame: Math.max(0, cf - 34),
    fps,
    config: {damping: 10, stiffness: 155},
  });
  const starSpin = interpolate(cf, [44, 180], [0, 180], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CREAM,
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      <AbsoluteFill style={{opacity: exitOp}}>
        {/* Diagonal Mint Band & Raspberry Trim Lines */}
        <div
          style={{
            position: 'absolute',
            left: -180,
            top: 410,
            width: 2280,
            height: 315,
            transform: `rotate(-6deg) translateX(${((1 - bandSlide) * -900).toFixed(1)}px)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Main Mint Ribbon */}
          <div
            style={{
              height: 274,
              background: `linear-gradient(180deg, #74DFC4 0%, ${MINT} 55%, #46C2A3 100%)`,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Hollow center decorative 4-point outline star */}
            <svg width={180} height={180} viewBox="-90 -90 180 180" style={{opacity: 0.48}}>
              <polygon
                points="0,-78 20,-20 78,0 20,20 0,78 -20,20 -78,0 -20,-20"
                fill="none"
                stroke="#E8FFF8"
                strokeWidth={4}
              />
            </svg>
          </div>
          {/* Raspberry Accent Trim Bar underneath */}
          <div style={{height: 20, backgroundColor: BERRY}} />
        </div>

        {/* Scattered Retro Sparkle Stars */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          {[
            {x: 205, y: 865, s: 1.0, c: BERRY},
            {x: 1095, y: 210, s: 0.9, c: BERRY},
            {x: 1710, y: 120, s: 1.15, c: BERRY},
            {x: 1740, y: 745, s: 0.95, c: BERRY},
            {x: 785, y: 830, s: 0.7, c: MINT},
          ].map((st, i) => (
            <polygon
              key={i}
              points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6"
              fill={st.c}
              transform={`translate(${st.x}, ${st.y}) scale(${(st.s * (0.85 + Math.sin(f * 0.15 + i) * 0.2)).toFixed(2)})`}
            />
          ))}
        </svg>

        {/* Top-left Tilted Raspberry Badge "Part.01" */}
        <div
          style={{
            position: 'absolute',
            left: 145,
            top: 98,
            padding: '10px 30px',
            borderRadius: 999,
            backgroundColor: BERRY,
            color: '#FFF8F2',
            fontFamily: MONO,
            fontSize: 26,
            fontWeight: 800,
            transform: `rotate(-6deg) scale(${bandSlide.toFixed(3)})`,
          }}
        >
          Part.01
        </div>

        {/* Punchy Raspberry Headline */}
        <div
          style={{
            position: 'absolute',
            left: 145,
            top: 238,
            fontSize: 122,
            fontWeight: 900,
            letterSpacing: 6,
            color: BERRY,
            transform: `rotate(-6deg) scale(${(0.75 + titlePop * 0.25).toFixed(3)})`,
            transformOrigin: 'left center',
            opacity: titlePop,
          }}
        >
          薄荷撞色首发
        </div>

        {/* Bottom-left Mint Pill "POP MINT" */}
        <div
          style={{
            position: 'absolute',
            left: 158,
            top: 635,
            padding: '14px 36px',
            borderRadius: 12,
            backgroundColor: '#76E2C7',
            border: `3px solid ${INK}`,
            color: INK,
            fontFamily: MONO,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 4,
            transform: `rotate(-6deg) scale(${titlePop.toFixed(3)})`,
          }}
        >
          POP MINT
        </div>

        {/* Right Neo-Brutalist Mint Sticker Card with Spinning 4-Point Star */}
        <div
          style={{
            position: 'absolute',
            right: 175,
            top: 162,
            width: 452,
            height: 452,
            borderRadius: 56,
            backgroundColor: '#81E6CC',
            border: `6px solid ${INK}`,
            boxShadow: `18px 18px 0px ${INK}`,
            transform: `rotate(6deg) scale(${stickerPop.toFixed(3)})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width={300}
            height={300}
            viewBox="-150 -150 300 300"
            style={{transform: `rotate(${starSpin.toFixed(1)}deg)`}}
          >
            <polygon
              points="0,-128 32,-32 128,0 32,32 0,128 -32,32 -128,0 -32,-32"
              fill={CREAM}
              stroke={BERRY}
              strokeWidth={14}
              strokeLinejoin="round"
            />
            <polygon
              points="0,-64 16,-16 64,0 16,16 0,64 -16,16 -64,0 -16,-16"
              fill={MINT}
            />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
