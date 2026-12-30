import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 星光进度条 · Starlight Progress — Hana Player 动效拆解
 * 1920×1080 / 30fps / 450 frames (15.0s)
 *
 * Deep cosmic-indigo backdrop hosting a frosted glass Hana Player card ("夜航星 ·
 * Starlight Session") featuring an iridescent nebula progress bar filled with
 * 88 shimmering starlight particles. The camera smoothly pushes into a macro close-up
 * of the luminous bar ("88 颗星 · 力场排斥", "吸住那颗小字") before pulling back
 * to reveal the signature title "星光进度条 / STARLIGHT PROGRESS BAR".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const STARS = Array.from({length: 88}, (_, i) => ({
  u: ((i * 0.6180339887) % 1),
  v: ((i * 0.381966 + 0.17) % 0.76) + 0.12,
  r: 1.1 + (i % 4) * 0.7,
  phase: i * 0.9,
  color: i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#A5F3FC' : '#F5D0FE',
}));

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Camera rig:
  // 0..100: Establishing full player card
  // 100..265: Macro zoom onto the starlight progress bar
  // 265..345: Mid-close player card overview (2:50 / 4:44)
  // 345..450: Pull back slightly + bottom hero title "星光进度条"
  const camScale = interpolate(
    f,
    [0, 96, 136, 250, 290, 355, 395],
    [0.98, 1.0, 2.38, 2.38, 1.38, 1.0, 0.92],
    {...CLAMP, easing: Easing.inOut(Easing.cubic)},
  );
  const camX = interpolate(
    f,
    [0, 96, 136, 210, 250, 290, 355],
    [0, 0, 240, -90, -240, 0, 0],
    {...CLAMP, easing: Easing.inOut(Easing.cubic)},
  );
  const camY = interpolate(
    f,
    [0, 96, 136, 250, 290, 355, 395],
    [0, 0, -220, -220, -40, 0, -68],
    {...CLAMP, easing: Easing.inOut(Easing.cubic)},
  );

  // Playback progress sweeps from 26% to 72%
  const progress = interpolate(f, [0, 450], [0.26, 0.72], CLAMP);
  const totalSec = 284; // 4:44
  const curSec = Math.floor(totalSec * progress);
  const curTime = `${Math.floor(curSec / 60)}:${String(curSec % 60).padStart(2, '0')}`;

  const macroNote1 = interpolate(f, [152, 168, 206, 220], [0, 1, 1, 0], CLAMP);
  const macroNote2 = interpolate(f, [212, 228, 258, 270], [0, 1, 1, 0], CLAMP);
  const titleIn = interpolate(f, [368, 405], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  const barW = 796;
  const fillW = barW * progress;

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 25% 22%, #11242B 0%, #090B14 48%, #150E24 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#F1F5F9',
      }}
    >
      {/* Subtle corner HUD metadata */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 44,
          right: 44,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: MONO,
          fontSize: 12,
          letterSpacing: 2,
          color: 'rgba(148, 163, 184, 0.4)',
        }}
      >
        <span>HANA PLAYER · MOTION STUDY</span>
        <span>STARLIGHT PROGRESS</span>
      </div>

      {/* Camera-controlled Player Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate(${camX.toFixed(1)}px, ${camY.toFixed(1)}px) scale(${camScale.toFixed(3)})`,
        }}
      >
        {/* Frosted Glass Player Card */}
        <div
          style={{
            width: 1120,
            height: 360,
            borderRadius: 34,
            background:
              'linear-gradient(145deg, rgba(22, 28, 42, 0.88) 0%, rgba(12, 15, 24, 0.94) 100%)',
            border: '1.5px solid rgba(148, 163, 184, 0.18)',
            boxShadow:
              '0 42px 110px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
            padding: 36,
            boxSizing: 'border-box',
            display: 'flex',
            gap: 36,
            position: 'relative',
          }}
        >
          {/* Album Cover Artwork */}
          <div
            style={{
              width: 224,
              height: 224,
              borderRadius: 22,
              background:
                'radial-gradient(circle at 30% 30%, #7DD3FC 0%, #4F46E5 38%, #1E1B4B 72%, #090D16 100%)',
              boxShadow: '0 18px 42px rgba(79, 70, 229, 0.35)',
              position: 'relative',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 38,
                top: 46,
                width: 130,
                height: 130,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #E0F2FE 0%, rgba(192,132,252,0.5) 42%, transparent 72%)',
                filter: 'blur(6px)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: -24,
                bottom: -24,
                width: 150,
                height: 150,
                borderRadius: '50%',
                backgroundColor: '#0A0E1B',
                boxShadow: 'inset 8px 8px 24px rgba(165, 243, 252, 0.32)',
              }}
            />
          </div>

          {/* Track Info & Starlight Progress Bar */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              paddingTop: 6,
            }}
          >
            <div>
              <div style={{fontSize: 13, fontFamily: MONO, color: '#67E8F9', letterSpacing: 2, marginBottom: 8}}>
                ● NOW PLAYING
              </div>
              <div style={{fontSize: 48, fontWeight: 700, letterSpacing: 4, color: '#F8FAFC'}}>
                夜航星
              </div>
              <div style={{fontSize: 18, color: '#94A3B8', marginTop: 8}}>
                星云电台 · Starlight Session
              </div>
              <div style={{fontSize: 20, color: '#CBD5E1', marginTop: 18, letterSpacing: 1.5}}>
                把夜色折成一张唱片
              </div>
            </div>

            {/* STARLIGHT PROGRESS BAR */}
            <div style={{position: 'relative', marginTop: 22}}>
              {/* Macro annotation 1 */}
              {macroNote1 > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    left: fillW * 0.56,
                    top: -42,
                    fontSize: 13,
                    color: '#A5F3FC',
                    opacity: macroNote1,
                    whiteSpace: 'nowrap',
                    transform: 'translateX(-50%)',
                  }}
                >
                  88 颗星 · 力场排斥
                </div>
              )}

              {/* Macro annotation 2 */}
              {macroNote2 > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    left: fillW * 0.85,
                    top: 38,
                    fontSize: 13,
                    color: '#F5D0FE',
                    opacity: macroNote2,
                    whiteSpace: 'nowrap',
                    transform: 'translateX(-50%)',
                  }}
                >
                  吸住那颗小字 ✦
                </div>
              )}

              {/* Track container */}
              <div
                style={{
                  width: barW,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Luminous Nebula Fill */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: fillW,
                    borderRadius: 14,
                    background:
                      'linear-gradient(90deg, #38BDF8 0%, #818CF8 38%, #C084FC 74%, #F472B6 100%)',
                    boxShadow: '0 0 26px rgba(168, 85, 247, 0.65)',
                    overflow: 'hidden',
                  }}
                >
                  {/* 88 Shimmering Starlight Particles */}
                  <svg width={barW} height={28} style={{position: 'absolute', inset: 0}}>
                    {STARS.map((st, idx) => {
                      const sx = ((st.u * barW + f * 0.55) % Math.max(10, fillW));
                      const sy = st.v * 28 + Math.sin(f * 0.14 + st.phase) * 2.2;
                      const tw = 0.45 + Math.sin(f * 0.22 + st.phase) * 0.55;
                      return (
                        <circle
                          key={idx}
                          cx={sx}
                          cy={sy}
                          r={st.r}
                          fill={st.color}
                          opacity={tw}
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Leading timecode pill inside track */}
                <div
                  style={{
                    position: 'absolute',
                    left: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontFamily: MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    textShadow: '0 1px 6px rgba(0,0,0,0.75)',
                  }}
                >
                  {curTime}
                </div>

                {/* End duration inside track */}
                <div
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontFamily: MONO,
                    fontSize: 13,
                    color: '#94A3B8',
                  }}
                >
                  4:44
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Finale Bottom Title Reveal */}
      {titleIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            bottom: 92,
            width: '100%',
            textAlign: 'center',
            opacity: titleIn,
            transform: `translateY(${((1 - titleIn) * 26).toFixed(1)}px)`,
          }}
        >
          <div style={{fontSize: 58, fontWeight: 800, letterSpacing: 10, color: '#F8FAFC'}}>
            星光进度条
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 15,
              letterSpacing: 6,
              color: '#94A3B8',
              marginTop: 10,
            }}
          >
            STARLIGHT PROGRESS BAR
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
