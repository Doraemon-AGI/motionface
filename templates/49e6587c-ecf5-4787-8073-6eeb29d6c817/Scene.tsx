import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 口播动效组件四合一：弹幕/字幕条/进度/点赞 (koubo-motion-components)
 * 1920×1080 / 30fps / 750 frames (25.0s)
 *
 * Deep slate-navy showcase (#070B12) demonstrating four modular talking-head motion
 * components:
 * 1 (0..180): DanmakuFly — frosted white danmaku pills gliding smoothly across screen.
 * 2 (180..350): NumberRoll — golden rolling counter climbing to "23.6 万 · 本期播放量".
 * 3 (350..570): PipelineFlow & Checklist — "口播切入 -> 素材收集 -> AI 分析 -> 成片输出"
 *   ("流程跑通 ✓"), transitioning to vertical 3-stage stack ("写稿 / 配音 / 剪辑") with
 *   a hand-drawn crimson circle highlighting production checklist tracks.
 * 4 (570..750): Open-source outro card "koubo-motion-components · MIT".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const DANMAKU = [
  {txt: '这个转场太丝滑了!', y: 240, start: 8, dur: 110},
  {txt: '动效好有感觉', y: 380, start: 26, dur: 118},
  {txt: 'Remotion + Motion', y: 310, start: 54, dur: 108},
  {txt: '组件直接搬进我的片子', y: 500, start: 42, dur: 120},
  {txt: '口播效率直接拉满', y: 630, start: 68, dur: 108},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const a1 = f < 185;
  const a2 = f >= 185 && f < 355;
  const a3 = f >= 355 && f < 465;
  const a4 = f >= 465 && f < 595;
  const a5 = f >= 595;

  // NumberRoll counter (frames 190..315)
  const rollVal = interpolate(f, [192, 310], [0, 23.6], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  // Red hand-drawn circle draw progress in a4
  const circleDraw = interpolate(f, [505, 555], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  const outroIn = interpolate(f, [600, 632], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 42%, #0D1420 0%, #070B12 64%, #04060A 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#F1F5F9',
      }}
    >
      {/* ================= 1: DANMAKU FLY ================= */}
      {a1 && (
        <AbsoluteFill>
          <div
            style={{
              position: 'absolute',
              top: 76,
              width: '100%',
              textAlign: 'center',
              fontFamily: MONO,
              fontSize: 32,
              fontWeight: 700,
              color: '#93C5FD',
              letterSpacing: 2,
            }}
          >
            DanmakuFly · 弹幕飞入
          </div>

          {DANMAKU.map((d, idx) => {
            const p = interpolate(f, [d.start, d.start + d.dur], [0, 1], CLAMP);
            if (f < d.start || f > d.start + d.dur) return null;
            const x = interpolate(p, [0, 1], [2020, -480]);
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: x,
                  top: d.y,
                  padding: '16px 34px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(241, 245, 249, 0.94)',
                  color: '#0F172A',
                  fontSize: 34,
                  fontWeight: 800,
                  boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
                  whiteSpace: 'nowrap',
                }}
              >
                {d.txt}
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= 2: NUMBER ROLL ================= */}
      {a2 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              position: 'absolute',
              top: 76,
              fontFamily: MONO,
              fontSize: 32,
              fontWeight: 700,
              color: '#93C5FD',
              letterSpacing: 2,
            }}
          >
            NumberRoll · 数字滚动
          </div>

          <div style={{textAlign: 'center'}}>
            <div
              style={{
                fontSize: 186,
                fontWeight: 900,
                color: '#FBBF24',
                letterSpacing: 4,
                fontVariantNumeric: 'tabular-nums',
                textShadow: '0 0 42px rgba(251, 191, 36, 0.35)',
              }}
            >
              {rollVal.toFixed(1)} 万
            </div>
            <div style={{fontSize: 34, color: '#94A3B8', marginTop: 14, letterSpacing: 4}}>
              本期播放量
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 3: HORIZONTAL PIPELINE FLOW ================= */}
      {a3 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 58}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            {[
              {txt: '口播切入', col: '#38BDF8'},
              {txt: '素材收集', col: '#60A5FA'},
              {txt: 'AI 分析', col: '#FBBF24'},
              {txt: '成片输出', col: '#34D399'},
            ].map((node, i) => {
              const sp = spring({frame: Math.max(0, f - (358 + i * 14)), fps, config: {damping: 13, stiffness: 150}});
              return (
                <React.Fragment key={node.txt}>
                  <div
                    style={{
                      padding: '26px 46px',
                      borderRadius: 18,
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      border: `2.5px solid ${node.col}`,
                      boxShadow: `0 0 28px ${node.col}33`,
                      fontSize: 36,
                      fontWeight: 800,
                      color: '#F8FAFC',
                      transform: `scale(${sp.toFixed(3)})`,
                    }}
                  >
                    {node.txt}
                  </div>
                  {i < 3 && (
                    <span style={{fontSize: 34, color: '#64748B', opacity: sp}}>→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div
            style={{
              fontSize: 42,
              fontWeight: 800,
              color: '#34D399',
              letterSpacing: 3,
              opacity: interpolate(f, [415, 435], [0, 1], CLAMP),
            }}
          >
            流程跑通 ✓
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 4: 3-STAGE STACK + CHECKLIST WITH RED CIRCLE ================= */}
      {a4 && (
        <AbsoluteFill
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 110,
          }}
        >
          {/* Left Vertical Flow Stack */}
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
            {[
              {txt: '写稿', col: '#38BDF8'},
              {txt: '配音', col: '#FBBF24'},
              {txt: '剪辑', col: '#34D399'},
            ].map((item, i) => (
              <React.Fragment key={item.txt}>
                <div
                  style={{
                    width: 440,
                    height: 116,
                    borderRadius: 18,
                    backgroundColor: 'rgba(15, 23, 42, 0.92)',
                    border: `3px solid ${item.col}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 44,
                    fontWeight: 800,
                    letterSpacing: 8,
                  }}
                >
                  {item.txt}
                </div>
                {i < 2 && <div style={{fontSize: 30, color: '#64748B'}}>↓</div>}
              </React.Fragment>
            ))}
          </div>

          {/* Right Track Checklist + Hand-drawn Crimson Circle */}
          <div
            style={{
              width: 460,
              borderRadius: 22,
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              border: '2px solid #334155',
              padding: '38px 44px',
              boxSizing: 'border-box',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {['标题文案', '封面图', '字幕轨', '配音轨', 'BGM'].map((row, idx) => (
              <div key={row} style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 30, fontWeight: 600, color: '#CBD5E1'}}>
                <span
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 6,
                    border: '2.5px solid #60A5FA',
                    backgroundColor: idx < 3 ? '#3B82F6' : 'transparent',
                    display: 'inline-block',
                  }}
                />
                <span>{row}</span>
              </div>
            ))}

            {/* Expressive Red Hand-Drawn Circle Annotation */}
            <svg
              width={480}
              height={420}
              viewBox="0 0 480 420"
              style={{position: 'absolute', left: -10, top: -10, pointerEvents: 'none'}}
            >
              <path
                d="M 110 72 C 260 22, 420 96, 404 224 C 388 352, 160 395, 76 290 C 12 208, 66 86, 212 64"
                fill="none"
                stroke="#EF4444"
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray={1250}
                strokeDashoffset={1250 * (1 - circleDraw)}
              />
            </svg>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 5: OPEN-SOURCE OUTRO ================= */}
      {a5 && (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            opacity: outroIn,
            transform: `translateY(${((1 - outroIn) * 24).toFixed(1)}px)`,
          }}
        >
          <div style={{textAlign: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 78, fontWeight: 900, letterSpacing: -1, color: '#FFFFFF'}}>
              koubo-motion-components
            </div>
            <div style={{fontSize: 28, color: '#60A5FA', marginTop: 28, letterSpacing: 1.5}}>
              口播动效组件包 · MIT · github.com/charlygame/koubo-motion-components
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
