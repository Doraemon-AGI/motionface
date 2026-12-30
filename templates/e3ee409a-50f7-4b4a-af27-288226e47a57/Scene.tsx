import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * claude_剪视频过程motion (小克 30 秒剪片小剧场 · 720p)
 * 1280×720 / 30fps / 900 frames (30.0s)
 *
 * Warm cream-paper hand-drawn video-editor comedy starring orange mascot "小克 (Opus)":
 * Assembles clips ("城市夜景", "拉面 · 真香!", "柴犬 · 前方高能预警"), hits saturation
 * redline ("爆表!") and slams Ctrl+Z ("已修正"), then wraps with a "30 秒剪完，Opus"
 * celebration card and disco stage.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const INK = '#1F242D';
const PAPER = '#F7F4EB';

const OrangeClaude: React.FC<{x: number; y: number; scale?: number; shades?: boolean}> = ({
  x,
  y,
  scale = 1,
  shades = false,
}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${scale})`, zIndex: 25}}>
    <svg width={70} height={74} viewBox="-35 -37 70 74">
      <path d="M -22 2 L -30 -10 M 22 2 L 30 -10" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M -10 18 L -11 30 M 10 18 L 11 30" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <rect x={-22} y={-20} width={44} height={40} rx={9} fill="#E77B56" stroke={INK} strokeWidth={3.5} />
      {shades ? (
        <>
          <rect x={-16} y={-9} width={14} height={9} rx={2} fill={INK} />
          <rect x={2} y={-9} width={14} height={9} rx={2} fill={INK} />
        </>
      ) : (
        <>
          <circle cx={-8} cy={-4} r={3} fill={INK} />
          <circle cx={8} cy={-4} r={3} fill={INK} />
        </>
      )}
      <path d="M -6 6 Q 0 12 6 6" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
    </svg>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const sec = Math.floor(f / 30);
  const rem = f % 30;
  const tc = `00:00:${String(sec).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;

  const isFinale = f >= 780;
  const isRedline = f >= 540 && f < 635;
  const isUndo = f >= 505 && f < 545;
  const playheadX = interpolate(f, [20, 775], [95, 1185], CLAMP);

  const stage =
    f < 210 ? 'city' : f < 360 ? 'ramen' : f < 540 ? 'shiba' : 'disco';

  return (
    <AbsoluteFill style={{backgroundColor: PAPER, fontFamily: FONT, color: INK, overflow: 'hidden'}}>
      {!isFinale ? (
        <>
          {/* Top Bar */}
          <div style={{height: 46, borderBottom: `3px solid ${INK}`, backgroundColor: '#EFECE0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px'}}>
            <div style={{fontFamily: MONO, fontSize: 15, fontWeight: 800}}>小克剪视频_Opus.mp4</div>
            <div style={{backgroundColor: INK, color: '#FFF', padding: '3px 14px', borderRadius: 7, fontFamily: MONO, fontSize: 15}}>{tc}</div>
            <div style={{padding: '4px 14px', borderRadius: 8, border: `2px solid ${INK}`, backgroundColor: '#86EFAC', fontSize: 14, fontWeight: 900}}>
              {f > 700 ? '导出中 99%' : '导出'}
            </div>
          </div>

          {/* 3 Columns */}
          <div style={{display: 'flex', height: 446, borderBottom: `3px solid ${INK}`}}>
            <div style={{width: 280, borderRight: `3px solid ${INK}`, padding: 16, boxSizing: 'border-box', backgroundColor: '#F3F0E6'}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                <div style={{border: `2.5px solid ${INK}`, borderRadius: 10, padding: 12, backgroundColor: '#FEF08A', fontSize: 16, fontWeight: 900}}>前方高能预警</div>
                <div style={{border: `2.5px solid ${INK}`, borderRadius: 10, padding: 12, backgroundColor: '#FED7AA', fontSize: 16, fontWeight: 900}}>好耶 ~ 真香!</div>
                <div style={{border: `2.5px solid ${INK}`, borderRadius: 10, padding: 12, backgroundColor: '#1E293B', color: '#FFF', fontSize: 16, fontWeight: 900}}>霓虹 NEON</div>
              </div>
            </div>

            <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', backgroundColor: '#FBF9F2'}}>
              <div
                style={{
                  width: 224,
                  height: 392,
                  borderRadius: 28,
                  border: `4.5px solid ${INK}`,
                  boxShadow: '7px 8px 0px #1F242D',
                  backgroundColor: stage === 'city' ? '#1E293B' : stage === 'disco' ? '#312E81' : '#FFF7ED',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {stage === 'city' && <><div style={{fontSize: 64}}>🌃</div><div style={{color: '#FDE047', fontWeight: 900, marginTop: 10}}>城市夜幕</div></>}
                {stage === 'ramen' && <><div style={{fontSize: 68}}>🍜</div><div style={{fontWeight: 900, marginTop: 10}}>拉面 · 真香!</div></>}
                {stage === 'shiba' && (
                  <>
                    <div style={{fontSize: 72}}>🐕</div>
                    <div style={{fontWeight: 900, color: '#EA580C', marginTop: 8}}>前方高能预警</div>
                    <div style={{marginTop: 10, padding: '4px 12px', border: '2px solid #16A34A', borderRadius: 8, color: '#16A34A', fontWeight: 900}}>已修正</div>
                  </>
                )}
                {stage === 'disco' && (
                  <>
                    <div style={{position: 'absolute', inset: 0, background: isRedline ? 'radial-gradient(circle, #EF4444 0%, #4C1D95 80%)' : 'linear-gradient(180deg, #1E1B4B 0%, #6D28D9 65%, #0F172A 100%)'}} />
                    <OrangeClaude x={112} y={195 + Math.sin(f * 0.4) * 12} scale={1.35} shades />
                    <div style={{position: 'relative', zIndex: 5, marginTop: 150, padding: '6px 14px', borderRadius: 8, backgroundColor: '#FDE047', border: `2px solid ${INK}`, fontWeight: 900}}>
                      {isRedline ? '饱和度爆表!' : '卡点完成!'}
                    </div>
                  </>
                )}
              </div>

              {isUndo && (
                <div style={{position: 'absolute', left: 50, bottom: 26, padding: '10px 20px', borderRadius: 10, border: `3px solid ${INK}`, backgroundColor: '#FFF', boxShadow: '4px 4px 0px #1F242D', fontFamily: MONO, fontSize: 24, fontWeight: 900}}>
                  Ctrl+Z
                </div>
              )}
            </div>

            <div style={{width: 280, borderLeft: `3px solid ${INK}`, padding: 16, boxSizing: 'border-box', backgroundColor: '#F3F0E6'}}>
              <div style={{fontSize: 18, fontWeight: 900, marginBottom: 14}}>调整 ✦</div>
              {[
                {label: '闪光', val: '70%', pct: 70, col: '#FBBF24'},
                {label: '饱和度', val: isRedline ? '爆表!' : '110%', pct: isRedline ? 100 : 72, col: isRedline ? '#EF4444' : '#34D399'},
                {label: '缩放冲击', val: '40%', pct: 40, col: '#60A5FA'},
              ].map((s) => (
                <div key={s.label} style={{marginBottom: 18}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 800, marginBottom: 6}}>
                    <span>{s.label}</span>
                    <span style={{color: s.val === '爆表!' ? '#DC2626' : INK}}>{s.val}</span>
                  </div>
                  <div style={{height: 12, borderRadius: 6, border: `2px solid ${INK}`, backgroundColor: '#FFF', overflow: 'hidden'}}>
                    <div style={{width: `${s.pct}%`, height: '100%', backgroundColor: s.col}} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Timeline */}
          <div style={{height: 228, backgroundColor: '#EFECE0', padding: '16px 32px', boxSizing: 'border-box', position: 'relative'}}>
            {[
              {bg: '#FED7AA', txt: 'V · 城市夜景 -> 拉面 -> 柴犬 -> 霓虹迪斯科'},
              {bg: '#FEF08A', txt: 'T · 真香! / 前方高能预警 / 卡点'},
              {bg: '#CBD5E1', txt: '♫ BGM_Opus_Upbeat.wav'},
            ].map((t, i) => (
              <div key={i} style={{height: 46, marginBottom: 12, borderRadius: 10, border: `2.5px solid ${INK}`, backgroundColor: t.bg, display: 'flex', alignItems: 'center', paddingLeft: 16, fontSize: 15, fontWeight: 800}}>
                {t.txt}
              </div>
            ))}
            <div style={{position: 'absolute', left: playheadX, top: 0, bottom: 0, width: 4, backgroundColor: '#EA580C'}} />
            <OrangeClaude x={Math.min(1180, Math.max(100, playheadX))} y={80} scale={0.95} />
          </div>
        </>
      ) : (
        <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 76}}>
          <div
            style={{
              width: 390,
              border: `4px solid ${INK}`,
              borderRadius: 20,
              backgroundColor: '#FFF',
              boxShadow: '10px 10px 0px #1F242D',
              padding: 34,
              transform: `scale(${spring({frame: f - 780, fps, config: {damping: 13, stiffness: 130}}).toFixed(3)})`,
            }}
          >
            <div style={{fontSize: 26, fontWeight: 800, color: '#64748B'}}>30 秒剪完，</div>
            <div style={{fontSize: 72, fontWeight: 900, color: '#EA580C', marginTop: 8}}>Opus</div>
          </div>
          <div
            style={{
              width: 260,
              height: 460,
              borderRadius: 32,
              border: `5px solid ${INK}`,
              boxShadow: '10px 10px 0px #1F242D',
              background: 'linear-gradient(180deg, #1E1B4B 0%, #7C3AED 65%, #0F172A 100%)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <OrangeClaude x={130} y={240 + Math.sin(f * 0.35) * 10} scale={1.7} shades />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
