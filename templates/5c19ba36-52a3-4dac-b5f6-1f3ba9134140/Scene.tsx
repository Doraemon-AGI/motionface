import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * gemini-neon-remotion剪辑动效
 * 1080×1080 / 30fps / 420 frames (14.0s)
 *
 * Neo-brutalist cream-paper (#F6F4EC) video-editor illustration with crisp 3px dark-ink
 * outlines: pencil sketches the NLE workspace, a cheerful blue cube mascot builds clips on
 * the multi-track timeline while the center smartphone preview runs "XHigh 深度推理" ->
 * "冗余思考中..." -> "1,000,000 Tokens" -> neon disco "XHigh!强推理!" -> final celebration
 * showcase "14 秒极速搞定，Gemini 4 Neon · 拿捏了!".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const INK = '#1F242D';
const PAPER = '#F6F4EC';

const BlueMascot: React.FC<{x: number; y: number; scale?: number; shades?: boolean; cheer?: boolean}> = ({
  x,
  y,
  scale = 1,
  shades = false,
  cheer = false,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      width: 72,
      height: 76,
      zIndex: 25,
    }}
  >
    <svg width={72} height={76} viewBox="-36 -38 72 76">
      {/* Arms */}
      <path
        d={cheer ? 'M -24 -4 L -34 -24 M 24 -4 L 34 -24' : 'M -24 2 L -33 10 M 24 2 L 33 -8'}
        stroke={INK}
        strokeWidth={4}
        strokeLinecap="round"
      />
      {/* Legs */}
      <path d="M -10 20 L -12 32 M 10 20 L 12 32" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {/* Square body */}
      <rect x={-24} y={-22} width={48} height={44} rx={10} fill="#62A8F5" stroke={INK} strokeWidth={3.5} />
      {shades ? (
        <>
          <rect x={-18} y={-10} width={16} height={11} rx={3} fill={INK} />
          <rect x={2} y={-10} width={16} height={11} rx={3} fill={INK} />
          <line x1={-2} y1={-5} x2={2} y2={-5} stroke={INK} strokeWidth={3} />
        </>
      ) : (
        <>
          <circle cx={-9} cy={-4} r={3.5} fill={INK} />
          <circle cx={9} cy={-4} r={3.5} fill={INK} />
        </>
      )}
      <path d="M -7 7 Q 0 14 7 7" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </svg>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Phase 1 (0..42): Sketching editor frame
  // Phase 2 (42..155): NLE workspace active (Deep Thinking -> Redundant thinking)
  // Phase 3 (155..258): 1M Tokens & XHigh badges + sliders adjust
  // Phase 4 (258..348): Neon disco stage & beat markers on timeline
  // Phase 5 (348..420): Final 2-column hero card ("14 秒极速搞定, Gemini 4 Neon" + "拿捏了!")
  const sketchP = interpolate(f, [0, 34], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const uiIn = interpolate(f, [34, 48], [0, 1], CLAMP);
  const finaleIn = interpolate(f, [348, 366], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  const sec = Math.floor(f / 30);
  const remF = f % 30;
  const timecode = `00:00:${String(sec).padStart(2, '0')}:${String(remF).padStart(2, '0')}`;

  const tokenSlider = interpolate(f, [175, 235], [75, 28], CLAMP);
  const neonSlider = interpolate(f, [225, 290], [28, 96], CLAMP);
  const playheadX = interpolate(f, [42, 346], [90, 960], CLAMP);

  const stageMode =
    f < 102 ? 'spark' : f < 156 ? 'think' : f < 224 ? 'tokens' : f < 348 ? 'disco' : 'done';

  const finaleSpring = spring({
    frame: Math.max(0, f - 352),
    fps,
    config: {damping: 13, stiffness: 135},
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER,
        fontFamily: FONT,
        color: INK,
        overflow: 'hidden',
      }}
    >
      {/* ================= MAIN NLE WORKSPACE (0..364) ================= */}
      {finaleIn < 0.99 && (
        <AbsoluteFill style={{opacity: 1 - finaleIn}}>
          {/* Top bar */}
          <div
            style={{
              height: 62,
              borderBottom: `3px solid ${INK}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 22px',
              backgroundColor: '#EFECE0',
              opacity: sketchP,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#F87171', border: `2px solid ${INK}`}} />
              <span style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FBBF24', border: `2px solid ${INK}`}} />
              <span style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#34D399', border: `2px solid ${INK}`}} />
              <span style={{marginLeft: 10, fontSize: 18, fontWeight: 700, fontFamily: MONO}}>
                Gemini_Neon_宣传片_v4.mp4
              </span>
            </div>
            <div
              style={{
                backgroundColor: INK,
                color: '#F8FAFC',
                padding: '6px 16px',
                borderRadius: 8,
                fontFamily: MONO,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {timecode}
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span
                style={{
                  border: `2px solid ${INK}`,
                  borderRadius: 8,
                  padding: '4px 10px',
                  fontSize: 14,
                  fontFamily: MONO,
                  backgroundColor: '#FFFFFF',
                }}
              >
                1080×1080
              </span>
              <span
                style={{
                  border: `2.5px solid ${INK}`,
                  borderRadius: 10,
                  padding: '5px 16px',
                  fontSize: 16,
                  fontWeight: 800,
                  backgroundColor: f > 315 ? '#6EE7B7' : '#60A5FA',
                }}
              >
                {f > 315 ? '完成 ✓' : '导出'}
              </span>
            </div>
          </div>

          {/* Middle 3-Column Area */}
          <div
            style={{
              display: 'flex',
              height: 678,
              borderBottom: `3px solid ${INK}`,
              opacity: uiIn,
            }}
          >
            {/* Left Media Bin */}
            <div
              style={{
                width: 274,
                borderRight: `3px solid ${INK}`,
                padding: 18,
                boxSizing: 'border-box',
                backgroundColor: '#F3F0E6',
              }}
            >
              <div style={{display: 'flex', gap: 8, marginBottom: 16}}>
                {['素材', '特效', '字幕'].map((tab, i) => (
                  <div
                    key={tab}
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      padding: '6px 0',
                      borderRadius: 8,
                      border: `2px solid ${INK}`,
                      backgroundColor: i === 0 ? '#FDE047' : '#FFFFFF',
                      fontSize: 15,
                      fontWeight: 700,
                    }}
                  >
                    {tab}
                  </div>
                ))}
              </div>
              {/* Asset grid or badges */}
              {f < 160 ? (
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
                  {['星光素材.mp4', '霓虹网格.mov', '1M上下文.doc', 'Neon底鼓.mp4'].map((name, i) => (
                    <div
                      key={name}
                      style={{
                        border: `2.5px solid ${INK}`,
                        borderRadius: 12,
                        backgroundColor: '#FFFFFF',
                        padding: 8,
                      }}
                    >
                      <div
                        style={{
                          height: 82,
                          borderRadius: 8,
                          background:
                            i % 2 === 0
                              ? 'linear-gradient(135deg, #253478 0%, #6D5CE7 100%)'
                              : 'linear-gradient(135deg, #1E293B 0%, #38BDF8 100%)',
                          marginBottom: 6,
                        }}
                      />
                      <div style={{fontSize: 11, fontWeight: 700, fontFamily: MONO, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>
                        {name}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 10}}>
                  <div
                    style={{
                      border: `2.5px solid ${INK}`,
                      borderRadius: 12,
                      padding: '14px 12px',
                      backgroundColor: '#FEF08A',
                      fontSize: 20,
                      fontWeight: 900,
                      textAlign: 'center',
                    }}
                  >
                    XHigh 强推理!
                  </div>
                  <div
                    style={{
                      border: `2.5px solid ${INK}`,
                      borderRadius: 12,
                      padding: '14px 12px',
                      backgroundColor: '#DCFCE7',
                      fontSize: 19,
                      fontWeight: 800,
                      textAlign: 'center',
                      color: '#0F766E',
                    }}
                  >
                    省 60% Token
                  </div>
                  <div
                    style={{
                      border: `2.5px solid ${INK}`,
                      borderRadius: 12,
                      padding: '16px 12px',
                      backgroundColor: '#1E293B',
                      color: '#F8FAFC',
                      fontSize: 20,
                      fontWeight: 900,
                      textAlign: 'center',
                      letterSpacing: 1,
                    }}
                  >
                    GEMINI NEON
                  </div>
                </div>
              )}
            </div>

            {/* Center Phone Preview Stage */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                backgroundColor: '#FBF9F2',
              }}
            >
              <div
                style={{
                  width: 344,
                  height: 590,
                  borderRadius: 36,
                  border: `5px solid ${INK}`,
                  backgroundColor: '#19223B',
                  boxShadow: '8px 10px 0px #1F242D',
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Dynamic notch */}
                <div
                  style={{
                    position: 'absolute',
                    top: 12,
                    width: 82,
                    height: 16,
                    borderRadius: 10,
                    backgroundColor: '#0F172A',
                    zIndex: 10,
                  }}
                />

                {stageMode === 'spark' && (
                  <div style={{textAlign: 'center', padding: 24}}>
                    <svg width={170} height={170} viewBox="-85 -85 170 170">
                      <path
                        d="M 0 -72 Q 8 -8 72 0 Q 8 8 0 72 Q -8 8 -72 0 Q -8 -8 0 -72 Z"
                        fill="#7DD3FC"
                        stroke="#FFFFFF"
                        strokeWidth={4}
                        transform={`scale(${(0.88 + Math.sin(f * 0.25) * 0.14).toFixed(3)})`}
                      />
                    </svg>
                    <div
                      style={{
                        marginTop: 28,
                        backgroundColor: '#3B82F6',
                        border: `2.5px solid #FFFFFF`,
                        borderRadius: 12,
                        padding: '10px 22px',
                        color: '#FFFFFF',
                        fontSize: 22,
                        fontWeight: 800,
                      }}
                    >
                      XHigh 深度推理
                    </div>
                  </div>
                )}

                {stageMode === 'think' && (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      backgroundColor: '#1C1E22',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: 210,
                        height: 210,
                        border: '3px dashed #94A3B8',
                        borderRadius: 20,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#E2E8F0',
                        fontSize: 24,
                        fontWeight: 700,
                      }}
                    >
                      冗余思考中...
                    </div>
                  </div>
                )}

                {stageMode === 'tokens' && (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      backgroundColor: '#FDFBF4',
                      padding: 26,
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 18,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#86EFAC',
                        border: `3px solid ${INK}`,
                        borderRadius: 14,
                        padding: '10px 20px',
                        fontSize: 22,
                        fontWeight: 900,
                        fontFamily: MONO,
                      }}
                    >
                      1,000,000 Tokens
                    </div>
                    <div
                      style={{
                        width: '100%',
                        border: `3px solid ${INK}`,
                        borderRadius: 18,
                        backgroundColor: '#FEF9C3',
                        padding: 20,
                        textAlign: 'center',
                        fontSize: 26,
                        fontWeight: 900,
                      }}
                    >
                      Gemini 4 · Neon
                      <div style={{fontSize: 16, fontWeight: 700, marginTop: 8, color: '#0F766E'}}>
                        上下文直出不掉帧
                      </div>
                    </div>
                  </div>
                )}

                {stageMode === 'disco' && (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(180deg, #1E1B4B 0%, #4C1D95 52%, #0F172A 100%)',
                      position: 'relative',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {/* Retro neon grid floor */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        width: '100%',
                        height: 210,
                        background:
                          'repeating-linear-gradient(90deg, rgba(244,114,182,0.35) 0 2px, transparent 2px 34px), repeating-linear-gradient(0deg, rgba(56,189,248,0.35) 0 2px, transparent 2px 26px)',
                      }}
                    />
                    <BlueMascot
                      x={172}
                      y={270 + Math.sin(f * 0.45) * 14}
                      scale={1.45}
                      shades
                      cheer
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 112,
                        backgroundColor: '#FDE047',
                        border: `3px solid ${INK}`,
                        borderRadius: 12,
                        padding: '8px 20px',
                        fontSize: 24,
                        fontWeight: 900,
                        transform: `rotate(${Math.sin(f * 0.4) * 4}deg)`,
                      }}
                    >
                      XHigh!强推理!
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Inspector Sliders */}
            <div
              style={{
                width: 266,
                borderLeft: `3px solid ${INK}`,
                padding: 18,
                boxSizing: 'border-box',
                backgroundColor: '#F3F0E6',
              }}
            >
              <div style={{fontSize: 20, fontWeight: 900, marginBottom: 18}}>调参 ✦</div>
              {[
                {label: '推理深度', val: 'XHigh', pct: 95, col: '#60A5FA'},
                {label: '代码准确', val: '99%', pct: 98, col: '#34D399'},
                {label: 'Token 消耗', val: f > 180 ? '-60%' : '100%', pct: tokenSlider, col: '#FBBF24'},
                {label: '霓虹亮度', val: `${Math.round(neonSlider)}%`, pct: neonSlider, col: '#F472B6'},
              ].map((s) => (
                <div key={s.label} style={{marginBottom: 22}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, marginBottom: 8}}>
                    <span>{s.label}</span>
                    <span style={{fontFamily: MONO}}>{s.val}</span>
                  </div>
                  <div
                    style={{
                      height: 14,
                      borderRadius: 8,
                      border: `2px solid ${INK}`,
                      backgroundColor: '#FFFFFF',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${s.pct}%`,
                        height: '100%',
                        backgroundColor: s.col,
                        borderRight: `2px solid ${INK}`,
                      }}
                    />
                  </div>
                </div>
              ))}
              <div
                style={{
                  marginTop: 26,
                  border: `2.5px solid ${INK}`,
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  padding: 12,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                ✦ Gemini 4 · Neon
                <div style={{fontSize: 12, color: '#64748B', marginTop: 4}}>Remotion 实时渲染引擎</div>
              </div>
            </div>
          </div>

          {/* Bottom Multi-Track Timeline */}
          <div
            style={{
              height: 340,
              backgroundColor: '#EFECE0',
              padding: '16px 24px',
              boxSizing: 'border-box',
              position: 'relative',
              opacity: uiIn,
            }}
          >
            {/* Ruler */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: MONO,
                fontSize: 13,
                color: '#64748B',
                marginBottom: 14,
                paddingLeft: 48,
              }}
            >
              {['0:00', '0:02', '0:04', '0:06', '0:08', '0:10', '0:12', '0:14'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            {/* Tracks */}
            {[
              {id: 'T', blocks: [{l: 60, w: 220, bg: '#FDE047', txt: 'XHigh 强推理'}, {l: 340, w: 260, bg: '#BBF7D0', txt: '省 60% Token'}, {l: 650, w: 260, bg: '#FDE047', txt: '卡点爆发!'}]},
              {id: 'V', blocks: [{l: 30, w: 310, bg: '#93C5FD', txt: 'Scene_01_Spark.tsx'}, {l: 356, w: 290, bg: '#C4B5FD', txt: 'Scene_02_1M.tsx'}, {l: 660, w: 280, bg: '#F9A8D4', txt: 'Scene_03_Disco.tsx'}]},
              {id: 'A', blocks: [{l: 30, w: 910, bg: '#CBD5E1', txt: '♫ Neon_Synthwave_128bpm.wav'}]},
            ].map((tr) => (
              <div key={tr.id} style={{display: 'flex', alignItems: 'center', marginBottom: 14, height: 64}}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 8,
                    border: `2.5px solid ${INK}`,
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    marginRight: 14,
                  }}
                >
                  {tr.id}
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 54,
                    borderRadius: 12,
                    border: `2px dashed #94A3B8`,
                    position: 'relative',
                    backgroundColor: 'rgba(255,255,255,0.55)',
                  }}
                >
                  {tr.blocks.map((b, i) => (
                    <div
                      key={i}
                      style={{
                        position: 'absolute',
                        left: b.l,
                        top: 5,
                        width: b.w,
                        height: 42,
                        borderRadius: 9,
                        border: `2.5px solid ${INK}`,
                        backgroundColor: b.bg,
                        display: 'flex',
                        alignItems: 'center',
                        paddingLeft: 12,
                        fontSize: 15,
                        fontWeight: 800,
                        boxSizing: 'border-box',
                      }}
                    >
                      {b.txt}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Playhead line */}
            <div
              style={{
                position: 'absolute',
                left: playheadX,
                top: 12,
                bottom: 12,
                width: 4,
                backgroundColor: '#EF4444',
                zIndex: 18,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -4,
                  left: -8,
                  width: 20,
                  height: 16,
                  borderRadius: 4,
                  backgroundColor: '#EF4444',
                  border: `2px solid ${INK}`,
                }}
              />
            </div>

            {/* Mascot hopping along timeline */}
            <BlueMascot
              x={Math.min(940, Math.max(120, playheadX))}
              y={108 + Math.abs(Math.sin(f * 0.28)) * -24}
              scale={1.05}
              cheer={f > 250}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ================= FINALE HERO CARD (348..420) ================= */}
      {finaleIn > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: PAPER,
            opacity: finaleIn,
            padding: 58,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 40,
          }}
        >
          {/* Left Copy Note Card */}
          <div
            style={{
              flex: 1,
              transform: `scale(${(0.86 + finaleSpring * 0.14).toFixed(3)})`,
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            <div
              style={{
                border: `4px solid ${INK}`,
                borderRadius: 24,
                backgroundColor: '#FFFFFF',
                boxShadow: '10px 10px 0px #1F242D',
                padding: '34px 32px',
              }}
            >
              <div style={{fontSize: 28, fontWeight: 700, color: '#475569', marginBottom: 10}}>
                14 秒极速搞定，
              </div>
              <div style={{fontSize: 64, fontWeight: 900, lineHeight: 1.08, color: '#2563EB'}}>
                Gemini 4
                <br />
                Neon
              </div>
              <div style={{marginTop: 22, fontSize: 18, color: '#64748B', fontFamily: MONO}}>
                — 小蓝 收工 ✦
              </div>
            </div>

            {[
              {bg: '#DBEAFE', txt: '✦ XHigh 深度推理'},
              {bg: '#FEF08A', txt: '</> Agentic 代码重构'},
              {bg: '#DCFCE7', txt: '▤ 1M 上下文 · 省 60% Token'},
            ].map((pill) => (
              <div
                key={pill.txt}
                style={{
                  border: `3px solid ${INK}`,
                  borderRadius: 14,
                  backgroundColor: pill.bg,
                  boxShadow: '6px 6px 0px #1F242D',
                  padding: '14px 20px',
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                {pill.txt}
              </div>
            ))}
          </div>

          {/* Right Finale Phone */}
          <div
            style={{
              width: 410,
              height: 760,
              borderRadius: 42,
              border: `6px solid ${INK}`,
              background: 'linear-gradient(180deg, #1E1B4B 0%, #4338CA 56%, #0F172A 100%)',
              boxShadow: '12px 12px 0px #1F242D',
              position: 'relative',
              overflow: 'hidden',
              transform: `scale(${(0.84 + finaleSpring * 0.16).toFixed(3)})`,
            }}
          >
            {/* Fireworks */}
            {[
              {x: 90, y: 150, c: '#FDE047'},
              {x: 320, y: 190, c: '#F472B6'},
              {x: 210, y: 110, c: '#38BDF8'},
            ].map((fw, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: fw.x,
                  top: fw.y,
                  width: 84,
                  height: 84,
                  borderRadius: '50%',
                  border: `4px dashed ${fw.c}`,
                  transform: `translate(-50%, -50%) scale(${(0.8 + Math.sin(f * 0.25 + i) * 0.25).toFixed(2)})`,
                  opacity: 0.9,
                }}
              />
            ))}
            <div
              style={{
                position: 'absolute',
                top: 210,
                width: '100%',
                textAlign: 'center',
                fontSize: 78,
                fontWeight: 900,
                color: '#FDE047',
                textShadow: '6px 6px 0px #DC2626',
              }}
            >
              拿捏了!
            </div>
            <BlueMascot x={205} y={490 + Math.sin(f * 0.35) * 10} scale={2.05} shades cheer />
            <div
              style={{
                position: 'absolute',
                bottom: 58,
                width: '100%',
                textAlign: 'center',
                color: '#93C5FD',
                fontSize: 22,
                fontWeight: 800,
                fontFamily: MONO,
              }}
            >
              @Gemini 4 · Neon
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
