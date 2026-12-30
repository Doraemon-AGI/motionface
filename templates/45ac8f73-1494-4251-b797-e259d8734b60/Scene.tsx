import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * JD 求职投递六步法 · 纸艺定格工作流
 * 1080×1920 / 12fps / 240 frames (20.0s)
 *
 * Tactile warm-wood stop-motion tabletop aesthetic (12fps handmade rhythm):
 * Act 1 (0..54): Kraft dropbox "JD · AI产品运营" receives a generic resume ("找到JD，先把一份通用简历投出去").
 * Act 2 (54..176): Six paper step cards stand up in sequence on the desk:
 *   ① 找JD -> ② 拆要求 -> ③ 改简历 -> ④ 打印 -> ⑤ 投递面试 -> ⑥ 汇总复盘 ("6/6 · 六步走完").
 * Act 3 (176..240): Reviewing interview stats on green desk mat -> tailored resume stamped
 *   with crimson "入职" seal ("改对每一版，才会让人要你").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Songti SC", "Microsoft YaHei", sans-serif';
const PAPER = '#EAE2CF';
const INK = '#2B2118';

const STEPS = [
  {num: '1', label: '找JD', icon: '📄', sub: '① 先去找不同的JD，搜归到一处'},
  {num: '2', label: '拆要求', icon: '🔍', sub: '② 拆开看：每个JD到底要什么'},
  {num: '3', label: '改简历', icon: '✏️', sub: '③ 针对岗位关键词，逐条改简历'},
  {num: '4', label: '打印', icon: '🖨️', sub: '④ 打印：不同岗位，不同版本'},
  {num: '5', label: '投递面试', icon: '📮', sub: '⑤ 投出去面试，一回就投对点儿那版'},
  {num: '6', label: '汇总复盘', icon: '📊', sub: '⑥ 汇总复盘：哪个行业、哪一版面试多'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Tactile stop-motion 12fps timeline across 240 frames
  const act1 = f < 56;
  const act2 = f >= 56 && f < 176;
  const act3 = f >= 176;

  // Subtitle bar text matching each beat
  let caption = '找到JD，先把一份通用简历投出去';
  if (act2) {
    const idx = Math.min(5, Math.floor((f - 56) / 20));
    caption = STEPS[idx].sub;
  } else if (f >= 176 && f < 208) {
    caption = '投出去的每一版，都有数了';
  } else if (f >= 208) {
    caption = '改对每一版，才会让人要你';
  }

  const dropSlide = interpolate(f, [18, 44], [-220, 42], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const stampPop = interpolate(f, [212, 224], [1.8, 1.0], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 44%, #3B2D1F 0%, #241A12 65%, #16100B 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: INK,
      }}
    >
      {/* Tabletop Warm Wood Plane */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 980,
          bottom: 0,
          background: 'linear-gradient(180deg, #523E2B 0%, #38291C 100%)',
          borderTop: '4px solid #6E553D',
        }}
      />

      {/* ================= ACT 1: KRAFT JD DROPBOX & GENERIC RESUME ================= */}
      {act1 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {/* Generic Resume sliding beside/into box */}
          <div
            style={{
              position: 'absolute',
              left: 610,
              top: 675 + dropSlide * 0.35,
              width: 248,
              height: 336,
              backgroundColor: PAPER,
              borderRadius: 6,
              boxShadow: '12px 16px 32px rgba(0,0,0,0.48)',
              padding: 26,
              boxSizing: 'border-box',
              transform: 'rotate(7deg)',
            }}
          >
            <div style={{fontSize: 28, fontWeight: 900, marginBottom: 20, borderBottom: '2px solid #8A7A62', paddingBottom: 10}}>
              通用简历
            </div>
            {[88, 72, 94, 66, 82].map((w, i) => (
              <div key={i} style={{height: 10, width: `${w}%`, backgroundColor: '#BFB49E', marginBottom: 16, borderRadius: 4}} />
            ))}
          </div>

          {/* 3D Paper JD Box */}
          <div
            style={{
              position: 'absolute',
              left: 165,
              top: 720,
              width: 470,
              height: 360,
              backgroundColor: '#DDD2BA',
              borderRadius: 8,
              border: '3px solid #A89A7E',
              boxShadow: '0 26px 54px rgba(0,0,0,0.58)',
              padding: '44px 40px',
              boxSizing: 'border-box',
            }}
          >
            {/* Top Slot */}
            <div style={{width: 240, height: 14, backgroundColor: '#2B2118', borderRadius: 4, margin: '0 auto 38px'}} />
            <div style={{fontSize: 72, fontWeight: 900, letterSpacing: 4, color: '#3A2C1E'}}>JD</div>
            <div style={{fontSize: 28, fontWeight: 700, color: '#6E5C46', marginTop: 8}}>AI 产品运营</div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 2: SIX PAPER STEP CARDS ================= */}
      {act2 && (
        <AbsoluteFill>
          {/* Progress header */}
          <div
            style={{
              position: 'absolute',
              top: 645,
              width: '100%',
              textAlign: 'center',
              color: '#D8C9AA',
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            {Math.min(6, Math.floor((f - 56) / 20) + 1)} / 6 · 求职六步法
          </div>

          <div
            style={{
              position: 'absolute',
              left: 48,
              right: 48,
              top: 740,
              display: 'flex',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            {STEPS.map((st, idx) => {
              const stepIdx = Math.floor((f - 56) / 20);
              const visible = idx <= stepIdx;
              const isCurrent = idx === stepIdx;
              return (
                <div
                  key={st.num}
                  style={{
                    flex: 1,
                    height: 330,
                    borderRadius: 10,
                    backgroundColor: isCurrent ? '#F5EDD8' : PAPER,
                    border: isCurrent ? '4px solid #D97706' : '2px solid #B5A78D',
                    boxShadow: isCurrent
                      ? '0 22px 44px rgba(217, 119, 6, 0.35)'
                      : '0 14px 28px rgba(0, 0, 0, 0.48)',
                    padding: '22px 12px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    opacity: visible ? 1 : 0.14,
                    transform: visible ? `translateY(${isCurrent ? -18 : 0}px)` : 'translateY(45px)',
                  }}
                >
                  <div style={{fontSize: 22, fontWeight: 900, color: '#9A6F32'}}>0{st.num}</div>
                  <div style={{fontSize: 56}}>{st.icon}</div>
                  <div style={{fontSize: 26, fontWeight: 900, textAlign: 'center', color: INK}}>
                    {st.label}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: GREEN REVIEW MAT & "入职" STAMP ================= */}
      {act3 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {/* Green Cutting Mat */}
          <div
            style={{
              position: 'absolute',
              left: 70,
              right: 70,
              top: 630,
              height: 540,
              borderRadius: 18,
              backgroundColor: '#1E4638',
              border: '4px solid #2D6853',
              boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
              overflow: 'hidden',
            }}
          >
            {/* Subtle Sunburst behind Final Offer Resume */}
            {f >= 204 && (
              <svg width={940} height={540} viewBox="0 0 940 540" style={{position: 'absolute', inset: 0, opacity: 0.32}}>
                {Array.from({length: 12}, (_, i) => (
                  <polygon
                    key={i}
                    points="470,270 430,-80 510,-80"
                    fill="#FBBF24"
                    transform={`rotate(${i * 30} 470 270)`}
                  />
                ))}
              </svg>
            )}
          </div>

          {f < 206 ? (
            /* Analytics Review Sheets on Green Mat */
            <div style={{display: 'flex', gap: 36, marginTop: -40}}>
              {['互联网 · 面试 68%', 'AI应用 · 面试 82%'].map((txt, i) => (
                <div
                  key={txt}
                  style={{
                    width: 340,
                    height: 360,
                    backgroundColor: PAPER,
                    borderRadius: 10,
                    padding: 28,
                    boxSizing: 'border-box',
                    transform: `rotate(${i === 0 ? -5 : 4}deg)`,
                    boxShadow: '0 18px 40px rgba(0,0,0,0.5)',
                  }}
                >
                  <div style={{fontSize: 28, fontWeight: 900, marginBottom: 24}}>{txt}</div>
                  <div style={{display: 'flex', alignItems: 'flex-end', gap: 16, height: 180}}>
                    {[42, 68, 92, 130, 158].map((h, k) => (
                      <div key={k} style={{flex: 1, height: h, backgroundColor: k === 4 ? '#D97706' : '#3B6E5C', borderRadius: 4}} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Tailored Resume Stamped with Crimson "入职" */
            <div
              style={{
                width: 480,
                height: 440,
                backgroundColor: '#F6EED9',
                borderRadius: 12,
                padding: 40,
                boxSizing: 'border-box',
                boxShadow: '0 26px 60px rgba(0,0,0,0.62)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: '8px 22px',
                  backgroundColor: '#E5C57B',
                  borderRadius: 6,
                  fontSize: 28,
                  fontWeight: 900,
                  marginBottom: 24,
                }}
              >
                岗位需一致
              </div>
              <div style={{fontSize: 34, fontWeight: 900, marginBottom: 18}}>AI 产品运营 · 定制版</div>
              {[92, 84, 78, 65].map((w, i) => (
                <div key={i} style={{height: 12, width: `${w}%`, backgroundColor: '#C4B69A', marginBottom: 18, borderRadius: 4}} />
              ))}

              {/* Red Circular Offer Stamp "入职" */}
              <div
                style={{
                  position: 'absolute',
                  right: 34,
                  bottom: 32,
                  width: 152,
                  height: 152,
                  borderRadius: '50%',
                  border: '8px solid #C8232C',
                  color: '#C8232C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 48,
                  fontWeight: 900,
                  transform: `rotate(-14deg) scale(${stampPop.toFixed(3)})`,
                  backgroundColor: 'rgba(200, 35, 44, 0.08)',
                }}
              >
                入职
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* Bottom White Paper Subtitle Strip */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          right: 84,
          bottom: 430,
          backgroundColor: '#F7F3EA',
          padding: '20px 32px',
          borderRadius: 8,
          boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
          textAlign: 'center',
          fontSize: 34,
          fontWeight: 800,
          color: '#221A13',
        }}
      >
        {caption}
      </div>
    </AbsoluteFill>
  );
};
