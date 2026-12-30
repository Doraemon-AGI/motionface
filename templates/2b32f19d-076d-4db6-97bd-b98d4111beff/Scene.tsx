import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 星月来信：文字化作星月，汇入银河
 * 1536×2048 / 30fps / 750 frames (25.0s)
 *
 * Poetic midnight-black letter to the cosmos (#05070B):
 * Act 1 (0..250): A sleek dark-glass prompt input types out
 *   "那些凌晨时分敲下的代码，是不会流浪的星星。" under a soft vertical moonbeam.
 * Act 2 (250..490): Upon sending, the typed sentence dissolves into a rising constellation
 *   of golden crescents, tiny 4-point stars, and fine ascending light trails.
 * Act 3 (490..750): The stardust ascends and blooms into a sweeping diagonal Milky Way
 *   galaxy band with warm amber core dust lanes and twinkling deep-space stars.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const MESSAGE = '那些凌晨时分敲下的代码，是不会流浪的星星。';

const makeRand = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// 92 Ascending Crescent Moons & Stars released from the input bar
const CELESTIALS = (() => {
  const rand = makeRand(0x2b32f1);
  return Array.from({length: 92}, (_, i) => ({
    sx: 230 + rand() * 1076,
    sy: 1410 + (rand() - 0.5) * 44,
    driftX: (rand() - 0.5) * 280,
    speedY: 780 + rand() * 980,
    delay: 252 + rand() * 75,
    kind: i % 3 === 0 ? 'moon' : i % 3 === 1 ? 'star' : 'dot',
    size: 8 + rand() * 16,
    col: i % 4 === 0 ? '#FFE8A3' : i % 4 === 1 ? '#FFFFFF' : '#F3C669',
    rot: rand() * 360,
  }));
})();

// 320 Milky Way Galaxy Stars along diagonal band from (0, 680) to (1536, 1340)
const GALAXY_STARS = (() => {
  const rand = makeRand(0x97bdb9);
  return Array.from({length: 320}, (_, i) => {
    const t = rand();
    const spread = (rand() - 0.5) * 2;
    const gaussian = spread * Math.abs(spread);
    const bandX = t * 1580 - 20;
    const bandY = 580 + t * 860 + gaussian * 420;
    const isCore = Math.abs(gaussian) < 0.28;
    const col = isCore
      ? i % 2 === 0
        ? '#FFE7B5'
        : '#F7C97E'
      : i % 3 === 0
        ? '#BFDBFE'
        : '#FFFFFF';
    return {
      x: bandX,
      y: bandY,
      r: isCore ? 1.8 + rand() * 3.8 : 1.0 + rand() * 2.4,
      col,
      phase: rand() * Math.PI * 2,
    };
  });
})();

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Act 1 typing (frames 12..195)
  const charN = Math.floor(interpolate(f, [14, 195], [0, MESSAGE.length], CLAMP));
  const beamOp = interpolate(f, [150, 245, 420, 480], [0, 0.72, 0.45, 0], CLAMP);
  const inputOp = interpolate(f, [0, 20, 435, 475], [0, 1, 1, 0], CLAMP);
  const sent = f >= 252;

  // Act 3 Milky Way emergence (frames 475..750)
  const galaxyIn = interpolate(f, [475, 590], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const galaxyDrift = interpolate(f, [475, 750], [0, -34], CLAMP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05070B',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#F1F5F9',
      }}
    >
      {/* ================= VERTICAL MOONBEAM SPOTLIGHT ================= */}
      {beamOp > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            width: 1180,
            height: 1500,
            transform: 'translateX(-50%)',
            background:
              'linear-gradient(180deg, rgba(215, 226, 245, 0.16) 0%, rgba(190, 208, 238, 0.07) 68%, rgba(5, 7, 11, 0) 100%)',
            clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
            opacity: beamOp,
          }}
        />
      )}

      {/* ================= ACT 2: ASCENDING CRESCENTS & STARS ================= */}
      {sent && f < 520 && (
        <svg width={1536} height={2048} viewBox="0 0 1536 2048" style={{position: 'absolute', inset: 0}}>
          {CELESTIALS.map((c, idx) => {
            const p = interpolate(f, [c.delay, c.delay + 175], [0, 1], {
              ...CLAMP,
              easing: Easing.out(Easing.quad),
            });
            if (p <= 0.01) return null;
            const x = c.sx + c.driftX * p + Math.sin(f * 0.08 + idx) * 14;
            const y = c.sy - c.speedY * p;
            const op = interpolate(p, [0, 0.15, 0.78, 1], [0, 1, 0.85, 0], CLAMP);

            return (
              <g key={idx} opacity={op}>
                {/* Subtle vertical rising light streak */}
                <line
                  x1={x}
                  y1={y + 12}
                  x2={x}
                  y2={Math.min(c.sy, y + 180 * p)}
                  stroke={c.col}
                  strokeWidth={1.2}
                  opacity={0.28}
                />
                {c.kind === 'moon' && (
                  <path
                    d="M -4 -9 A 10 10 0 1 0 9 4 A 7.5 7.5 0 1 1 -4 -9 Z"
                    fill={c.col}
                    transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(c.rot + f * 1.2).toFixed(0)}) scale(${(c.size / 10).toFixed(2)})`}
                  />
                )}
                {c.kind === 'star' && (
                  <polygon
                    points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
                    fill={c.col}
                    transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(c.size / 10).toFixed(2)})`}
                  />
                )}
                {c.kind === 'dot' && <circle cx={x} cy={y} r={c.size * 0.25} fill={c.col} />}
              </g>
            );
          })}
        </svg>
      )}

      {/* ================= ACT 1-2: DARK GLASS INPUT CAPSULE ================= */}
      {inputOp > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 1410,
            width: 1120,
            height: 110,
            transform: 'translate(-50%, -50%)',
            borderRadius: 55,
            background: 'linear-gradient(180deg, rgba(30, 34, 42, 0.88) 0%, rgba(18, 20, 26, 0.94) 100%)',
            border: '2px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255,255,255,0.1)',
            padding: '0 26px 0 46px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: inputOp,
          }}
        >
          <div style={{fontSize: 34, color: '#E2E8F0', letterSpacing: 1.5}}>
            {!sent ? (
              <>
                {MESSAGE.slice(0, charN)}
                <span
                  style={{
                    display: 'inline-block',
                    width: 3,
                    height: 36,
                    backgroundColor: '#FFE8A3',
                    verticalAlign: 'middle',
                    marginLeft: 6,
                    opacity: Math.floor(f / 8) % 2 === 0 ? 1 : 0,
                  }}
                />
              </>
            ) : (
              <span style={{opacity: 0.25}}>已寄往银河...</span>
            )}
          </div>
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: '50%',
              backgroundColor: sent ? '#F3C669' : '#2D3340',
              color: sent ? '#090D16' : '#CBD5E1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            ↑
          </div>
        </div>
      )}

      {/* ================= ACT 3: SWEEPING MILKY WAY GALAXY ================= */}
      {galaxyIn > 0.01 && (
        <AbsoluteFill style={{opacity: galaxyIn, transform: `translateY(${galaxyDrift.toFixed(1)}px)`}}>
          {/* Luminous Diagonal Nebula Clouds */}
          <div
            style={{
              position: 'absolute',
              left: -340,
              top: 660,
              width: 2200,
              height: 540,
              transform: 'rotate(29deg)',
              background:
                'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(255, 224, 165, 0.52) 0%, rgba(168, 132, 96, 0.34) 34%, rgba(62, 98, 168, 0.26) 66%, transparent 90%)',
              filter: 'blur(42px)',
            }}
          />
          {/* Dark Galactic Dust Rift */}
          <div
            style={{
              position: 'absolute',
              left: -260,
              top: 845,
              width: 2050,
              height: 150,
              transform: 'rotate(29deg)',
              background:
                'radial-gradient(ellipse 46% 50% at 50% 50%, rgba(8, 10, 16, 0.72) 0%, rgba(12, 16, 26, 0.38) 55%, transparent 88%)',
              filter: 'blur(26px)',
            }}
          />

          {/* 320 Twinkling Milky Way Stars */}
          <svg width={1536} height={2048} viewBox="0 0 1536 2048" style={{position: 'absolute', inset: 0}}>
            {GALAXY_STARS.map((s, i) => {
              const tw = 0.45 + Math.sin(f * 0.1 + s.phase) * 0.55;
              return (
                <circle
                  key={i}
                  cx={s.x}
                  cy={s.y}
                  r={s.r}
                  fill={s.col}
                  opacity={tw * galaxyIn}
                />
              );
            })}
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
