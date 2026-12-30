import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 剪纸风·双店报价与放大镜核验
 * 960×540 / 30fps / 1322 frames (44.1s)
 *
 * Tactile craft-paper investigation on warm walnut tabletop (#583A22):
 * 1 (0..310): "代做 PPT" four pricing tiers fan out ("纸面排版 ¥0.30" .. "PPT 定制" — "主流 ¥5 / 页").
 * 2 (310..560): Two-shop comparison ("店1 ¥50" vs "店2 ¥160 · 成交量近 300 单") & buyer/seller Q&A.
 * 3 (560..910): Magnifying glass glides across a delivered ¥50 slide ("制造业新流程 · AI 进入生产现场")
 *   exposing placeholder stripes.
 * 4 (910..1322): Watermarked sample deck ("能力地图 / 业务拆解") paired with 3 revision notes &
 *   final delivery specification card ("交付说明").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const PAPER = '#F2EAD9';
const INK = '#2B2016';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const a1 = f < 310;
  const a2 = f >= 310 && f < 565;
  const a3 = f >= 565 && f < 915;
  const a4 = f >= 915;

  const loupeX = interpolate(f, [620, 865], [180, 740], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 42%, #744E30 0%, #54361E 64%, #372211 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: INK,
      }}
    >
      {/* ================= ACT 1: 代做 PPT 价格卡片 ================= */}
      {a1 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 24}}>
          <div style={{backgroundColor: PAPER, padding: '6px 24px', borderRadius: 4, fontSize: 18, fontWeight: 900}}>
            📌 代做 PPT
          </div>
          <div style={{display: 'flex', gap: 20}}>
            {[
              {big: '纸', title: '纸面排版', price: '¥0.30', bg: '#A65C2E'},
              {big: '排', title: '演示排版', price: '¥3 / 页', bg: '#6E7A4A'},
              {big: '快', title: '快速交付', price: '¥5 / 页', bg: '#A64D4D'},
              {big: '图', title: 'PPT 定制', price: '¥15 / 页', bg: '#3E6E78'},
            ].map((c, i) => {
              const sp = spring({frame: Math.max(0, f - i * 24), fps, config: {damping: 13, stiffness: 145}});
              return (
                <div
                  key={c.title}
                  style={{
                    width: 175,
                    height: 270,
                    backgroundColor: c.bg,
                    border: '6px solid #F2EAD9',
                    borderRadius: 8,
                    boxShadow: '0 14px 28px rgba(0,0,0,0.45)',
                    padding: 16,
                    boxSizing: 'border-box',
                    color: '#FDF8EE',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transform: `scale(${sp.toFixed(3)}) rotate(${(i - 1.5) * 2}deg)`,
                  }}
                >
                  <div style={{fontSize: 78, fontWeight: 900, opacity: 0.35, textAlign: 'center'}}>{c.big}</div>
                  <div>
                    <div style={{fontSize: 22, fontWeight: 900}}>{c.title}</div>
                    <div style={{fontSize: 16, marginTop: 6, opacity: 0.9}}>{c.price}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div
            style={{
              backgroundColor: PAPER,
              padding: '10px 30px',
              borderRadius: 6,
              fontSize: 28,
              fontWeight: 900,
              boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
              opacity: interpolate(f, [155, 190], [0, 1], CLAMP),
            }}
          >
            主流 <span style={{color: '#C8372D', fontSize: 36}}>¥5</span> / 页
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 2: 双店对比 & 卖家问答 ================= */}
      {a2 && (
        <AbsoluteFill style={{padding: '32px 54px', boxSizing: 'border-box', justifyContent: 'space-between'}}>
          {f < 445 ? (
            <div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center', height: '100%'}}>
              {[
                {shop: '店 1', price: '¥50', note: '基础模板套用'},
                {shop: '店 2', price: '¥160', note: '100% 好评 · 成交量近 300 单'},
              ].map((s, i) => (
                <div
                  key={s.shop}
                  style={{
                    width: 340,
                    height: 360,
                    backgroundColor: PAPER,
                    borderRadius: 8,
                    padding: 28,
                    boxSizing: 'border-box',
                    boxShadow: '0 18px 36px rgba(0,0,0,0.48)',
                    transform: `rotate(${i === 0 ? -2 : 2}deg)`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{fontSize: 24, fontWeight: 900}}>{s.shop}</div>
                  <div style={{fontSize: 78, fontWeight: 900, color: i === 1 ? '#C8372D' : '#4A3B2B', textAlign: 'center'}}>
                    {s.price}
                  </div>
                  <div style={{fontSize: 18, fontWeight: 700, color: '#6E5B45', textAlign: 'center'}}>{s.note}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', height: '100%'}}>
              <div style={{textAlign: 'center'}}>
                <div style={{backgroundColor: PAPER, padding: '4px 14px', borderRadius: 4, fontWeight: 900, marginBottom: 12}}>卖家</div>
                <div style={{fontSize: 112}}>🧑‍💼</div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 22, width: 420}}>
                <div style={{backgroundColor: PAPER, padding: '16px 24px', borderRadius: 8, fontSize: 22, fontWeight: 800}}>
                  客户：“这是手工，还是 AI？”
                </div>
                <div style={{backgroundColor: '#FEF3C7', padding: '16px 24px', borderRadius: 8, fontSize: 22, fontWeight: 900, color: '#92400E'}}>
                  卖家：“手工，预计 1–2 天。”
                </div>
              </div>
              <div style={{textAlign: 'center'}}>
                <div style={{backgroundColor: PAPER, padding: '4px 14px', borderRadius: 4, fontWeight: 900, marginBottom: 12}}>客户</div>
                <div style={{fontSize: 112}}>👩</div>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: 放大镜核验 ¥50 交付稿 ================= */}
      {a3 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              width: 780,
              height: 410,
              backgroundColor: '#F7F3EA',
              borderRadius: 8,
              boxShadow: '0 22px 48px rgba(0,0,0,0.5)',
              padding: '28px 36px',
              boxSizing: 'border-box',
              position: 'relative',
            }}
          >
            <div style={{fontSize: 28, fontWeight: 900, marginBottom: 22}}>制造业新流程 · AI 进入生产现场</div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, height: 200}}>
              {['01 研发', '02 生产', '03 供应链'].map((col) => (
                <div
                  key={col}
                  style={{
                    borderRadius: 8,
                    background: 'repeating-linear-gradient(-24deg, #7C9AA8 0 10px, #587482 10px 20px)',
                    padding: 16,
                    color: '#FFFFFF',
                    fontSize: 20,
                    fontWeight: 900,
                  }}
                >
                  {col}
                </div>
              ))}
            </div>
            <div style={{marginTop: 22, padding: '14px 20px', borderRadius: 6, backgroundColor: '#1E3342', color: '#CBD5E1', fontSize: 16}}>
              从需求到交付 · 行业工作流程（报价 ¥50）
            </div>
          </div>

          {/* Sliding Magnifying Loupe */}
          <svg
            width={180}
            height={180}
            viewBox="0 0 180 180"
            style={{position: 'absolute', left: loupeX - 90, top: 230, pointerEvents: 'none'}}
          >
            <circle cx={70} cy={70} r={54} fill="rgba(255, 240, 180, 0.25)" stroke="#B47A38" strokeWidth={10} />
            <line x1={110} y1={110} x2={162} y2={162} stroke="#8C5622" strokeWidth={16} strokeLinecap="round" />
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= ACT 4: 水印样稿 & 交付修改说明 ================= */}
      {a4 && (
        <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', padding: '0 44px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 108}}>🧑</div>

          <div style={{width: 560, display: 'flex', flexDirection: 'column', gap: 14}}>
            {/* Revision bullet strips */}
            {['背景太乱，重点读不清', '有几处图像需要核对', '核心信息需再突出'].map((note, idx) => (
              <div
                key={note}
                style={{
                  backgroundColor: PAPER,
                  padding: '10px 20px',
                  borderRadius: 6,
                  fontSize: 18,
                  fontWeight: 800,
                  opacity: interpolate(f, [935 + idx * 35, 965 + idx * 35], [0, 1], CLAMP),
                }}
              >
                • {note}
              </div>
            ))}

            {/* Final Delivery Spec Sheet */}
            <div
              style={{
                backgroundColor: '#FFFDF7',
                borderRadius: 8,
                padding: 22,
                boxShadow: '0 16px 32px rgba(0,0,0,0.45)',
                borderLeft: '6px solid #1E3A5F',
                marginTop: 8,
              }}
            >
              <div style={{fontSize: 22, fontWeight: 900, marginBottom: 10}}>交付说明 · 能力地图 / 业务拆解</div>
              <div style={{fontSize: 15, color: '#5A4A38', lineHeight: 1.6}}>
                交付后可根据反馈进行小范围调整，新增内容和风格重做按双方确认范围处理。
              </div>
            </div>
          </div>

          <div style={{fontSize: 108}}>👩</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
