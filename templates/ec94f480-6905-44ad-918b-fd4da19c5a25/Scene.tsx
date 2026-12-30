import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * astra-motion (GPT-4 Astra 太空剪辑剧场)
 * 1920×1080 / 60fps / 1800 frames (30.0s)
 *
 * Cosmic blue-slate hand-illustrated video-editor theater starring cute astronaut cube
 * "Astra" with helmet antenna: drags "星球咖啡", "太空猫咪 (台词加上去 · 齐活了!)",
 * cranks "线条动感：拉满!", and launches into a deep-space finale ("GPT-4 Astra · 完美搞定!").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const INK = '#1E2A4A';

const AstraMascot: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      zIndex: 25,
    }}
  >
    <svg width={96} height={110} viewBox="-48 -58 96 110">
      {/* Antenna */}
      <line x1={0} y1={-32} x2={0} y2={-48} stroke="#60A5FA" strokeWidth={4} />
      <circle cx={0} cy={-50} r={6} fill="#38BDF8" />
      {/* Space helmet */}
      <rect x={-32} y={-32} width={64} height={54} rx={20} fill="#3B82F6" stroke="#1E3A8A" strokeWidth={4} />
      {/* Visor */}
      <rect x={-22} y={-20} width={44} height={30} rx={12} fill="#0F172A" />
      <circle cx={-9} cy={-5} r={4} fill="#7DD3FC" />
      <circle cx={9} cy={-5} r={4} fill="#7DD3FC" />
      {/* Mini body */}
      <rect x={-20} y={20} width={40} height={24} rx={10} fill="#60A5FA" stroke="#1E3A8A" strokeWidth={3.5} />
    </svg>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const sec = Math.floor(f / 60);
  const rem = Math.floor((f % 60) / 2);
  const tc = `00:00:${String(sec).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;

  const isFinale = f >= 1420;
  const playheadX = interpolate(f, [40, 1410], [160, 1760], CLAMP);

  const stage =
    f < 480 ? 'coffee' : f < 980 ? 'cat' : 'kinetic';

  const finaleSpring = spring({frame: Math.max(0, f - 1430), fps, config: {damping: 13, stiffness: 120}});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isFinale ? '#1B2340' : '#DCE4F2',
        fontFamily: FONT,
        color: INK,
        overflow: 'hidden',
      }}
    >
      {!isFinale ? (
        <>
          {/* Top Bar */}
          <div
            style={{
              height: 66,
              backgroundColor: '#253256',
              color: '#F8FAFC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 28px',
            }}
          >
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800}}>✦ GPT-4 Astra Studio</div>
            <div style={{fontFamily: MONO, fontSize: 22, backgroundColor: '#11182C', padding: '5px 20px', borderRadius: 10}}>
              {tc}
            </div>
            <div style={{padding: '6px 22px', borderRadius: 10, backgroundColor: '#38BDF8', color: '#0F172A', fontWeight: 900, fontSize: 19}}>
              导出
            </div>
          </div>

          {/* 3-Column Cosmic Editor */}
          <div style={{display: 'flex', height: 674, borderBottom: `3px solid ${INK}`}}>
            {/* Left Media Bin */}
            <div style={{width: 420, backgroundColor: '#E8EEF8', borderRight: `3px solid ${INK}`, padding: 24, boxSizing: 'border-box'}}>
              <div style={{display: 'flex', gap: 10, marginBottom: 20}}>
                {['素材', '转场', '文字'].map((t, i) => (
                  <div key={t} style={{flex: 1, textAlign: 'center', padding: '8px 0', borderRadius: 10, border: `2px solid ${INK}`, backgroundColor: i === 0 ? '#93C5FD' : '#FFF', fontWeight: 800}}>
                    {t}
                  </div>
                ))}
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
                {['☕ 星球咖啡', '🐱 太空猫咪', '🪐 土星环', '✨ 线条动感'].map((lbl) => (
                  <div
                    key={lbl}
                    style={{
                      height: 112,
                      borderRadius: 14,
                      backgroundColor: '#FFFFFF',
                      border: `2.5px solid ${INK}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      fontWeight: 800,
                    }}
                  >
                    {lbl}
                  </div>
                ))}
              </div>
            </div>

            {/* Center Deep-Space Preview */}
            <div
              style={{
                flex: 1,
                background: 'radial-gradient(circle at 50% 50%, #24335A 0%, #151E38 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {/* Decorative planet rings in background */}
              <div style={{position: 'absolute', left: 95, top: 145, width: 70, height: 70, borderRadius: '50%', border: '2px solid rgba(147,197,253,0.35)'}} />
              <div style={{position: 'absolute', right: 110, bottom: 165, width: 96, height: 96, borderRadius: '50%', border: '2px solid rgba(147,197,253,0.35)'}} />

              <div
                style={{
                  width: 340,
                  height: 580,
                  borderRadius: 38,
                  border: '5px solid #93C5FD',
                  backgroundColor: '#111830',
                  boxShadow: '0 22px 60px rgba(0, 0, 0, 0.55)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#F8FAFC',
                  position: 'relative',
                }}
              >
                {stage === 'coffee' && (
                  <>
                    <div style={{fontSize: 116}}>☕</div>
                    <div style={{fontSize: 26, fontWeight: 800, marginTop: 18, color: '#BAE6FD'}}>灵感充能中</div>
                  </>
                )}
                {stage === 'cat' && (
                  <>
                    <div style={{fontSize: 116}}>🐱</div>
                    <div style={{fontSize: 26, fontWeight: 800, marginTop: 16, color: '#93C5FD'}}>台词加上去 · 齐活了!</div>
                  </>
                )}
                {stage === 'kinetic' && (
                  <>
                    <AstraMascot x={170} y={240 + Math.sin(f * 0.2) * 14} scale={1.45} />
                    <div style={{marginTop: 180, fontSize: 28, fontWeight: 900, color: '#7DD3FC'}}>
                      线条动感：拉满!
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right Cosmic Sliders */}
            <div style={{width: 420, backgroundColor: '#E8EEF8', borderLeft: `3px solid ${INK}`, padding: 24, boxSizing: 'border-box'}}>
              <div style={{fontSize: 24, fontWeight: 900, marginBottom: 22}}>调整 ✦</div>
              {[
                {label: '闪光', pct: 85},
                {label: '线条动感', pct: f > 980 ? 100 : 48},
                {label: '冲击缩放', pct: 68},
                {label: '速度', pct: 74},
              ].map((s) => (
                <div key={s.label} style={{marginBottom: 26}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 800, marginBottom: 8}}>
                    <span>{s.label}</span>
                    <span style={{fontFamily: MONO}}>{s.pct}%</span>
                  </div>
                  <div style={{height: 14, borderRadius: 7, border: `2px solid ${INK}`, backgroundColor: '#FFF', overflow: 'hidden'}}>
                    <div style={{width: `${s.pct}%`, height: '100%', backgroundColor: '#3B82F6'}} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Timeline */}
          <div style={{height: 340, backgroundColor: '#D6E0F0', padding: '26px 48px', boxSizing: 'border-box', position: 'relative'}}>
            {[
              {bg: '#3B82F6', col: '#FFF', txt: 'V · 星球咖啡 -> 太空猫咪 -> 宇航舞台'},
              {bg: '#93C5FD', col: INK, txt: 'T · 线条动感拉满 / 字幕轨'},
              {bg: '#E2E8F0', col: INK, txt: '♫ Cosmic_LoFi_Orbit.wav'},
            ].map((r, i) => (
              <div
                key={i}
                style={{
                  height: 66,
                  marginBottom: 18,
                  borderRadius: 14,
                  border: `2.5px solid ${INK}`,
                  backgroundColor: r.bg,
                  color: r.col,
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 24,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                {r.txt}
              </div>
            ))}
            <div style={{position: 'absolute', left: playheadX, top: 0, bottom: 0, width: 5, backgroundColor: '#EF4444'}} />
            <AstraMascot x={Math.min(1760, Math.max(160, playheadX))} y={118} scale={1.1} />
          </div>
        </>
      ) : (
        /* Deep Space Finale */
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 55% 50%, #2B3B6B 0%, #151C36 65%, #0D1224 100%)',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 110,
            color: '#FFFFFF',
          }}
        >
          <div style={{transform: `scale(${finaleSpring.toFixed(3)})`}}>
            <div style={{fontSize: 26, color: '#93C5FD', letterSpacing: 2}}>30 秒，把灵感送进宇宙</div>
            <div style={{fontSize: 96, fontWeight: 900, marginTop: 12}}>GPT-4 Astra</div>
            <div style={{fontSize: 30, color: '#BAE6FD', marginTop: 20}}>@gpt4astra · 太空剪辑引擎</div>
          </div>

          <div
            style={{
              width: 390,
              height: 690,
              borderRadius: 46,
              border: '6px solid #60A5FA',
              background: 'linear-gradient(180deg, #1E293B 0%, #312E81 62%, #0F172A 100%)',
              boxShadow: '0 0 80px rgba(59, 130, 246, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              position: 'relative',
            }}
          >
            <div style={{fontSize: 126}}>🪐</div>
            <div style={{fontSize: 64, fontWeight: 900, color: '#7DD3FC', textAlign: 'center', lineHeight: 1.1}}>
              完美
              <br />
              搞定!
            </div>
            <AstraMascot x={340} y={620} scale={1.5} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
