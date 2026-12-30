import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 开场motion
 * 1920×1080 / 30fps / 406 frames (13.6s)
 *
 * Acid-lime (#B8FF2C) & obsidian-black (#060A08) motion-design showreel opener:
 * 1 (0..54): White editorial typography grid of "理解" slashed by a sharp crimson vector line.
 * 2 (54..106): Scanning emerald laser lines converge into bold "不理解".
 * 3 (106..164): Thin-lens optical diagram ("1/u + 1/v = 1/f") focusing rays into a neon focal point.
 * 4 (164..220): Terminal prompt typing "> 做一个13秒的理解的 Motion" with blinking acid-green caret.
 * 5 (220..274): Glowing neural constellation particle cluster pulsing in dark space.
 * 6 (274..322): Tilted cinema frame with golden ocean sunset reflection.
 * 7 (322..360): Minimal HUD "01" + kinetic title "写代码" with acid-lime block cursor.
 * 8 (360..406): Grand showcase reveal "我的作品集" igniting from charcoal to acid-lime & white.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SANS = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const SERIF = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const LIME = '#B8FF2C';

const NEURAL_PTS = Array.from({length: 76}, (_, i) => {
  const a = i * 2.39996;
  const r = Math.sqrt(i / 76);
  const lobe = Math.sin(a * 2.2) * 46;
  const x = 960 + Math.cos(a) * (190 * r + lobe * 0.5);
  const y = 540 + Math.sin(a) * (275 * r) + Math.cos(a * 3) * 28;
  return {x, y, glow: i % 5 === 0};
});

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Segment helpers
  const s1 = f < 54;
  const s2 = f >= 54 && f < 106;
  const s3 = f >= 106 && f < 164;
  const s4 = f >= 164 && f < 220;
  const s5 = f >= 220 && f < 274;
  const s6 = f >= 274 && f < 322;
  const s7 = f >= 322 && f < 360;
  const s8 = f >= 360;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050807',
        overflow: 'hidden',
        fontFamily: SANS,
      }}
    >
      {/* ================= 1: WHITE GRID OF 理解 + RED SLASH ================= */}
      {s1 && (
        <AbsoluteFill style={{backgroundColor: '#F6F5F0'}}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gridTemplateRows: 'repeat(4, 1fr)',
              width: '100%',
              height: '100%',
              transform: `translateY(${(-f * 1.4).toFixed(1)}px)`,
            }}
          >
            {Array.from({length: 24}, (_, i) => (
              <div
                key={i}
                style={{
                  border: '1.5px solid #262626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: SERIF,
                  fontSize: 138,
                  color: '#191919',
                  letterSpacing: 10,
                }}
              >
                {i % 2 === 0 ? '解' : '理'}
              </div>
            ))}
          </div>
          {/* Diagonal crimson slash */}
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
            <line
              x1={760}
              y1={120}
              x2={760 - interpolate(f, [14, 46], [0, 560], CLAMP)}
              y2={120 + interpolate(f, [14, 46], [0, 960], CLAMP)}
              stroke="#DC2626"
              strokeWidth={4}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= 2: 不理解 ================= */}
      {s2 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#050807',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Left green laser beams */}
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
            {[160, 340, 540, 740, 920].map((y, idx) => {
              const p = interpolate(f - 54 - idx * 3, [0, 22], [0, 620], {
                ...CLAMP,
                easing: Easing.out(Easing.cubic),
              });
              return (
                <g key={idx}>
                  <line x1={0} y1={y} x2={p} y2={y} stroke="#4ADE80" strokeWidth={2} opacity={0.65} />
                  <circle cx={p} cy={y} r={5} fill={LIME} />
                </g>
              );
            })}
          </svg>
          <div
            style={{
              fontSize: 164,
              fontWeight: 900,
              letterSpacing: 14,
              transform: `scale(${spring({frame: f - 56, fps, config: {damping: 12, stiffness: 160}}).toFixed(3)})`,
            }}
          >
            <span style={{color: LIME}}>不</span>
            <span style={{color: '#F8FAFC'}}>理解</span>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 3: OPTICAL LENS 1/u + 1/v = 1/f ================= */}
      {s3 && (
        <AbsoluteFill style={{backgroundColor: '#050807'}}>
          <div
            style={{
              position: 'absolute',
              top: 108,
              right: 260,
              fontFamily: MONO,
              fontSize: 28,
              color: '#D5E8DC',
              letterSpacing: 2,
            }}
          >
            1/u + 1/v = 1/f
          </div>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {/* Double convex glass lens */}
            <path
              d="M 430 140 Q 520 540 430 940 Q 340 540 430 140 Z"
              fill="rgba(160, 220, 190, 0.14)"
              stroke="rgba(220, 240, 230, 0.55)"
              strokeWidth={2}
            />
            {[-280, -185, -90, 0, 90, 185, 280].map((dy, i) => {
              const rayP = interpolate(f - 108 - i * 2, [0, 32], [0, 1], {
                ...CLAMP,
                easing: Easing.out(Easing.cubic),
              });
              const focusX = 1320;
              const focusY = 540;
              const endX = 1660;
              const endY = focusY - dy * 0.52;
              return (
                <g key={i} opacity={0.85}>
                  <line
                    x1={0}
                    y1={540 + dy}
                    x2={430 * Math.min(1, rayP * 2)}
                    y2={540 + dy}
                    stroke="#A3B8AE"
                    strokeWidth={1.6}
                  />
                  {rayP > 0.45 && (
                    <line
                      x1={430}
                      y1={540 + dy}
                      x2={interpolate(rayP, [0.45, 1], [430, endX], CLAMP)}
                      y2={interpolate(rayP, [0.45, 1], [540 + dy, endY], CLAMP)}
                      stroke="#CBD5E1"
                      strokeWidth={1.5}
                    />
                  )}
                  {rayP > 0.92 && <circle cx={endX} cy={endY} r={6} fill={LIME} />}
                </g>
              );
            })}
            {/* Blazing green focal spark */}
            <circle
              cx={1320}
              cy={540}
              r={18 + Math.sin(f * 0.35) * 4}
              fill={LIME}
              opacity={interpolate(f, [126, 138], [0, 0.9], CLAMP)}
              style={{filter: 'blur(4px)'}}
            />
            <circle
              cx={1320}
              cy={540}
              r={7}
              fill="#FFFFFF"
              opacity={interpolate(f, [126, 138], [0, 1], CLAMP)}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= 4: TERMINAL TYPING PROMPT ================= */}
      {s4 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#050807',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {(() => {
            const full = '做一个13秒的理解的 Motion';
            const n = Math.floor(interpolate(f, [166, 212], [0, full.length], CLAMP));
            const shown = full.slice(0, n);
            return (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  fontSize: 52,
                  fontWeight: 600,
                  color: '#F1F5F9',
                  letterSpacing: 1.5,
                }}
              >
                <span style={{color: LIME, fontFamily: MONO}}>&gt;</span>
                <span>
                  {shown.split('理解').map((seg, i, arr) => (
                    <React.Fragment key={i}>
                      {seg}
                      {i < arr.length - 1 && <span style={{color: LIME}}>理解</span>}
                    </React.Fragment>
                  ))}
                </span>
                <span
                  style={{
                    display: 'inline-block',
                    width: 24,
                    height: 54,
                    backgroundColor: LIME,
                    opacity: Math.floor(f / 6) % 2 === 0 ? 1 : 0.15,
                  }}
                />
              </div>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ================= 5: NEURAL PARTICLE CONSTELLATION ================= */}
      {s5 && (
        <AbsoluteFill style={{backgroundColor: '#050807'}}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {NEURAL_PTS.map((p, i) => {
              const driftX = Math.sin(f * 0.08 + i) * 6;
              const driftY = Math.cos(f * 0.07 + i * 0.7) * 6;
              const next = NEURAL_PTS[(i + 7) % NEURAL_PTS.length];
              return (
                <g key={i}>
                  <line
                    x1={p.x + driftX}
                    y1={p.y + driftY}
                    x2={next.x}
                    y2={next.y}
                    stroke="#4ADE80"
                    strokeWidth={0.7}
                    opacity={0.22}
                  />
                  <circle
                    cx={p.x + driftX}
                    cy={p.y + driftY}
                    r={p.glow ? 4.5 : 2.2}
                    fill={p.glow ? LIME : '#94A3B8'}
                    opacity={p.glow ? 0.95 : 0.65}
                  />
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= 6: TILTED HORIZON SUNSET FRAME ================= */}
      {s6 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#050807',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 980,
              height: 600,
              borderRadius: 10,
              border: '3px solid rgba(255,255,255,0.22)',
              overflow: 'hidden',
              position: 'relative',
              transform: `rotate(${interpolate(f, [274, 322], [-4.5, 2.5], CLAMP).toFixed(2)}deg) scale(${interpolate(f, [274, 322], [0.92, 1.05], CLAMP).toFixed(3)})`,
              background:
                'linear-gradient(180deg, #0D1626 0%, #3E3342 44%, #D97738 64%, #101B2D 65%, #070C17 100%)',
              boxShadow: '0 30px 90px rgba(0,0,0,0.85)',
            }}
          >
            {/* Glowing golden sun */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '57%',
                width: 112,
                height: 112,
                borderRadius: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, #FFFDF0 0%, #FFE082 48%, rgba(255,152,56,0) 76%)',
                boxShadow: '0 0 80px rgba(255, 198, 92, 0.9)',
              }}
            />
            {/* Shimmering sea reflection */}
            <div
              style={{
                position: 'absolute',
                left: '44%',
                top: '65%',
                width: '12%',
                height: '32%',
                background:
                  'linear-gradient(180deg, rgba(255,220,130,0.75) 0%, rgba(255,160,70,0.18) 65%, transparent 100%)',
                filter: 'blur(6px)',
              }}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 7: 01 · 写代码 ================= */}
      {s7 && (
        <AbsoluteFill style={{backgroundColor: '#050807', alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              position: 'absolute',
              top: 76,
              left: 110,
              fontFamily: MONO,
              fontSize: 28,
              color: LIME,
              fontWeight: 700,
            }}
          >
            01
            <div style={{width: 48, height: 3, backgroundColor: LIME, marginTop: 8}} />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{fontSize: 186, fontWeight: 900, color: '#FFFFFF', letterSpacing: 10}}>
              写代码
            </div>
            <div
              style={{
                width: 44,
                height: 174,
                backgroundColor: LIME,
                opacity: Math.floor(f / 5) % 2 === 0 ? 1 : 0.2,
              }}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 8: 我的作品集 FINALE ================= */}
      {s8 && (
        <AbsoluteFill style={{backgroundColor: '#050807', alignItems: 'center', justifyContent: 'center'}}>
          {(() => {
            const chars = ['我', '的', '作', '品', '集'];
            const lit = interpolate(f, [362, 392], [0, 5], CLAMP);
            return (
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 42}}>
                <div style={{display: 'flex', gap: 18}}>
                  {chars.map((ch, idx) => {
                    const p = Math.max(0, Math.min(1, lit - idx));
                    const isActive = p > 0.2;
                    return (
                      <span
                        key={idx}
                        style={{
                          fontSize: 168,
                          fontWeight: 900,
                          color: idx < 2 ? (isActive ? LIME : '#2B362C') : isActive ? '#F8FAFC' : '#2C3330',
                          textShadow: isActive
                            ? idx < 2
                              ? '0 0 36px rgba(184, 255, 44, 0.45)'
                              : '0 0 28px rgba(255,255,255,0.22)'
                            : 'none',
                          transform: `translateY(${((1 - p) * 26).toFixed(1)}px)`,
                          display: 'inline-block',
                        }}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    opacity: interpolate(f, [382, 398], [0, 1], CLAMP),
                    color: '#A3B8AE',
                    fontSize: 22,
                    letterSpacing: 3,
                  }}
                >
                  <span style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: LIME}} />
                  <span>创意工作室</span>
                </div>
              </div>
            );
          })()}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
