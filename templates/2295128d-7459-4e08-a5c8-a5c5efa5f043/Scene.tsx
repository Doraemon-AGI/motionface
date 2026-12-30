import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 星光进度条 · 横条歌词消散 — Hana Player 动效拆解
 * 1920×1080 / 30fps / 540 frames (18.0s)
 *
 * Slim translucent Hana Player lyric bar floating on deep twilight indigo:
 * Iridescent cyan-lavender nebula progress glides left to right while poetic lyrics
 * ("把夜色折成一张唱片" -> "让风替我们翻页" -> "星光落在唱针上") dissolve into
 * drifting starlight particles. Mid-section zooms into a macro lyric-dissolve closeup
 * before pulling back for the signature "星光进度条" title.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const LYRICS: Array<{text: string; start: number; dissolve: number; end: number}> = [
  {text: '把夜色折成一张唱片', start: 22, dissolve: 138, end: 175},
  {text: '让风替我们翻页', start: 168, dissolve: 298, end: 335},
  {text: '星光落在唱针上', start: 325, dissolve: 465, end: 540},
];

const DUST = Array.from({length: 64}, (_, i) => ({
  seedX: ((i * 0.6180339) % 1) * 440 - 220,
  seedY: ((i * 0.381966) % 1) * 34 - 17,
  vx: 35 + (i % 7) * 26,
  vy: ((i % 9) - 4) * 14,
  r: 1.2 + (i % 3) * 0.9,
  color: i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#67E8F9' : '#F0ABFC',
}));

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Camera zoom macro sequence
  const camScale = interpolate(
    f,
    [0, 120, 160, 225, 260, 290, 325, 400, 440],
    [1.0, 1.0, 2.15, 2.15, 1.0, 1.0, 2.05, 2.05, 1.0],
    {...CLAMP, easing: Easing.inOut(Easing.cubic)},
  );
  const camY = interpolate(f, [420, 468], [0, -75], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const progress = interpolate(f, [0, 540], [0.12, 0.88], CLAMP);
  const barW = 1440;
  const fillW = barW * progress;
  const titleIn = interpolate(f, [445, 488], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 45% 40%, #16162A 0%, #090913 54%, #05050A 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#F8FAFC',
      }}
    >
      {/* Subtle HUD Corners */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 44,
          right: 44,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: MONO,
          fontSize: 12,
          letterSpacing: 3,
          color: 'rgba(148, 163, 184, 0.35)',
        }}
      >
        <span>HANA PLAYER · LYRIC DISSOLVE</span>
        <span>STARLIGHT PROGRESS</span>
      </div>

      {/* Camera Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${camY.toFixed(1)}px) scale(${camScale.toFixed(3)})`,
        }}
      >
        {/* Slim Horizontal Glass Player Bar */}
        <div
          style={{
            width: barW,
            height: 112,
            borderRadius: 20,
            backgroundColor: 'rgba(18, 22, 34, 0.88)',
            border: '1.5px solid rgba(148, 163, 184, 0.24)',
            boxShadow: '0 30px 90px rgba(0, 0, 0, 0.72)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* Iridescent Nebula Progress Sweep */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: fillW,
              background:
                'linear-gradient(90deg, rgba(56,189,248,0.42) 0%, rgba(129,140,248,0.48) 45%, rgba(217,70,239,0.42) 82%, rgba(251,191,36,0.34) 100%)',
              borderRight: '2px solid rgba(255, 255, 255, 0.65)',
              boxShadow: '0 0 38px rgba(192, 132, 252, 0.45)',
            }}
          />

          {/* Left Mini Album Art & Track Label */}
          <div
            style={{
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              paddingLeft: 18,
            }}
          >
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 12,
                background: 'radial-gradient(circle at 30% 30%, #7DD3FC 0%, #4F46E5 50%, #1E1B4B 100%)',
                border: '1px solid rgba(255,255,255,0.28)',
              }}
            />
            <div>
              <div style={{fontSize: 22, fontWeight: 700, letterSpacing: 2}}>夜航星</div>
              <div style={{fontSize: 13, color: '#94A3B8', marginTop: 4}}>星云电台</div>
            </div>
          </div>

          {/* Centered Lyrics with Starlight Particle Dissolve */}
          {LYRICS.map((line) => {
            if (f < line.start || f > line.end) return null;
            const enterP = interpolate(f, [line.start, line.start + 18], [0, 1], {
              ...CLAMP,
              easing: Easing.out(Easing.cubic),
            });
            const dissP = interpolate(f, [line.dissolve, line.end], [0, 1], {
              ...CLAMP,
              easing: Easing.in(Easing.quad),
            });
            return (
              <div
                key={line.text}
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                  zIndex: 6,
                }}
              >
                {/* Crisp Lyric Text */}
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 500,
                    letterSpacing: 6,
                    color: '#F8FAFC',
                    textShadow: '0 0 20px rgba(165, 243, 252, 0.55)',
                    opacity: enterP * (1 - dissP),
                    filter: dissP > 0.05 ? `blur(${(dissP * 6).toFixed(1)}px)` : undefined,
                    transform: `translateY(${((1 - enterP) * 12 - dissP * 10).toFixed(1)}px)`,
                  }}
                >
                  {line.text}
                </div>

                {/* Dissolving Starlight Dust Particles */}
                {dissP > 0.02 && (
                  <svg
                    width={barW}
                    height={112}
                    style={{position: 'absolute', inset: 0, overflow: 'visible'}}
                  >
                    {DUST.map((p, idx) => {
                      const px = barW / 2 + p.seedX + p.vx * dissP;
                      const py = 56 + p.seedY + p.vy * dissP;
                      const op = interpolate(dissP, [0, 0.25, 0.85, 1], [0, 0.95, 0.65, 0], CLAMP);
                      return (
                        <circle
                          key={idx}
                          cx={px}
                          cy={py}
                          r={p.r * (1 - dissP * 0.4)}
                          fill={p.color}
                          opacity={op}
                        />
                      );
                    })}
                  </svg>
                )}
              </div>
            );
          })}

          {/* Ambient floating starlight sparkles along filled bar */}
          <svg width={barW} height={112} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
            {DUST.slice(0, 32).map((p, i) => {
              const sx = ((i * 53 + f * 1.4) % Math.max(20, fillW));
              const sy = 16 + ((i * 37) % 80);
              return (
                <circle
                  key={i}
                  cx={sx}
                  cy={sy}
                  r={1.4 + (i % 2) * 0.8}
                  fill={p.color}
                  opacity={0.35 + Math.sin(f * 0.2 + i) * 0.35}
                />
              );
            })}
          </svg>
        </div>
      </div>

      {/* Finale Signature Title */}
      {titleIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            bottom: 132,
            width: '100%',
            textAlign: 'center',
            opacity: titleIn,
            transform: `translateY(${((1 - titleIn) * 24).toFixed(1)}px)`,
          }}
        >
          <div style={{fontSize: 60, fontWeight: 800, letterSpacing: 10}}>星光进度条</div>
          <div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 6, color: '#94A3B8', marginTop: 10}}>
            横条歌词消散 · LYRIC DISSOLVE
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
