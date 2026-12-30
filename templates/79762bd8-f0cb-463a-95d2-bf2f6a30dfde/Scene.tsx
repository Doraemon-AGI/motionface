import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 剪纸风·需求纸卡与六步交付
 * 960×540 / 30fps / 1212 frames (40.4s)
 *
 * Tactile craft-paper storytelling on warm corkboard desk (#5A3B22):
 * 1 (0..380): "课余接单" desk freelancer + three pinned white advantage strips
 *   ("01 本地直接可用", "02 中文口语理解", "03 日常额度够用", "AI 辅助工作").
 * 2 (380..790): Freelancer vs. client requirement contrast — structured requirement brief
 *   ("✓ 新品发布") vs vague one-liner ("✗ 需求太模糊").
 * 3 (790..1212): "从下单，到交付" — six numbered stamped workflow cards pinned cleanly:
 *   01 付款下单 -> 02 确认需求格式 -> 03 生成初稿 -> 04 客户批注反馈 -> 05 小幅调整 -> 06 成品交付.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const PAPER = '#F2EAD9';
const INK = '#2B2016';

const DELIVERY_STEPS = [
  {num: '01', title: '付款下单', sub: '订单成立', stamp: '已确认'},
  {num: '02', title: '确认需求格式', sub: '内容 / 用途 / 风格', stamp: '已确认'},
  {num: '03', title: '生成初稿', sub: '初稿 · 大纲', stamp: '已确认'},
  {num: '04', title: '客户批注反馈', sub: '定位修改点', stamp: '已确认'},
  {num: '05', title: '小幅调整', sub: '细节 · 排版', stamp: '已确认'},
  {num: '06', title: '成品交付', sub: '客户验收', stamp: '已交付'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const a1 = f < 395;
  const a2 = f >= 395 && f < 800;
  const a3 = f >= 800;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 42%, #744E30 0%, #55371E 64%, #382312 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: INK,
      }}
    >
      {/* ================= ACT 1: 课余接单 + 三条核心优势 ================= */}
      {a1 && (
        <AbsoluteFill style={{padding: '32px 54px', boxSizing: 'border-box'}}>
          <div style={{display: 'inline-block', backgroundColor: PAPER, padding: '6px 22px', borderRadius: 4, fontSize: 18, fontWeight: 900, transform: 'rotate(-2deg)', boxShadow: '0 4px 10px rgba(0,0,0,0.35)'}}>
            📌 课余接单
          </div>

          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', marginTop: 62}}>
            {/* Paper-cut Freelancer at Desk */}
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
              <div style={{fontSize: 126, filter: 'drop-shadow(0 12px 18px rgba(0,0,0,0.4))'}}>🧑‍💻</div>
              <div style={{backgroundColor: PAPER, padding: '8px 24px', borderRadius: 4, fontSize: 18, fontWeight: 800, opacity: interpolate(f, [95, 125], [0, 1], CLAMP)}}>
                ✦ AI 辅助工作
              </div>
            </div>

            {/* Three Pinned Advantage Strips */}
            <div style={{display: 'flex', flexDirection: 'column', gap: 22, width: 420}}>
              {['01 本地直接可用', '02 中文口语理解', '03 日常额度够用'].map((txt, idx) => {
                const sp = spring({frame: Math.max(0, f - (110 + idx * 52)), fps, config: {damping: 14, stiffness: 150}});
                return (
                  <div
                    key={txt}
                    style={{
                      backgroundColor: PAPER,
                      padding: '16px 24px',
                      borderRadius: 6,
                      fontSize: 22,
                      fontWeight: 900,
                      boxShadow: '0 10px 22px rgba(0,0,0,0.4)',
                      transform: `translateX(${((1 - sp) * 80).toFixed(1)}px) rotate(${idx % 2 === 0 ? -1 : 1}deg)`,
                      opacity: sp,
                    }}
                  >
                    {txt}
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 2: 接单小哥 VS 普通客户需求对比 ================= */}
      {a2 && (
        <AbsoluteFill style={{padding: '32px 46px', boxSizing: 'border-box'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 22}}>
            <div style={{backgroundColor: PAPER, padding: '6px 20px', borderRadius: 4, fontSize: 18, fontWeight: 900}}>📌 接单小哥</div>
            <div style={{backgroundColor: PAPER, padding: '6px 20px', borderRadius: 4, fontSize: 18, fontWeight: 900}}>📌 普通客户</div>
          </div>

          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 22, marginTop: 18}}>
            <div style={{fontSize: 112}}>🧑</div>

            {/* Structured Clear Brief (Good ✓) */}
            <div
              style={{
                flex: 1,
                backgroundColor: PAPER,
                borderRadius: 8,
                padding: 20,
                boxShadow: '0 14px 28px rgba(0,0,0,0.42)',
                borderTop: '5px solid #15803D',
              }}
            >
              <div style={{fontSize: 17, fontWeight: 900, color: '#15803D', marginBottom: 8}}>✓ 把任务拆清楚</div>
              <div style={{fontSize: 14, lineHeight: 1.65, color: '#4A3B2B'}}>
                对象：新品发布 PPT
                <br />
                页数：10 页清晰大纲
                <br />
                风格：简洁科技感
              </div>
              <div style={{marginTop: 16, padding: '8px 14px', borderRadius: 6, backgroundColor: '#DCFCE7', color: '#166534', fontWeight: 900, fontSize: 16, textAlign: 'center'}}>
                新品发布 · 一次通过 ✓
              </div>
            </div>

            {/* Vague One-liner Brief (Bad ✗) */}
            <div
              style={{
                flex: 1,
                backgroundColor: PAPER,
                borderRadius: 8,
                padding: 20,
                boxShadow: '0 14px 28px rgba(0,0,0,0.42)',
                borderTop: '5px solid #DC2626',
              }}
            >
              <div style={{fontSize: 17, fontWeight: 900, color: '#B91C1C', marginBottom: 8}}>✗ 一句话要求</div>
              <div style={{fontSize: 15, lineHeight: 1.65, color: '#4A3B2B'}}>
                “帮我做个 PPT，好看一点就行。”
              </div>
              <div style={{marginTop: 38, padding: '8px 14px', borderRadius: 6, backgroundColor: '#FEE2E2', color: '#991B1B', fontWeight: 900, fontSize: 16, textAlign: 'center'}}>
                需求太模糊 ✗
              </div>
            </div>

            <div style={{fontSize: 112}}>👩</div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: 从下单，到交付 六步闭环 ================= */}
      {a3 && (
        <AbsoluteFill style={{padding: '28px 46px', boxSizing: 'border-box'}}>
          <div style={{display: 'inline-block', backgroundColor: PAPER, padding: '6px 24px', borderRadius: 4, fontSize: 22, fontWeight: 900, marginBottom: 22, boxShadow: '0 4px 10px rgba(0,0,0,0.35)'}}>
            📌 从下单，到交付
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22}}>
            {DELIVERY_STEPS.map((st, idx) => {
              const sp = spring({frame: Math.max(0, f - (812 + idx * 42)), fps, config: {damping: 14, stiffness: 150}});
              return (
                <div
                  key={st.num}
                  style={{
                    height: 178,
                    backgroundColor: PAPER,
                    borderRadius: 8,
                    padding: '18px 20px',
                    boxSizing: 'border-box',
                    boxShadow: '0 12px 24px rgba(0,0,0,0.44)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    transform: `scale(${sp.toFixed(3)})`,
                    opacity: sp,
                  }}
                >
                  <div>
                    <div style={{fontSize: 22, fontWeight: 900, color: '#9C5C1C'}}>
                      {st.num} <span style={{color: INK}}>{st.title}</span>
                    </div>
                    <div style={{fontSize: 15, color: '#6E5B45', marginTop: 10}}>{st.sub}</div>
                  </div>
                  <div
                    style={{
                      alignSelf: 'flex-end',
                      padding: '3px 10px',
                      border: `2px solid ${idx === 5 ? '#15803D' : '#C84B31'}`,
                      borderRadius: 4,
                      fontSize: 13,
                      fontWeight: 900,
                      color: idx === 5 ? '#15803D' : '#C84B31',
                      transform: 'rotate(-6deg)',
                    }}
                  >
                    {st.stamp}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
