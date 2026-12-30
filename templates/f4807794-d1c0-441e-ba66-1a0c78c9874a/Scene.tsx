import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 剪纸风·九宫档案与收入两极
 * 960×540 / 30fps / 1068 frames (35.6s)
 *
 * Tactile craft-paper documentary on warm wooden desk (#5C3D24):
 * 1 (0..260): Kraft folders open into a 3×3 pinned bulletin board ("观众群征集" — 9 real
 *   AI monetization cases from ¥500/mo to ¥30,000/mo).
 * 2 (260..390): Dark cutaway studio shot ("把案例放在一起看").
 * 3 (390..750): Pinned craft chart "哑铃结构 · 月收入自述" rising into polarized bars
 *   ("≤1千 · 897元基线" vs "月入1万+").
 * 4 (750..870): Dark cutaway question ("需求背后究竟是谁").
 * 5 (870..1068): Three Polaroid case profiles ("AI 案例档案": 工地老师 / 内容创作者 / PPT 卖家).
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const PAPER = '#F2EAD9';
const INK = '#2B2016';

const CASES = [
  {tag: '视频剪辑', title: '视频制作', val: '500–1,000 元/月'},
  {tag: '咨询顾问', title: '施工方案', val: '约 1,200 元/月'},
  {tag: '内容交付', title: '短剧与配图', val: '累计 17 次交付'},
  {tag: '素材交易', title: 'AI 素材包', val: '累计收入 125 元'},
  {tag: '流程改造', title: '企业自动化', val: '月入 30,000 元+'},
  {tag: '产品记录', title: '聊天小助手', val: '累计 7 万次使用'},
  {tag: '专业外包', title: '建筑顾问', val: '单月约 3 万元'},
  {tag: '工具变现', title: 'AI 选股', val: '累计收益 9.4 元'},
  {tag: '设计接单', title: '作品集制作', val: '1,000–5,000 元/月'},
];

const BARS = [
  {label: '≤1千', h: 175, col: '#D6A44B'},
  {label: '1千–5千', h: 168, col: '#D6A44B'},
  {label: '5千–1万', h: 24, col: '#B5893D'},
  {label: '1万–3万', h: 98, col: '#D6A44B'},
  {label: '≥3万', h: 102, col: '#D6A44B'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const s1 = f < 275;
  const s2 = f >= 275 && f < 395;
  const s3 = f >= 395 && f < 755;
  const s4 = f >= 755 && f < 865;
  const s5 = f >= 865;

  const barGrow = interpolate(f, [450, 560], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const tag1In = interpolate(f, [560, 595], [0, 1], CLAMP);
  const tag2In = interpolate(f, [635, 670], [0, 1], CLAMP);

  return (
    <AbsoluteFill
      style={{
        background:
          s2 || s4
            ? 'radial-gradient(circle at 50% 45%, #1A2830 0%, #0A1014 100%)'
            : 'radial-gradient(circle at 50% 42%, #755032 0%, #563820 62%, #3A2413 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: INK,
      }}
    >
      {/* ================= 1: 观众群征集 3×3 案例墙 ================= */}
      {s1 && (
        <AbsoluteFill style={{padding: '28px 54px', boxSizing: 'border-box'}}>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: PAPER,
              padding: '6px 22px',
              borderRadius: 4,
              fontSize: 18,
              fontWeight: 900,
              boxShadow: '0 4px 10px rgba(0,0,0,0.35)',
              transform: 'rotate(-2deg)',
              marginBottom: 18,
            }}
          >
            📌 观众群征集
          </div>

          {f < 88 ? (
            /* Three Kraft File Envelopes opening */
            <div style={{display: 'flex', justifyContent: 'center', gap: 32, marginTop: 48}}>
              {[0, 1, 2].map((k) => (
                <div
                  key={k}
                  style={{
                    width: 220,
                    height: 300,
                    backgroundColor: '#C59A63',
                    border: '2px solid #8C6438',
                    borderRadius: 8,
                    boxShadow: '0 14px 30px rgba(0,0,0,0.45)',
                    transform: `rotate(${(k - 1) * 4}deg)`,
                    padding: 20,
                    boxSizing: 'border-box',
                  }}
                >
                  <div style={{height: 10, width: '65%', backgroundColor: '#9C7343', marginBottom: 12, borderRadius: 4}} />
                  <div style={{height: 10, width: '85%', backgroundColor: '#AD824F', borderRadius: 4}} />
                </div>
              ))}
            </div>
          ) : (
            /* 3×3 Pinned Case Cards */
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, marginTop: 6}}>
              {CASES.map((c, idx) => {
                const sp = spring({frame: Math.max(0, f - (88 + idx * 8)), fps, config: {damping: 14, stiffness: 155}});
                return (
                  <div
                    key={c.title}
                    style={{
                      backgroundColor: PAPER,
                      borderRadius: 6,
                      padding: '14px 18px',
                      boxShadow: '0 10px 22px rgba(0,0,0,0.42)',
                      transform: `scale(${sp.toFixed(3)}) rotate(${idx % 2 === 0 ? -1.4 : 1.2}deg)`,
                      position: 'relative',
                    }}
                  >
                    <div style={{position: 'absolute', left: '50%', top: -6, width: 12, height: 12, borderRadius: '50%', backgroundColor: '#C8372D', transform: 'translateX(-50%)'}} />
                    <div style={{fontSize: 11, color: '#8A7358', fontWeight: 700}}>{c.tag}</div>
                    <div style={{fontSize: 22, fontWeight: 900, marginTop: 4}}>{c.title}</div>
                    <div style={{fontSize: 14, fontWeight: 700, color: '#7D5422', marginTop: 6}}>{c.val}</div>
                  </div>
                );
              })}
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= 2 & 4: DARK CUTAWAY NARRATOR ================= */}
      {(s2 || s4) && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', color: '#F1F5F9'}}>
          <div style={{position: 'absolute', left: 36, top: 28, fontSize: 13, color: '#64748B'}}>口播插帧</div>
          <div style={{fontSize: 96, marginBottom: 24}}>🧑‍💻</div>
          <div style={{fontSize: 32, fontWeight: 800, letterSpacing: 2}}>
            {s2 ? '把案例放在一起看' : '需求背后究竟是谁'}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 3: 哑铃结构 · 月收入自述 ================= */}
      {s3 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              width: 820,
              height: 410,
              backgroundColor: PAPER,
              borderRadius: 8,
              boxShadow: '0 22px 48px rgba(0,0,0,0.48)',
              padding: '26px 46px 32px',
              boxSizing: 'border-box',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Header Tape "哑铃结构" */}
            <div style={{textAlign: 'center'}}>
              <div style={{display: 'inline-block', backgroundColor: '#E5DEC9', padding: '4px 20px', fontSize: 24, fontWeight: 900}}>
                哑铃结构
              </div>
              <div style={{fontSize: 15, color: '#7A6852', marginTop: 6, fontWeight: 700}}>月收入自述</div>
            </div>

            {/* Callout Badges */}
            {tag1In > 0.05 && (
              <div
                style={{
                  position: 'absolute',
                  left: 58,
                  top: 88,
                  padding: '6px 14px',
                  backgroundColor: '#FDE8D8',
                  border: '2px solid #C84B31',
                  borderRadius: 6,
                  color: '#B53820',
                  fontSize: 16,
                  fontWeight: 900,
                  transform: 'rotate(-4deg)',
                  opacity: tag1In,
                }}
              >
                897 元 · 基线
              </div>
            )}
            {tag2In > 0.05 && (
              <div
                style={{
                  position: 'absolute',
                  right: 112,
                  top: 118,
                  padding: '6px 16px',
                  backgroundColor: '#FEF0D5',
                  border: '2px solid #C98624',
                  borderRadius: 6,
                  color: '#9C5E0C',
                  fontSize: 16,
                  fontWeight: 900,
                  transform: 'rotate(3deg)',
                  opacity: tag2In,
                }}
              >
                月入 1 万+
              </div>
            )}

            {/* Polarized Dumbbell Bar Chart */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                height: 220,
                borderLeft: '2px solid #9A8870',
                borderBottom: '2px solid #9A8870',
                padding: '0 24px',
              }}
            >
              {BARS.map((b) => (
                <div key={b.label} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
                  <div
                    style={{
                      width: 82,
                      height: b.h * barGrow,
                      backgroundColor: b.col,
                      borderRadius: '4px 4px 0 0',
                      boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.35)',
                    }}
                  />
                  <div style={{fontSize: 14, fontWeight: 700, color: '#5A4A38'}}>{b.label}</div>
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 5: AI 案例档案 (3 PERSONAS) ================= */}
      {s5 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 24}}>
          <div style={{backgroundColor: PAPER, padding: '8px 28px', borderRadius: 6, fontSize: 24, fontWeight: 900, boxShadow: '0 6px 16px rgba(0,0,0,0.35)'}}>
            AI 案例档案
          </div>
          <div style={{display: 'flex', gap: 36}}>
            {[
              {role: '工地老师', desc: 'AI 辅助日常工作', icon: '👷', rot: -3},
              {role: '内容创作者', desc: 'AI 辅助内容制作', icon: '🎬', rot: 1},
              {role: 'PPT 卖家', desc: 'AI 辅助接单出图', icon: '📊', rot: 3},
            ].map((p, idx) => {
              const sp = spring({frame: Math.max(0, f - (875 + idx * 14)), fps, config: {damping: 13, stiffness: 140}});
              return (
                <div
                  key={p.role}
                  style={{
                    width: 224,
                    height: 318,
                    backgroundColor: PAPER,
                    borderRadius: 8,
                    padding: 16,
                    boxSizing: 'border-box',
                    boxShadow: '0 18px 36px rgba(0,0,0,0.48)',
                    transform: `rotate(${p.rot}deg) scale(${sp.toFixed(3)})`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div style={{alignSelf: 'flex-start', fontSize: 16, fontWeight: 900, color: '#6E5236'}}>{p.role}</div>
                  <div style={{width: '100%', height: 196, borderRadius: 6, backgroundColor: '#DFD6C2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 84}}>
                    {p.icon}
                  </div>
                  <div style={{fontSize: 17, fontWeight: 800}}>{p.desc}</div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
