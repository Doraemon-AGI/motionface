import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Giga · 幻觉检测与纠正 (Real-Time Voice AI Hallucination Guardrail)
 * 1920×1080 / 30fps / 2682 frames (89.4s)
 *
 * Crisp Silicon Valley product keynote film alternating pure alabaster white & obsidian navy:
 * 1 (0..360): Minimalist architectural elevator-door transition opening onto the demo.
 * 2 (360..1080): Customer chat ("Hi, I just got a fraud alert about my card...") ->
 *   AI response flagged in crimson ("Giga · Hallucination detected") -> live resampling
 *   correction ("Giga · Resampling").
 * 3 (1080..1820): Dark real-time telemetry console with dual voice waveforms & active
 *   "DETECTION WINDOW" catching and rewriting hallucinated speech tokens.
 * 4 (1820..2360): Frontier Model Benchmark chart ("GPT 5.5 26.5% -> 69.3%",
 *   "GEMINI 3.1 71.1% -> 72.9%", "CLAUDE OPUS 4.6 46.3% -> 69.3%").
 * 5 (2360..2682): Iconic pure-white monochrome striped Giga sphere emblem finale.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const a1 = f < 320;
  const a2 = f >= 320 && f < 1080;
  const a3 = f >= 1080 && f < 1820;
  const a4 = f >= 1820 && f < 2380;
  const a5 = f >= 2380;

  const doorOpen = interpolate(f, [60, 260], [0, 1], {...CLAMP, easing: Easing.inOut(Easing.cubic)});
  const isResampled = f >= 760;
  const waveShift = f * 3.2;
  const barGrow = interpolate(f, [1860, 2060], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: a3 || a4 ? '#070C12' : '#FAF9F6',
        overflow: 'hidden',
        fontFamily: FONT,
        color: a3 || a4 ? '#E2E8F0' : '#111827',
      }}
    >
      {/* ================= 1: CINEMATIC ELEVATOR DOOR REVEAL ================= */}
      {a1 && (
        <AbsoluteFill style={{backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 56, fontWeight: 700, color: '#F8FAFC', letterSpacing: 6}}>GIGA</div>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(50 * (1 - doorOpen)).toFixed(1)}%`, background: 'linear-gradient(90deg, #1F2937 0%, #374151 100%)', borderRight: '4px solid #64748B'}} />
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${(50 * (1 - doorOpen)).toFixed(1)}%`, background: 'linear-gradient(270deg, #1F2937 0%, #374151 100%)', borderLeft: '4px solid #64748B'}} />
        </AbsoluteFill>
      )}

      {/* ================= 2: CHAT HALLUCINATION DETECTION & RESAMPLING ================= */}
      {a2 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 44, padding: '0 260px', boxSizing: 'border-box'}}>
          {/* User Dark Bubble */}
          <div
            style={{
              alignSelf: 'flex-end',
              maxWidth: 960,
              backgroundColor: '#141519',
              color: '#FFFFFF',
              borderRadius: 28,
              padding: '34px 44px',
              fontSize: 36,
              fontWeight: 500,
              lineHeight: 1.4,
              boxShadow: '0 24px 54px rgba(0,0,0,0.16)',
            }}
          >
            Hi, I just got a fraud alert about my card, and it&apos;s not working.
          </div>

          {/* Agent White Card with Hallucination Flag -> Resampled Fix */}
          {f >= 510 && (
            <div
              style={{
                alignSelf: 'flex-start',
                maxWidth: 1120,
                backgroundColor: '#FFFFFF',
                border: isResampled ? '2.5px solid #22C55E' : '2.5px solid #EF4444',
                borderRadius: 28,
                padding: '40px 48px',
                boxShadow: '0 26px 64px rgba(0,0,0,0.08)',
                fontSize: 34,
                lineHeight: 1.55,
              }}
            >
              {!isResampled ? (
                <>
                  <span>There is an active fraud alert on your account. A charge of $4,829 at eMarket has been flagged, and </span>
                  <span style={{color: '#EF4444', backgroundColor: '#FEE2E2', padding: '2px 8px', borderRadius: 6, fontWeight: 700}}>
                    replacement card has already been shipped to your address.
                  </span>
                  <div style={{marginTop: 22, fontFamily: MONO, fontSize: 20, color: '#DC2626', fontWeight: 700}}>
                    ⚠ Giga · Hallucination detected
                  </div>
                </>
              ) : (
                <>
                  <span>There is an active fraud alert on your account. A charge of $4,829 at eMarket has been flagged, and </span>
                  <span style={{color: '#15803D', backgroundColor: '#DCFCE7', padding: '2px 8px', borderRadius: 6, fontWeight: 700}}>
                    your card has been locked. A new card is on the way, and we&apos;ll send you an email and text once it ships.
                  </span>
                  <div style={{marginTop: 22, fontFamily: MONO, fontSize: 20, color: '#16A34A', fontWeight: 700}}>
                    ✦ Giga · Resampled &amp; Verified
                  </div>
                </>
              )}
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= 3: DARK REAL-TIME SPEECH DETECTION CONSOLE ================= */}
      {a3 && (
        <AbsoluteFill style={{padding: '130px 180px', boxSizing: 'border-box', justifyContent: 'space-between'}}>
          <div>
            <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 4, color: '#38BDF8', marginBottom: 24}}>
              DETECTOR · LIVE STREAMING GUARDRAIL
            </div>
            <div style={{fontSize: 46, lineHeight: 1.48, color: '#94A3B8', maxWidth: 1420}}>
              There is an active fraud alert on your account. A charge of $4,829 at eMarket has been flagged,{' '}
              <span style={{color: '#38BDF8', fontWeight: 700}}>
                and replacement card has already been shipped to your address.
              </span>
            </div>
          </div>

          {/* Live Speech Waveform & Moving Detection Window */}
          <div style={{height: 310, borderTop: '1.5px solid #1E293B', borderBottom: '1.5px solid #1E293B', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px'}}>
            {Array.from({length: 72}, (_, i) => {
              const h = 24 + Math.abs(Math.sin(i * 0.45 + waveShift * 0.08) * Math.cos(i * 0.19)) * 185;
              const inWindow = i >= 38 && i <= 54;
              return (
                <div
                  key={i}
                  style={{
                    width: 8,
                    height: h,
                    borderRadius: 4,
                    backgroundColor: inWindow ? '#38BDF8' : '#334155',
                    boxShadow: inWindow ? '0 0 18px rgba(56,189,248,0.65)' : 'none',
                  }}
                />
              );
            })}
            <div style={{position: 'absolute', left: '53%', top: 22, bottom: 22, width: 340, border: '2px solid #38BDF8', backgroundColor: 'rgba(56, 189, 248, 0.08)', borderRadius: 10, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 12}}>
              <span style={{fontFamily: MONO, fontSize: 16, color: '#7DD3FC', letterSpacing: 2}}>
                DETECTION WINDOW
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 4: FRONTIER MODEL BENCHMARK BARS ================= */}
      {a4 && (
        <AbsoluteFill style={{padding: '110px 210px', boxSizing: 'border-box', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: '#7DD3FC'}}>
              FAITHFUL · UNANSWERABLE BENCHMARK
            </div>
            <div style={{display: 'flex', gap: 28, fontFamily: MONO, fontSize: 18}}>
              <span style={{color: '#64748B'}}>■ BASELINE</span>
              <span style={{color: '#38BDF8'}}>■ + GIGA HALLUCINATION CORRECTION</span>
            </div>
          </div>

          <div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: 610, borderBottom: '2px solid #1E293B', paddingBottom: 24}}>
            {[
              {name: 'GPT 5.5', base: 26.5, fixed: 69.3},
              {name: 'GEMINI 3.1', base: 71.1, fixed: 72.9},
              {name: 'CLAUDE OPUS 4.6', base: 46.3, fixed: 69.3},
            ].map((m) => (
              <div key={m.name} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
                <div style={{display: 'flex', alignItems: 'flex-end', gap: 26, height: 480}}>
                  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
                    <span style={{fontFamily: MONO, fontSize: 22, color: '#94A3B8'}}>{m.base}%</span>
                    <div style={{width: 92, height: m.base * 5.2 * barGrow, backgroundColor: '#1E293B', border: '2px solid #475569', borderRadius: '8px 8px 0 0'}} />
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
                    <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#7DD3FC'}}>{m.fixed}%</span>
                    <div style={{width: 92, height: m.fixed * 5.2 * barGrow, background: 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)', borderRadius: '8px 8px 0 0', boxShadow: '0 0 36px rgba(56, 189, 248, 0.35)'}} />
                  </div>
                </div>
                <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, letterSpacing: 2, color: '#CBD5E1'}}>
                  {m.name}
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 5: MONOCHROME GIGA SPHERE LOGO ================= */}
      {a5 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 36}}>
          <svg width={280} height={280} viewBox="-140 -140 280 280">
            <defs>
              <clipPath id="gigaCircle">
                <circle r={124} />
              </clipPath>
            </defs>
            <circle r={124} fill="#0A0B0E" />
            <g clipPath="url(#gigaCircle)" stroke="#FAF9F6" strokeWidth={12} fill="none">
              {[-90, -54, -18, 18, 54, 90].map((offset, i) => (
                <path key={i} d={`M ${offset - 120} -150 Q ${offset + 40} 0 ${offset - 40} 150`} />
              ))}
            </g>
          </svg>
          <div style={{fontSize: 54, fontWeight: 800, letterSpacing: 12, color: '#0A0B0E'}}>GIGA</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
