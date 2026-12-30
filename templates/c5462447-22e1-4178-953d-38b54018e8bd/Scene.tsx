import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * SaaS Chat · 像素生成与空间画廊
 * 1920×1080 / 60fps / 1655 frames (27.6s)
 *
 * Dynamic multi-chapter AI creative workflow reel:
 * 1 (0..310): Sunlit botanical window backdrop with ChatGPT prompt card generating a retro orange pixel console.
 * 2 (310..610): Dark forest-slate AI mode selector wheel highlighting "Generating Image",
 *   transitioning into a bright timeline editor ("Start animation") with filmstrip frames.
 * 3 (610..820): Punchy neon-lime curved swipe ("Sure →") into a 3D spatial dark photo gallery.
 * 4 (820..1180): Crisp white impact cut ("THREE") -> orbiting 3D gallery cards + live agent
 *   code-writing HUD ("Wrote Header / Writing layout/Object / Writing layout/Text").
 * 5 (1180..1655): Overhead dark-green cutting mat featuring the generated orange-teal
 *   handheld pixel console with live cursor clicking "Generate".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const LIME = '#A8F028';

const RetroConsole: React.FC<{scale?: number; clicked?: boolean}> = ({scale = 1, clicked = false}) => (
  <div
    style={{
      width: 440,
      height: 270,
      borderRadius: 34,
      background: 'linear-gradient(145deg, #F97316 0%, #EA580C 75%, #C2410C 100%)',
      border: '6px solid #1C1917',
      boxShadow: '0 24px 54px rgba(0,0,0,0.45)',
      padding: 24,
      boxSizing: 'border-box',
      transform: `scale(${scale})`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
    }}
  >
    <div style={{fontFamily: MONO, fontSize: 18, fontWeight: 900, color: '#FEF08A', letterSpacing: 3, textAlign: 'center'}}>
      SONIC · AI
    </div>
    <div
      style={{
        height: 150,
        borderRadius: 20,
        backgroundColor: '#1E293B',
        border: '4px solid #38BDF8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
      }}
    >
      <div
        style={{
          padding: '16px 38px',
          borderRadius: 14,
          backgroundColor: clicked ? LIME : '#38BDF8',
          color: '#0F172A',
          fontSize: 32,
          fontWeight: 900,
          boxShadow: clicked ? `0 0 28px ${LIME}` : 'none',
        }}
      >
        Generate
      </div>
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', padding: '0 14px'}}>
      <span style={{width: 34, height: 34, borderRadius: '50%', backgroundColor: '#1E293B', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>
        +
      </span>
      <span style={{width: 34, height: 34, borderRadius: '50%', backgroundColor: '#1E293B', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>
        ≡
      </span>
    </div>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const s1 = f < 310;
  const s2 = f >= 310 && f < 490;
  const s3 = f >= 490 && f < 660;
  const s4 = f >= 660 && f < 810;   // Sure ->
  const s5 = f >= 810 && f < 1030;  // 3D spatial gallery 1
  const s6 = f >= 1030 && f < 1140; // THREE
  const s7 = f >= 1140 && f < 1400; // 3D gallery + Agent writing code log
  const s8 = f >= 1400;             // Overhead green mat console

  const galleryAngle = f * 0.018;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0D0B',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* ================= 1: BOTANICAL CHATGPT PROMPT CARD ================= */}
      {s1 && (
        <AbsoluteFill
          style={{
            background: 'linear-gradient(135deg, #476E4A 0%, #98A36D 48%, #C9A978 100%)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Architectural vertical window mullions */}
          <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'space-around', opacity: 0.28}}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} style={{width: 24, height: '100%', backgroundColor: '#5B3A22'}} />
            ))}
          </div>

          <div
            style={{
              textAlign: 'center',
              zIndex: 5,
              transform: `scale(${spring({frame: f, fps, config: {damping: 14, stiffness: 120}}).toFixed(3)})`,
            }}
          >
            <div style={{fontSize: 64, fontWeight: 800, color: '#FFFFFF', textShadow: '0 6px 24px rgba(0,0,0,0.28)'}}>
              ChatGPT
            </div>
            <div style={{fontSize: 28, color: 'rgba(255,255,255,0.9)', marginBottom: 38}}>
              Ready when you are
            </div>
            <div
              style={{
                width: 820,
                borderRadius: 34,
                backgroundColor: '#FFFFFF',
                padding: '30px 36px',
                boxShadow: '0 32px 72px rgba(0,0,0,0.34)',
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                color: '#18181B',
              }}
            >
              <div style={{transform: 'scale(0.38)', width: 170, height: 105, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <RetroConsole />
              </div>
              <div style={{flex: 1, textAlign: 'left', fontSize: 24, fontWeight: 600, color: '#3F3F46'}}>
                Recreate this image exactly as it appears in 3D pixel motion
              </div>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  backgroundColor: '#18181B',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                }}
              >
                ↑
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 2: MODE SELECTOR WHEEL ================= */}
      {s2 && (
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 50% 50%, #1C2E24 0%, #0E1712 100%)',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 22,
          }}
        >
          {['Easy', 'Game', 'Generating Image', 'Professional Tasks', 'Friendly Task'].map((item, i) => {
            const active = i === 2;
            return (
              <div
                key={item}
                style={{
                  fontSize: active ? 68 : 46,
                  fontWeight: active ? 800 : 500,
                  color: active ? '#FFFFFF' : 'rgba(180, 200, 188, 0.35)',
                  letterSpacing: active ? 1 : 0,
                  textShadow: active ? '0 0 28px rgba(168, 240, 40, 0.45)' : 'none',
                }}
              >
                {item}
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= 3: EDITOR FILMSTRIP PREVIEW ================= */}
      {s3 && (
        <AbsoluteFill style={{backgroundColor: '#F5F7F2', padding: 54, boxSizing: 'border-box', justifyContent: 'space-between'}}>
          <div
            style={{
              height: 620,
              borderRadius: 24,
              backgroundColor: '#0F1318',
              border: '3px solid #D4D4D8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 32,
              overflow: 'hidden',
            }}
          >
            {[0, 1, 2].map((k) => (
              <div
                key={k}
                style={{
                  width: 380,
                  height: 490,
                  borderRadius: 16,
                  background: k === 1 ? 'linear-gradient(135deg, #27374D 0%, #526D82 100%)' : 'linear-gradient(135deg, #2C221E 0%, #7C5840 100%)',
                  border: k === 1 ? '3px dashed #FACC15' : '2px solid rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{padding: '14px 32px', borderRadius: 999, backgroundColor: '#18181B', color: '#FFFFFF', fontSize: 26, fontWeight: 700}}>
              ▶ Start animation
            </div>
            <div style={{flex: 1, display: 'flex', gap: 18}}>
              {[0, 1, 2, 3].map((t) => (
                <div
                  key={t}
                  style={{
                    flex: 1,
                    height: 150,
                    borderRadius: 16,
                    backgroundColor: t < 2 ? LIME : '#27272A',
                    border: '3px solid #18181B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 26,
                    fontWeight: 900,
                    color: t < 2 ? '#0F172A' : '#E4E4E7',
                  }}
                >
                  {t < 2 ? 'FRAME 0' + (t + 1) : 'SCENE 0' + (t + 1)}
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 4: LIME SWIPE "Sure →" ================= */}
      {s4 && (
        <AbsoluteFill style={{backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              position: 'absolute',
              width: 2400,
              height: 1600,
              borderRadius: '50%',
              backgroundColor: LIME,
              top: interpolate(f, [660, 715], [750, -140], {...CLAMP, easing: Easing.out(Easing.cubic)}),
            }}
          />
          <div style={{position: 'relative', zIndex: 5, fontSize: 126, fontWeight: 900, color: '#FFFFFF'}}>
            Sure →
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 5 & 7: 3D SPATIAL DARK GALLERY (+ AGENT LOG IN S7) ================= */}
      {(s5 || s7) && (
        <AbsoluteFill style={{backgroundColor: '#050608', perspective: 1200}}>
          {Array.from({length: 12}, (_, i) => {
            const ang = galleryAngle + (i * Math.PI * 2) / 12;
            const x = 960 + Math.cos(ang) * 760;
            const y = 540 + ((i % 3) - 1) * 260 + Math.sin(ang * 2) * 55;
            const sc = 0.55 + (Math.sin(ang) + 1) * 0.34;
            const palettes = ['#4A3222', '#1E3A5F', '#3F2E4D', '#2D4A3E', '#5A3D28'];
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  width: 340,
                  height: 230,
                  borderRadius: 16,
                  background: `linear-gradient(145deg, ${palettes[i % palettes.length]} 0%, #111318 100%)`,
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.8)',
                  transform: `translate(-50%, -50%) scale(${sc.toFixed(3)}) rotateY(${(Math.cos(ang) * 22).toFixed(1)}deg)`,
                  opacity: s7 ? 0.45 : 0.92,
                }}
              />
            );
          })}

          {s7 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 28,
                zIndex: 10,
              }}
            >
              {[
                {verb: 'Wrote', tag: 'Header'},
                {verb: 'Wrote', tag: 'layout/Element'},
                {verb: 'Writing', tag: 'layout/Object'},
                {verb: 'Writing', tag: 'layout/Text'},
              ].map((row, idx) => (
                <div
                  key={row.tag}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                    fontSize: 42,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    opacity: interpolate(f, [1155 + idx * 36, 1185 + idx * 36], [0, 1], CLAMP),
                  }}
                >
                  <span style={{color: LIME}}>✦</span>
                  <span>{row.verb}</span>
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 28,
                      padding: '8px 20px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      color: '#111827',
                    }}
                  >
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= 6: BOLD IMPACT "THREE" ================= */}
      {s6 && (
        <AbsoluteFill style={{backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 172, fontWeight: 900, letterSpacing: -4, color: '#09090B'}}>
            THREE
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 8: OVERHEAD CUTTING MAT + PIXEL CONSOLE ================= */}
      {s8 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#2B4236',
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{transform: `rotate(10deg) scale(${spring({frame: f - 1400, fps, config: {damping: 13, stiffness: 120}}).toFixed(3)})`}}>
            <RetroConsole scale={1.45} clicked={f > 1525} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
