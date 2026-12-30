import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * MOTION 文字弹球
 * 1280×720 / 30fps / 486 frames (16.2s)
 *
 * High-contrast kinetic typography bounce experiment:
 * On pure pitch black, outlined letters "O T I O N" appear with subtle mirror reflections
 * beneath them while the tumbling letter "M" hops energetically across the top of each
 * letter, lighting each letter solid white on impact until the entire word snaps into a
 * stark inverted white-on-black / black-on-white "MOTION" flash climax.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Arial Black", "Helvetica Neue", "Inter", sans-serif';

const REST = ['O', 'T', 'I', 'O', 'N'];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two crisp 243-frame kinetic cycles inside 486 frames
  const cf = f % 243;

  // Timeline inside each 243f cycle:
  // 0..38: Outlined O T I O N expand from center dot
  // 38..164: Tumbling "M" hops across O -> T -> I -> O -> N and finally lands on left slot
  // 164..228: Stark high-contrast inversion (pure white canvas + bold black "MOTION")
  // 228..243: Quick black reset
  const isInverted = cf >= 166 && cf < 228;

  // 5 hops of 24 frames each across letters (frames 36..156), then settles at left (156..166)
  const hopF = Math.max(0, cf - 36);
  const hopIdx = Math.min(4, Math.floor(hopF / 24));
  const localT = Math.min(1, (hopF % 24) / 24);

  // X positions for M, O, T, I, O, N centered on 1280
  const slotsX = [332, 466, 588, 682, 780, 914];

  // Bouncing M trajectory: hops from left -> O -> T -> I -> O -> N -> snaps back to slot 0
  let mX = slotsX[0];
  let mY = 360;
  let mRot = 0;
  let mScale = 1;

  if (cf < 36) {
    mX = slotsX[0] - 180;
    mY = 200;
    mScale = 0;
  } else if (cf < 156) {
    const startX = hopIdx === 0 ? 390 : slotsX[hopIdx];
    const endX = slotsX[hopIdx + 1];
    mX = interpolate(localT, [0, 1], [startX, endX]);
    // Parabolic bounce arc above the letters
    const arc = Math.sin(localT * Math.PI);
    mY = 258 - arc * 150;
    mRot = hopIdx * 95 + localT * 145;
    mScale = 0.42;
  } else if (cf < 168) {
    const settleT = interpolate(cf, [156, 166], [0, 1], {
      ...CLAMP,
      easing: Easing.out(Easing.cubic),
    });
    mX = interpolate(settleT, [0, 1], [slotsX[5], slotsX[0]]);
    mY = interpolate(settleT, [0, 1], [230, 360]) - Math.sin(settleT * Math.PI) * 140;
    mRot = interpolate(settleT, [0, 1], [480, 0]);
    mScale = interpolate(settleT, [0, 1], [0.42, 1]);
  } else {
    mX = slotsX[0];
    mY = 360;
    mRot = 0;
    mScale = 1;
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isInverted ? '#FFFFFF' : '#000000',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {isInverted ? (
        /* Stark White Climax Frame */
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              fontSize: 158,
              fontWeight: 900,
              letterSpacing: 14,
              color: '#000000',
            }}
          >
            MOTION
          </div>
        </AbsoluteFill>
      ) : (
        /* Pitch Black Kinetic Bounce Stage */
        <AbsoluteFill>
          {/* Baseline hairline during intro */}
          {cf < 34 && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 392,
                width: interpolate(cf, [0, 26], [0, 560], CLAMP),
                height: 2,
                backgroundColor: 'rgba(255,255,255,0.45)',
                transform: 'translateX(-50%)',
              }}
            />
          )}

          {/* Letters O T I O N with bottom glass reflection */}
          {REST.map((ch, i) => {
            const appearF = 8 + i * 5;
            const op = interpolate(cf, [appearF, appearF + 10], [0, 1], CLAMP);
            const hitFrame = 36 + i * 24 + 12;
            const isLit = cf >= hitFrame;
            const squash =
              cf >= hitFrame && cf < hitFrame + 10
                ? 1 - Math.sin(((cf - hitFrame) / 10) * Math.PI) * 0.18
                : 1;

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: slotsX[i + 1],
                  top: 360,
                  transform: `translate(-50%, -50%) scaleY(${squash.toFixed(3)})`,
                  opacity: op,
                }}
              >
                {/* Main glyph */}
                <div
                  style={{
                    fontSize: 146,
                    fontWeight: 900,
                    lineHeight: 0.92,
                    color: isLit ? '#FFFFFF' : 'transparent',
                    WebkitTextStroke: isLit ? '0px transparent' : '2.5px rgba(255,255,255,0.72)',
                  }}
                >
                  {ch}
                </div>
                {/* Mirror reflection underneath */}
                <div
                  style={{
                    fontSize: 146,
                    fontWeight: 900,
                    lineHeight: 0.92,
                    color: 'transparent',
                    WebkitTextStroke: '1.8px rgba(255,255,255,0.24)',
                    transform: 'scaleY(-1) translateY(8px)',
                    maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 72%)',
                    WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 72%)',
                  }}
                >
                  {ch}
                </div>
              </div>
            );
          })}

          {/* Bouncing M Ball-Letter */}
          {mScale > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: mX,
                top: mY,
                transform: `translate(-50%, -50%) rotate(${mRot.toFixed(1)}deg) scale(${mScale.toFixed(3)})`,
                fontSize: 146,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 0.9,
              }}
            >
              M
            </div>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
