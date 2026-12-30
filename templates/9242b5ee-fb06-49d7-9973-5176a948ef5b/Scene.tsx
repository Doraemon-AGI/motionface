import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * AI产品宣传片 (AI Presentation Engine Launch Reel)
 * 1920×1080 / 30fps / 1054 frames (35.1s)
 *
 * Pitch-black SaaS launch film accented with violet horizon bloom (#05050A -> #3B1878):
 * 1 (0..185): Minimalist prompt composer ("✎ Write prompt" + glowing "✦ AI Generation" pill).
 * 2 (185..410): Crisp slide deck cards ("Company's Report", "Pitch Deck") assemble into
 *   a full-screen presentation studio window.
 * 3 (410..670): "Connect Your Provider" morphs into a rotating circular model orbit
 *   ("Use Any Model" — Z.ai, Qwen 3.5, GPT-5, Claude, Gemini, Llama, OpenAI).
 * 4 (670..895): "High fidelity ✦ Exports" launching floating PDF / PPTX / Keynote pills
 *   from an obsidian folder.
 * 5 (895..1054): Wide-tracked minimalist finale: "AI presentation engine".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const MODELS = [
  {name: 'Z.ai', bg: '#18181B', fg: '#FFFFFF'},
  {name: 'Qwen 3.5', bg: '#1E293B', fg: '#93C5FD'},
  {name: 'GPT-5', bg: '#142622', fg: '#6EE7B7'},
  {name: 'Claude', bg: '#2B1B15', fg: '#FDBA74'},
  {name: 'Gemini', bg: '#1D1B3A', fg: '#C4B5FD'},
  {name: 'Llama', bg: '#1E293B', fg: '#60A5FA'},
  {name: 'DeepSeek', bg: '#172554', fg: '#7DD3FC'},
  {name: 'Mistral', bg: '#2A1D12', fg: '#FDE047'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const a1 = f < 195;
  const a2 = f >= 195 && f < 410;
  const a3 = f >= 410 && f < 675;
  const a4 = f >= 675 && f < 895;
  const a5 = f >= 895;

  const orbitRot = (f - 490) * 0.025;
  const exportSpring = spring({frame: Math.max(0, f - 755), fps, config: {damping: 12, stiffness: 120}});
  const finaleIn = interpolate(f, [905, 955], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050508',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#F8FAFC',
      }}
    >
      {/* Subtle Violet Horizon Bloom at Bottom */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -240,
          width: 1800,
          height: 460,
          borderRadius: '50%',
          transform: 'translateX(-50%)',
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.34) 0%, rgba(59, 7, 100, 0.12) 55%, transparent 78%)',
          filter: 'blur(42px)',
        }}
      />

      {/* ================= 1: PROMPT COMPOSER ================= */}
      {a1 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              width: 1020,
              height: 310,
              borderRadius: 28,
              backgroundColor: 'rgba(18, 20, 28, 0.92)',
              border: '2px solid rgba(148, 163, 184, 0.25)',
              boxShadow: '0 32px 90px rgba(0,0,0,0.75)',
              padding: '38px 44px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transform: `rotate(-2deg) scale(${spring({frame: f, fps, config: {damping: 14, stiffness: 130}}).toFixed(3)})`,
            }}
          >
            <div style={{fontSize: 32, color: '#94A3B8', fontWeight: 500}}>
              ✎ Write prompt:{' '}
              <span style={{color: '#F8FAFC'}}>
                {'Create a Q4 Company Report deck'.slice(0, Math.floor(interpolate(f, [28, 125], [0, 32], CLAMP)))}
              </span>
            </div>
            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
              <div
                style={{
                  padding: '16px 34px',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #38BDF8 0%, #818CF8 55%, #C084FC 100%)',
                  boxShadow: '0 0 38px rgba(129, 140, 248, 0.65)',
                  fontSize: 26,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                ✦ AI Generation
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 2: SLIDE DECK STUDIO ASSEMBLY ================= */}
      {a2 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              width: 1220,
              height: 760,
              borderRadius: 28,
              backgroundColor: '#F8FAFC',
              border: '10px solid #1E293B',
              boxShadow: '0 40px 100px rgba(0, 0, 0, 0.8)',
              padding: 40,
              boxSizing: 'border-box',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 24,
              transform: `scale(${spring({frame: f - 195, fps, config: {damping: 14, stiffness: 125}}).toFixed(3)})`,
            }}
          >
            {[
              {title: 'Social Media Marketing Report', bg: '#E0E7FF', fg: '#1E1B4B'},
              {title: 'Pitch Deck', bg: '#0F172A', fg: '#F8FAFC'},
              {title: "Company's Report", bg: '#FFFFFF', fg: '#0F172A', border: true},
              {title: 'Q4 Growth Metrics', bg: '#4F46E5', fg: '#FFFFFF'},
              {title: 'Executive Summary', bg: '#F1F5F9', fg: '#1E293B'},
              {title: 'ABOUT MYSELF', bg: '#450A0A', fg: '#FEE2E2'},
            ].map((slide, idx) => (
              <div
                key={slide.title}
                style={{
                  borderRadius: 16,
                  backgroundColor: slide.bg,
                  color: slide.fg,
                  border: slide.border ? '2px solid #CBD5E1' : 'none',
                  padding: 28,
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: interpolate(f, [205 + idx * 14, 232 + idx * 14], [0, 1], CLAMP),
                }}
              >
                <div style={{fontSize: 14, fontFamily: MONO, opacity: 0.6}}>SLIDE 0{idx + 1}</div>
                <div style={{fontSize: 30, fontWeight: 900, lineHeight: 1.15}}>{slide.title}</div>
                <div style={{height: 8, width: '62%', borderRadius: 4, backgroundColor: 'currentColor', opacity: 0.25}} />
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 3: CONNECT PROVIDER -> USE ANY MODEL ORBIT ================= */}
      {a3 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {f < 495 ? (
            <div
              style={{
                width: 480,
                height: 480,
                borderRadius: '50%',
                backgroundColor: '#0E1016',
                border: '2px solid rgba(148, 163, 184, 0.25)',
                boxShadow: '0 0 90px rgba(124, 58, 237, 0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1.25,
              }}
            >
              Connect
              <br />
              Your Provider
            </div>
          ) : (
            <div style={{position: 'relative', width: 920, height: 920, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, lineHeight: 1.25}}>
                Use
                <br />
                Any Model
              </div>
              {MODELS.map((m, i) => {
                const a = orbitRot + (i * Math.PI * 2) / MODELS.length;
                const rx = Math.cos(a) * 320;
                const ry = Math.sin(a) * 320;
                return (
                  <div
                    key={m.name}
                    style={{
                      position: 'absolute',
                      left: 460 + rx,
                      top: 460 + ry,
                      width: 148,
                      height: 148,
                      borderRadius: '50%',
                      transform: 'translate(-50%, -50%)',
                      backgroundColor: m.bg,
                      border: '2.5px solid rgba(255,255,255,0.22)',
                      boxShadow: '0 16px 36px rgba(0,0,0,0.65)',
                      color: m.fg,
                      fontSize: 24,
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {m.name}
                  </div>
                );
              })}
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= 4: HIGH FIDELITY EXPORTS ================= */}
      {a4 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {f < 752 ? (
            <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
              <div style={{fontSize: 88, fontWeight: 600, letterSpacing: -2}}>High fidelity</div>
              <div
                style={{
                  padding: '22px 48px',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #38BDF8 0%, #818CF8 52%, #E879F9 100%)',
                  boxShadow: '0 0 48px rgba(192, 132, 252, 0.55)',
                  fontSize: 44,
                  fontWeight: 800,
                }}
              >
                ✦ Exports
              </div>
            </div>
          ) : (
            <div style={{position: 'relative', width: 900, height: 680, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {/* Floating Format Pills springing out of dark folder */}
              {[
                {label: 'PDF', x: -240, y: -155, rot: -16, bg: 'linear-gradient(90deg, #C084FC, #38BDF8)'},
                {label: 'PPTX', x: 185, y: -175, rot: 22, bg: '#18181B'},
                {label: 'KEYNOTE', x: 10, y: -230, rot: -5, bg: '#1E293B'},
              ].map((pill) => (
                <div
                  key={pill.label}
                  style={{
                    position: 'absolute',
                    left: 450 + pill.x * exportSpring,
                    top: 390 + pill.y * exportSpring,
                    transform: `translate(-50%, -50%) rotate(${pill.rot}deg)`,
                    padding: '18px 46px',
                    borderRadius: 999,
                    background: pill.bg,
                    border: '2px solid rgba(255,255,255,0.28)',
                    fontSize: 28,
                    fontWeight: 900,
                    boxShadow: '0 18px 40px rgba(0,0,0,0.65)',
                  }}
                >
                  {pill.label}
                </div>
              ))}
              {/* Obsidian Export Folder */}
              <div
                style={{
                  width: 390,
                  height: 250,
                  borderRadius: 28,
                  backgroundColor: '#101218',
                  border: '2.5px solid rgba(148, 163, 184, 0.35)',
                  boxShadow: '0 28px 70px rgba(0,0,0,0.8)',
                  marginTop: 150,
                }}
              />
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= 5: AI PRESENTATION ENGINE FINALE ================= */}
      {a5 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: finaleIn}}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 500,
              letterSpacing: 10,
              color: '#F8FAFC',
              transform: `scale(${(0.92 + finaleIn * 0.08).toFixed(3)})`,
            }}
          >
            AI &nbsp; presentation &nbsp; engine
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
