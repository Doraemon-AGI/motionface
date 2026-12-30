import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 小克 30 秒剪完一条片 · 手绘剪辑软件小剧场 · Remotion 复刻
 * 1920×1080 / 30fps / 900 frames (30.0s)
 *
 * Crisp 1080p full-HD edition of the hand-drawn video-editor comedy starring orange
 * mascot "小克 (Claude Opus)": builds a 4-clip viral edit on the cream-paper timeline
 * ("城市夜景", "拉面 · 真香!", "柴犬 · 前方高能预警", "霓虹舞台"), triggers a comical
 * saturation redline ("爆表!" -> "大亮了") fixed with Ctrl+Z ("已修正"), and delivers
 * the crisp final showcase "30 秒剪完，Opus 4.6".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const INK = '#1F242D';
const PAPER = '#F7F4EB';

const ClaudeMascot: React.FC<{x: number; y: number; scale?: number; shades?: boolean; panic?: boolean}> = ({
  x,
  y,
  scale = 1,
  shades = false,
  panic = false,
}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${scale})`, zIndex: 25}}>
    <svg width={92} height={96} viewBox="-46 -48 92 96">
      <path d={panic ? 'M -28 -6 L -40 -28 M 28 -6 L 40 -28' : 'M -28 2 L -38 -10 M 28 2 L 38 -10'} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M -12 24 L -14 38 M 12 24 L 14 38" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <rect x={-28} y={-24} width={56} height={50} rx={12} fill="#E67A55" stroke={INK} strokeWidth={4} />
      {shades ? (
        <>
          <rect x={-20} y={-11} width={17} height={11} rx={3} fill={INK} />
          <rect x={3} y={-11} width={17} height={11} rx={3} fill={INK} />
        </>
      ) : (
        <>
          <circle cx={-10} cy={-4} r={4} fill={INK} />
          <circle cx={10} cy={-4} r={4} fill={INK} />
        </>
      )}
      <path d={panic ? 'M -8 12 Q 0 4 8 12' : 'M -8 8 Q 0 15 8 8'} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    </svg>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const sec = Math.floor(f / 30);
  const rem = f % 30;
  const tc = `00:00:${String(sec).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;

  const isFinale = f >= 785;
  const isOver = f >= 540 && f < 635;
  const isUndo = f >= 505 && f < 545;
  const playheadX = interpolate(f, [20, 780], [140, 1780], CLAMP);

  const stage =
    f < 210 ? 'night' : f < 365 ? 'ramen' : f < 540 ? 'shiba' : 'disco';

  return (
    <AbsoluteFill style={{backgroundColor: PAPER, fontFamily: FONT, color: INK, overflow: 'hidden'}}>
      {!isFinale ? (
        <>
          {/* Top NLE Window Chrome */}
          <div style={{height: 68, borderBottom: `3.5px solid ${INK}`, backgroundColor: '#EFECE0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px'}}>
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800}}>小克剪辑剧场_30s_成片.mp4</div>
            <div style={{backgroundColor: INK, color: '#FFF', padding: '6px 22px', borderRadius: 10, fontFamily: MONO, fontSize: 22, fontWeight: 700}}>{tc}</div>
            <div style={{padding: '7px 24px', borderRadius: 10, border: `3px solid ${INK}`, backgroundColor: '#86EFAC', fontSize: 20, fontWeight: 900}}>
              {f > 700 ? '导出中 99%' : '导出'}
            </div>
          </div>

          {/* 3-Column Workspace */}
          <div style={{display: 'flex', height: 672, borderBottom: `3.5px solid ${INK}`}}>
            <div style={{width: 440, borderRight: `3.5px solid ${INK}`, padding: 26, boxSizing: 'border-box', backgroundColor: '#F3F0E6'}}>
              <div style={{display: 'flex', gap: 10, marginBottom: 22}}>
                {['素材', '转场', '文字'].map((t, i) => (
                  <div key={t} style={{flex: 1, textAlign: 'center', padding: '9px 0', borderRadius: 10, border: `2.5px solid ${INK}`, backgroundColor: i === 0 ? '#FED7AA' : '#FFF', fontWeight: 800, fontSize: 18}}>
                    {t}
                  </div>
                ))}
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
                <div style={{border: `3px solid ${INK}`, borderRadius: 14, padding: 18, backgroundColor: '#FEF08A', fontSize: 24, fontWeight: 900}}>前方高能预警</div>
                <div style={{border: `3px solid ${INK}`, borderRadius: 14, padding: 18, backgroundColor: '#FED7AA', fontSize: 24, fontWeight: 900}}>好耶 ~ 真香!</div>
                <div style={{border: `3px solid ${INK}`, borderRadius: 14, padding: 18, backgroundColor: '#1E293B', color: '#FFF', fontSize: 24, fontWeight: 900}}>霓虹 NEON</div>
              </div>
            </div>

            <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', backgroundColor: '#FBF9F2'}}>
              <div
                style={{
                  width: 344,
                  height: 594,
                  borderRadius: 42,
                  border: `6px solid ${INK}`,
                  boxShadow: '10px 12px 0px #1F242D',
                  backgroundColor: stage === 'night' ? '#1E293B' : stage === 'disco' ? '#312E81' : '#FFF7ED',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {stage === 'night' && <><div style={{fontSize: 96}}>🌃</div><div style={{color: '#FDE047', fontSize: 30, fontWeight: 900, marginTop: 14}}>城市夜景</div></>}
                {stage === 'ramen' && <><div style={{fontSize: 104}}>🍜</div><div style={{fontSize: 30, fontWeight: 900, marginTop: 14}}>拉面 · 真香!</div></>}
                {stage === 'shiba' && (
                  <>
                    <div style={{fontSize: 112}}>🐕</div>
                    <div style={{fontSize: 28, fontWeight: 900, color: '#EA580C', marginTop: 12}}>前方高能预警</div>
                    <div style={{marginTop: 18, padding: '8px 22px', border: '3px solid #16A34A', borderRadius: 10, color: '#16A34A', fontSize: 26, fontWeight: 900}}>已修正</div>
                  </>
                )}
                {stage === 'disco' && (
                  <>
                    <div style={{position: 'absolute', inset: 0, background: isOver ? 'radial-gradient(circle, #EF4444 0%, #4C1D95 78%)' : 'linear-gradient(180deg, #1E1B4B 0%, #6D28D9 62%, #0F172A 100%)'}} />
                    <ClaudeMascot x={172} y={295 + Math.sin(f * 0.42) * 16} scale={1.72} shades panic={isOver} />
                    <div style={{position: 'relative', zIndex: 5, marginTop: 220, padding: '10px 26px', borderRadius: 12, backgroundColor: '#FDE047', border: `3px solid ${INK}`, fontSize: 28, fontWeight: 900}}>
                      {isOver ? '大亮了!!' : '卡点到位!'}
                    </div>
                  </>
                )}
              </div>

              {isUndo && (
                <div style={{position: 'absolute', left: 76, bottom: 44, padding: '14px 30px', borderRadius: 14, border: `4px solid ${INK}`, backgroundColor: '#FFF', boxShadow: '6px 6px 0px #1F242D', fontFamily: MONO, fontSize: 34, fontWeight: 900}}>
                  Ctrl+Z
                </div>
              )}
            </div>

            <div style={{width: 440, borderLeft: `3.5px solid ${INK}`, padding: 26, boxSizing: 'border-box', backgroundColor: '#F3F0E6'}}>
              <div style={{fontSize: 26, fontWeight: 900, marginBottom: 24}}>调整 ✦</div>
              {[
                {label: '闪光', val: '70%', pct: 70, col: '#FBBF24'},
                {label: '饱和度', val: isOver ? '爆表!' : '110%', pct: isOver ? 100 : 74, col: isOver ? '#EF4444' : '#34D399'},
                {label: '缩放冲击', val: '40%', pct: 40, col: '#60A5FA'},
                {label: '速度', val: '1.0x', pct: 50, col: '#A78BFA'},
              ].map((s) => (
                <div key={s.label} style={{marginBottom: 26}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 800, marginBottom: 8}}>
                    <span>{s.label}</span>
                    <span style={{color: s.val === '爆表!' ? '#DC2626' : INK, fontFamily: MONO}}>{s.val}</span>
                  </div>
                  <div style={{height: 16, borderRadius: 8, border: `2.5px solid ${INK}`, backgroundColor: '#FFF', overflow: 'hidden'}}>
                    <div style={{width: `${s.pct}%`, height: '100%', backgroundColor: s.col}} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Timeline */}
          <div style={{height: 340, backgroundColor: '#EFECE0', padding: '24px 48px', boxSizing: 'border-box', position: 'relative'}}>
            {[
              {bg: '#FED7AA', txt: 'V · 城市夜景 -> 拉面 -> 柴犬高能 -> 霓虹迪斯科'},
              {bg: '#FEF08A', txt: 'T · 真香! / 前方高能预警 / 卡点'},
              {bg: '#CBD5E1', txt: '♫ Opus_Upbeat_126bpm.wav'},
            ].map((t, i) => (
              <div key={i} style={{height: 68, marginBottom: 18, borderRadius: 14, border: `3px solid ${INK}`, backgroundColor: t.bg, display: 'flex', alignItems: 'center', paddingLeft: 24, fontSize: 24, fontWeight: 800}}>
                {t.txt}
              </div>
            ))}
            <div style={{position: 'absolute', left: playheadX, top: 0, bottom: 0, width: 5, backgroundColor: '#EA580C'}} />
            <ClaudeMascot x={Math.min(1760, Math.max(160, playheadX))} y={120} scale={1.12} panic={isOver} />
          </div>
        </>
      ) : (
        <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 110}}>
          <div
            style={{
              width: 580,
              border: `5px solid ${INK}`,
              borderRadius: 28,
              backgroundColor: '#FFFFFF',
              boxShadow: '14px 14px 0px #1F242D',
              padding: 48,
              transform: `scale(${spring({frame: f - 785, fps, config: {damping: 13, stiffness: 130}}).toFixed(3)})`,
            }}
          >
            <div style={{fontSize: 38, fontWeight: 800, color: '#64748B'}}>30 秒剪完，</div>
            <div style={{fontSize: 96, fontWeight: 900, color: '#EA580C', marginTop: 12}}>Opus 4.6</div>
          </div>
          <div
            style={{
              width: 390,
              height: 690,
              borderRadius: 46,
              border: `6px solid ${INK}`,
              boxShadow: '14px 14px 0px #1F242D',
              background: 'linear-gradient(180deg, #1E1B4B 0%, #7C3AED 65%, #0F172A 100%)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ClaudeMascot x={195} y={360 + Math.sin(f * 0.35) * 14} scale={2.1} shades />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
