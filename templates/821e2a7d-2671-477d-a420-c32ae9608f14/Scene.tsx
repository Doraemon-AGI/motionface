import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 生活与交易 · 镜像叙事
 * 720×1280 / 30fps / 784 frames (26.1s)
 *
 * Ethereal cobalt-blue frosted-glass vertical storytelling:
 * Glowing minimalist blue avatar silhouettes mirror life and trading discipline across
 * high-contrast light/dark transitions ("mirrors your life." -> "shows up" ->
 * "If you're impulsive" -> "If you avoid responsibility" -> diagonal split
 * "you avoid discipline" -> "without becoming" -> "But the truth is simple" ->
 * "Income stats · improves automatically." -> bold cobalt "Share this post").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';

const GlowAvatar: React.FC<{x: number; y: number; scale?: number; dark?: boolean}> = ({
  x,
  y,
  scale = 1,
  dark = false,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 20,
    }}
  >
    {/* Glowing Head Orb */}
    <div
      style={{
        width: 156,
        height: 156,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 38% 32%, #9EC5FF 0%, #3E73C8 68%, #1C3E82 100%)',
        boxShadow: dark
          ? '0 0 42px rgba(125, 185, 255, 0.72), inset 0 0 18px rgba(255,255,255,0.65)'
          : '0 0 34px rgba(82, 138, 224, 0.45), inset 0 0 18px rgba(255,255,255,0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 36,
      }}
    >
      <span style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EFF6FF'}} />
      <span style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EFF6FF'}} />
    </div>
    {/* Frosted Torso Pillar */}
    <div
      style={{
        width: 340,
        height: 440,
        borderRadius: '150px 150px 24px 24px',
        background: dark
          ? 'linear-gradient(180deg, #74A8F0 0%, #1C4496 42%, #050C1F 100%)'
          : 'linear-gradient(180deg, #558AE0 0%, #7BA7E8 48%, rgba(212,226,248,0) 100%)',
        boxShadow: 'inset 0 6px 24px rgba(255,255,255,0.45)',
      }}
    />
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // 8 rhythmic story beats across 784 frames
  const beat =
    f < 98
      ? 0
      : f < 192
        ? 1
        : f < 288
          ? 2
          : f < 386
            ? 3
            : f < 490
              ? 4
              : f < 576
                ? 5
                : f < 684
                  ? 6
                  : 7;

  const curveP = interpolate(f, [105, 185], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const incomeP = interpolate(f, [584, 672], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  return (
    <AbsoluteFill
      style={{
        background:
          beat === 0 || beat === 6
            ? 'radial-gradient(circle at 50% 42%, #0D1E42 0%, #050A14 68%, #020308 100%)'
            : 'radial-gradient(circle at 50% 42%, #BDD4FA 0%, #D5E2F9 58%, #E4ECFB 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: beat === 0 || beat === 6 ? '#F1F5F9' : '#1E2A44',
      }}
    >
      {/* ================= BEAT 0: MIRRORS YOUR LIFE ================= */}
      {beat === 0 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontSize: 28, fontWeight: 700}}>
            mirrors your life.
          </div>
          {/* Luminous Halo Ring */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 485,
              width: 590,
              height: 590,
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              border: '8px solid rgba(154, 198, 255, 0.72)',
              boxShadow: '0 0 65px rgba(100, 165, 255, 0.45)',
            }}
          />
          <GlowAvatar x={360} y={840} scale={1.18} dark />
        </AbsoluteFill>
      )}

      {/* ================= BEAT 1: SHOWS UP ================= */}
      {beat === 1 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontSize: 28, fontWeight: 700}}>
            shows up
          </div>
          <svg width={720} height={1280} style={{position: 'absolute', inset: 0}}>
            <path
              d="M -20 790 C 210 770, 320 490, 610 380"
              fill="none"
              stroke="#2D5599"
              strokeWidth={3.5}
              strokeDasharray={920}
              strokeDashoffset={920 * (1 - curveP)}
            />
            <circle cx={610} cy={380} r={8} fill="#1E3A8A" opacity={curveP} />
          </svg>
          <GlowAvatar x={360} y={860} scale={0.76} />
        </AbsoluteFill>
      )}

      {/* ================= BEAT 2: IF YOU'RE IMPULSIVE ================= */}
      {beat === 2 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontSize: 28, fontWeight: 700}}>
            If you&apos;re impulsive
          </div>
          {/* Floating E-commerce Impulse Card */}
          <div
            style={{
              position: 'absolute',
              left: 62,
              top: 255,
              width: 248,
              height: 360,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              boxShadow: '0 22px 48px rgba(30, 64, 145, 0.22)',
              padding: 20,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{fontSize: 14, color: '#64748B', fontWeight: 700}}>Clothing</div>
            <div style={{fontSize: 96, textAlign: 'center'}}>👕</div>
            <div
              style={{
                backgroundColor: '#1E3A8A',
                color: '#FFFFFF',
                borderRadius: 8,
                padding: '10px 0',
                textAlign: 'center',
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              BUY NOW
            </div>
          </div>
          <GlowAvatar x={465} y={760} scale={1.15} />
        </AbsoluteFill>
      )}

      {/* ================= BEAT 3: IF YOU AVOID RESPONSIBILITY ================= */}
      {beat === 3 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontSize: 28, fontWeight: 700}}>
            If you avoid responsibility
          </div>
          {/* Tilted Task List */}
          <div
            style={{
              position: 'absolute',
              left: 48,
              top: 320,
              width: 240,
              padding: 24,
              borderRadius: 20,
              backgroundColor: 'rgba(130, 168, 232, 0.45)',
              transform: 'perspective(500px) rotateY(16deg)',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              color: '#FFFFFF',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {['✓ Task 1', '✓ Task 2', '☐ Task 3', '☐ Task 4', '☐ Task 5', '☐ Task 6'].map((t) => (
              <div key={t}>{t}</div>
            ))}
          </div>
          <GlowAvatar x={440} y={760} scale={1.12} />
        </AbsoluteFill>
      )}

      {/* ================= BEAT 4: DIAGONAL SPLIT — YOU AVOID DISCIPLINE ================= */}
      {beat === 4 && (
        <AbsoluteFill>
          {/* Upper Light Half: Life Tasks */}
          <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontSize: 28, fontWeight: 700, zIndex: 10}}>
            you avoid discipline
          </div>
          <div
            style={{
              position: 'absolute',
              left: 56,
              top: 260,
              width: 225,
              padding: 22,
              borderRadius: 18,
              backgroundColor: 'rgba(255, 255, 255, 0.55)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              fontSize: 20,
              fontWeight: 700,
              color: '#1E3A8A',
            }}
          >
            {['✓ Task 1', '✓ Task 2', '✓ Task 3', '✓ Task 4', '✓ Task 5'].map((t) => (
              <div key={t}>{t}</div>
            ))}
          </div>
          <GlowAvatar x={470} y={440} scale={0.72} />

          {/* Lower Dark Diagonal Mirror: Trading Watchlist */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#050812',
              clipPath: 'polygon(0 58%, 100% 34%, 100% 100%, 0 100%)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                right: 68,
                top: 520,
                width: 230,
                padding: 22,
                borderRadius: 18,
                backgroundColor: 'rgba(30, 58, 138, 0.42)',
                border: '1.5px solid rgba(147, 197, 253, 0.35)',
                color: '#DBEAFE',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              {['✓ Crypto 1', '✓ Crypto 2', '◉ Crypto 3', '☐ Crypto 4', '☐ Crypto 5'].map((c) => (
                <div key={c}>{c}</div>
              ))}
            </div>
            <GlowAvatar x={240} y={1020} scale={0.86} dark />
          </div>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 5: WITHOUT BECOMING / TRUTH IS SIMPLE ================= */}
      {beat === 5 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 32, fontWeight: 700, color: '#1E293B'}}>
            {f < 535 ? 'without becoming' : 'But the truth is simple'}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 6: INCOME STATS — IMPROVES AUTOMATICALLY ================= */}
      {beat === 6 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontSize: 28, fontWeight: 700}}>
            improves automatically.
          </div>
          <div
            style={{
              position: 'absolute',
              left: 168,
              top: 510,
              width: 480,
              height: 330,
              borderRadius: 24,
              background: 'radial-gradient(circle at 60% 55%, rgba(56, 132, 255, 0.55) 0%, rgba(12, 26, 62, 0.85) 70%)',
              border: '1.5px solid rgba(147, 197, 253, 0.35)',
              padding: 28,
              boxSizing: 'border-box',
            }}
          >
            <div style={{fontSize: 26, fontWeight: 700, color: '#E0F2FE'}}>Income stats</div>
            <svg width={420} height={220} viewBox="0 0 420 220">
              <path
                d="M 16 196 Q 180 175, 250 110 T 396 36"
                fill="none"
                stroke="#93C5FD"
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray={520}
                strokeDashoffset={520 * (1 - incomeP)}
              />
              <circle cx={396} cy={36} r={10} fill="#FFFFFF" opacity={incomeP} />
            </svg>
          </div>
          <GlowAvatar x={205} y={1020} scale={0.55} dark />
        </AbsoluteFill>
      )}

      {/* ================= BEAT 7: SHARE THIS POST ================= */}
      {beat === 7 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 52, top: 375}}>
            <div
              style={{
                fontSize: 196,
                fontWeight: 900,
                letterSpacing: -8,
                color: '#193C94',
                lineHeight: 0.88,
              }}
            >
              Share
            </div>
            <div
              style={{
                fontSize: 72,
                fontStyle: 'italic',
                fontWeight: 500,
                color: '#254AA5',
                marginTop: 12,
                marginLeft: 8,
              }}
            >
              this post
            </div>
          </div>
          <GlowAvatar x={540} y={880} scale={0.76} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
