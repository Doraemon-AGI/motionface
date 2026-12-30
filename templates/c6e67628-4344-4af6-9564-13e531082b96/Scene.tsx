import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * codex模仿claude使用6.3模型 (Codex 小紫 30 秒终端修片小剧场)
 * 1920×1080 / 30fps / 900 frames (30.0s)
 *
 * Hand-drawn cream-paper (#F6F4EC) neo-brutalist NLE comedy starring purple cube mascot "Codex":
 * Builds tracks on a 3-lane timeline ("星空终端", "代码清单", "吐司猫终端", "霓虹迪斯科"),
 * accidentally cranks "错误高亮" to "爆表!", hits Ctrl+Z to recover ("已修复"), and exports
 * the final celebration card "30 秒修好，Codex".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const INK = '#1F242D';
const PAPER = '#F6F4EC';

const PurpleCodex: React.FC<{x: number; y: number; scale?: number; shades?: boolean; panic?: boolean}> = ({
  x,
  y,
  scale = 1,
  shades = false,
  panic = false,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      zIndex: 25,
    }}
  >
    <svg width={88} height={92} viewBox="-44 -46 88 92">
      <path d={panic ? 'M -28 -6 L -40 -28 M 28 -6 L 40 -28' : 'M -28 2 L -38 14 M 28 2 L 38 -10'} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M -12 24 L -14 38 M 12 24 L 14 38" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <rect x={-28} y={-24} width={56} height={50} rx={12} fill="#8B5CF6" stroke={INK} strokeWidth={4} />
      {shades ? (
        <>
          <rect x={-20} y={-11} width={17} height={12} rx={3} fill={INK} />
          <rect x={3} y={-11} width={17} height={12} rx={3} fill={INK} />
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

  const isFinale = f >= 790;
  const isOverload = f >= 540 && f < 635;
  const isUndo = f >= 510 && f < 545;
  const playheadX = interpolate(f, [20, 785], [140, 1780], CLAMP);

  const errPct = isOverload ? 100 : f >= 635 ? 18 : 24;
  const stage =
    f < 210 ? 'night' : f < 390 ? 'toast' : f < 540 ? 'fix' : 'disco';

  return (
    <AbsoluteFill style={{backgroundColor: PAPER, fontFamily: FONT, color: INK, overflow: 'hidden'}}>
      {!isFinale ? (
        <>
          {/* Top NLE Window Chrome */}
          <div
            style={{
              height: 68,
              borderBottom: `3.5px solid ${INK}`,
              backgroundColor: '#EFECE0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 28px',
            }}
          >
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800}}>Codex_终端修片_6.3.mp4</div>
            <div style={{backgroundColor: INK, color: '#FFF', padding: '6px 22px', borderRadius: 10, fontFamily: MONO, fontSize: 22, fontWeight: 700}}>
              {tc}
            </div>
            <div style={{padding: '7px 22px', borderRadius: 10, border: `3px solid ${INK}`, backgroundColor: f > 710 ? '#86EFAC' : '#C4B5FD', fontSize: 20, fontWeight: 900}}>
              {f > 710 ? '导出中 99%' : '生成体检报告'}
            </div>
          </div>

          {/* Middle 3-Pane Studio */}
          <div style={{display: 'flex', height: 672, borderBottom: `3.5px solid ${INK}`}}>
            {/* Left Media Bin */}
            <div style={{width: 440, borderRight: `3.5px solid ${INK}`, padding: 24, boxSizing: 'border-box', backgroundColor: '#F3F0E6'}}>
              <div style={{display: 'flex', gap: 10, marginBottom: 20}}>
                {['素材', '转场', '文字'].map((t, i) => (
                  <div key={t} style={{flex: 1, textAlign: 'center', padding: '8px 0', borderRadius: 10, border: `2.5px solid ${INK}`, backgroundColor: i === 0 ? '#DDD6FE' : '#FFF', fontWeight: 800}}>
                    {t}
                  </div>
                ))}
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                <div style={{border: `3px solid ${INK}`, borderRadius: 14, padding: 18, backgroundColor: '#FEF08A', fontSize: 24, fontWeight: 900}}>
                  PR 清理已完成
                </div>
                <div style={{border: `3px solid ${INK}`, borderRadius: 14, padding: 18, backgroundColor: '#DCFCE7', fontSize: 24, fontWeight: 900}}>
                  回归全过 ~
                </div>
                <div style={{border: `3px solid ${INK}`, borderRadius: 14, padding: 18, backgroundColor: '#3B2866', color: '#FFF', fontSize: 24, fontWeight: 900}}>
                  霓虹终端
                </div>
              </div>
            </div>

            {/* Center Smartphone Preview */}
            <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', backgroundColor: '#FBF9F2'}}>
              <div
                style={{
                  width: 340,
                  height: 590,
                  borderRadius: 40,
                  border: `6px solid ${INK}`,
                  boxShadow: '10px 12px 0px #1F242D',
                  overflow: 'hidden',
                  backgroundColor: stage === 'night' ? '#1E1B3A' : stage === 'toast' ? '#FEF9EC' : '#2E1065',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {stage === 'night' && (
                  <div style={{textAlign: 'center', color: '#E9D5FF'}}>
                    <div style={{fontSize: 82}}>🌙</div>
                    <div style={{fontSize: 28, fontWeight: 900, marginTop: 18}}>深夜修 Bug</div>
                  </div>
                )}
                {(stage === 'toast' || stage === 'fix') && (
                  <div style={{textAlign: 'center'}}>
                    <div style={{fontSize: 108}}>🍞</div>
                    <div style={{fontSize: 26, fontWeight: 900, marginTop: 12, color: INK}}>Codex 自动重排</div>
                    {stage === 'fix' && (
                      <div style={{marginTop: 18, padding: '8px 20px', border: '3px solid #16A34A', borderRadius: 10, color: '#16A34A', fontSize: 26, fontWeight: 900, transform: 'rotate(-8deg)'}}>
                        已修好!
                      </div>
                    )}
                  </div>
                )}
                {stage === 'disco' && (
                  <>
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: isOverload
                          ? 'radial-gradient(circle, #F43F5E 0%, #4C1D95 75%)'
                          : 'linear-gradient(180deg, #1E1B4B 0%, #6D28D9 60%, #0F172A 100%)',
                      }}
                    />
                    <PurpleCodex x={170} y={290 + Math.sin(f * 0.4) * 16} scale={1.7} shades panic={isOverload} />
                    <div style={{position: 'relative', zIndex: 5, marginTop: 220, padding: '10px 26px', borderRadius: 12, border: `3px solid ${INK}`, backgroundColor: '#FDE047', fontSize: 26, fontWeight: 900}}>
                      {isOverload ? '高亮爆表!!' : '丝滑收工!'}
                    </div>
                  </>
                )}
              </div>

              {isUndo && (
                <div
                  style={{
                    position: 'absolute',
                    left: 80,
                    bottom: 42,
                    padding: '14px 28px',
                    borderRadius: 14,
                    border: `4px solid ${INK}`,
                    backgroundColor: '#FFFFFF',
                    boxShadow: '6px 6px 0px #1F242D',
                    fontFamily: MONO,
                    fontSize: 34,
                    fontWeight: 900,
                  }}
                >
                  Ctrl+Z
                </div>
              )}
            </div>

            {/* Right Debug Inspector */}
            <div style={{width: 440, borderLeft: `3.5px solid ${INK}`, padding: 26, boxSizing: 'border-box', backgroundColor: '#F3F0E6'}}>
              <div style={{fontSize: 26, fontWeight: 900, marginBottom: 24}}>调试预览 ✦</div>
              {[
                {label: '闪光', val: '70%', pct: 70, col: '#A78BFA'},
                {label: '错误高亮', val: isOverload ? '爆表!' : `${errPct}%`, pct: errPct, col: isOverload ? '#EF4444' : '#34D399'},
                {label: '缩放冲击', val: '60%', pct: 60, col: '#FBBF24'},
                {label: '播放速度', val: '1.0x', pct: 50, col: '#60A5FA'},
              ].map((row) => (
                <div key={row.label} style={{marginBottom: 26}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 800, marginBottom: 8}}>
                    <span>{row.label}</span>
                    <span style={{color: row.val === '爆表!' ? '#DC2626' : INK, fontFamily: MONO}}>{row.val}</span>
                  </div>
                  <div style={{height: 16, borderRadius: 8, border: `2.5px solid ${INK}`, backgroundColor: '#FFF', overflow: 'hidden'}}>
                    <div style={{width: `${row.pct}%`, height: '100%', backgroundColor: row.col}} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Timeline */}
          <div style={{height: 340, backgroundColor: '#EFECE0', padding: '24px 48px', boxSizing: 'border-box', position: 'relative'}}>
            {[
              {bg: '#DDD6FE', txt: 'Codex · 终端修片轨道 01'},
              {bg: '#FDE047', txt: 'T · 字幕卡点 / Ctrl+Z 修正'},
              {bg: '#BAE6FD', txt: '♫ Synth_Beat_124bpm.wav'},
            ].map((tr, i) => (
              <div
                key={i}
                style={{
                  height: 68,
                  marginBottom: 18,
                  borderRadius: 14,
                  border: `3px solid ${INK}`,
                  backgroundColor: tr.bg,
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 24,
                  fontSize: 24,
                  fontWeight: 800,
                }}
              >
                {tr.txt}
              </div>
            ))}
            <div style={{position: 'absolute', left: playheadX, top: 0, bottom: 0, width: 5, backgroundColor: '#A855F7'}} />
            <PurpleCodex x={Math.min(1760, Math.max(160, playheadX))} y={120} scale={1.1} panic={isOverload} />
          </div>
        </>
      ) : (
        /* Finale Celebration Card */
        <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 110}}>
          <div
            style={{
              width: 580,
              border: `5px solid ${INK}`,
              borderRadius: 28,
              backgroundColor: '#FFFFFF',
              boxShadow: '14px 14px 0px #1F242D',
              padding: 48,
              transform: `scale(${spring({frame: f - 790, fps, config: {damping: 13, stiffness: 130}}).toFixed(3)})`,
            }}
          >
            <div style={{fontSize: 38, fontWeight: 800, color: '#64748B'}}>30 秒修好，</div>
            <div style={{fontSize: 98, fontWeight: 900, color: '#7C3AED', marginTop: 12}}>Codex</div>
          </div>

          <div
            style={{
              width: 390,
              height: 690,
              borderRadius: 46,
              border: `6px solid ${INK}`,
              boxShadow: '14px 14px 0px #1F242D',
              background: 'linear-gradient(180deg, #1E1B4B 0%, #6D28D9 65%, #0F172A 100%)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <PurpleCodex x={195} y={360 + Math.sin(f * 0.35) * 14} scale={2.1} shades />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
