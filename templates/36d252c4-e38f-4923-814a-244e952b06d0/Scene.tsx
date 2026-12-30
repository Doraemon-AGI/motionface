import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 公司产品介绍 (XX 租车店 · 自有品牌有何优势？)
 * 1000×1000 / 30fps / 1917 frames (63.9s)
 *
 * Bright warm-amber & pure-white SaaS commercial explainer for an e-scooter rental brand:
 * 1 (0..280): Sunny "XX 租车店" storefront opener ("自有品牌有何优势？").
 * 2 (280..620): Side-by-side comparison "用平台的品牌 (XX出行)" vs "换上自己的品牌 (XX租车店)".
 * 3 (620..960): Golden coin wallet & pricing sliders ("自己决定定价与运营").
 * 4 (960..1300): Live asset/customer/order sync hub ("用户与数据留在自己平台").
 * 5 (1300..1620): Customizable mini-program skin & toggles ("按运营需求定制").
 * 6 (1620..1917): Clean summary cards ("自有品牌的三大优势：品牌归自己 / 收益自己掌握 / 数据留在自家平台").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const AMBER = '#F59E0B';
const DEEP_AMBER = '#D97706';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const ch =
    f < 280
      ? 0
      : f < 620
        ? 1
        : f < 960
          ? 2
          : f < 1300
            ? 3
            : f < 1620
              ? 4
              : 5;

  const sp = spring({frame: f % 320, fps, config: {damping: 14, stiffness: 130}});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFDF7',
        fontFamily: FONT,
        color: '#1F2937',
        overflow: 'hidden',
      }}
    >
      {/* ================= 0: STOREFRONT OPENER ================= */}
      {ch === 0 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'space-between', padding: '0 0 110px', boxSizing: 'border-box'}}>
          {/* Amber Storefront Banner */}
          <div style={{width: '100%', height: 640, background: 'linear-gradient(180deg, #F59E0B 0%, #FBBF24 45%, #FEF3C7 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36}}>
            <div style={{padding: '18px 64px', borderRadius: 20, backgroundColor: '#FFFFFF', color: DEEP_AMBER, fontSize: 54, fontWeight: 900, boxShadow: '0 18px 42px rgba(180, 83, 9, 0.25)'}}>
              🛵 | XX 租车店
            </div>
            <div style={{width: 780, height: 340, borderRadius: 26, backgroundColor: '#FFFBEB', border: '6px solid #FFFFFF', boxShadow: '0 24px 60px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontSize: 112}}>
              <span>🛵</span>
              <span>🏪</span>
              <span>🔋</span>
            </div>
          </div>
          <div style={{fontSize: 64, fontWeight: 900, color: '#1E293B', letterSpacing: 2}}>
            自有品牌有何优势？
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 1: PLATFORM VS OWN BRAND ================= */}
      {ch === 1 && (
        <AbsoluteFill style={{padding: '74px 64px', boxSizing: 'border-box', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 62, fontWeight: 900, color: '#0F172A'}}>
            {f < 450 ? '用平台的品牌' : '换上自己的品牌'}
          </div>

          <div style={{display: 'flex', gap: 36, width: '100%'}}>
            <div style={{flex: 1, height: 590, borderRadius: 32, backgroundColor: '#EFF6FF', border: '3px solid #BFDBFE', padding: 34, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{fontSize: 32, fontWeight: 900, color: '#2563EB'}}>平台品牌</div>
              <div style={{padding: '16px 42px', borderRadius: 14, backgroundColor: '#2563EB', color: '#FFFFFF', fontSize: 36, fontWeight: 900}}>XX 出行</div>
              <div style={{fontSize: 120}}>🛵</div>
              <div style={{fontSize: 24, color: '#475569', textAlign: 'center'}}>顾客只记住平台名</div>
            </div>

            <div style={{flex: 1, height: 590, borderRadius: 32, backgroundColor: '#FFFBEB', border: `4px solid ${AMBER}`, padding: 34, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', opacity: f < 450 ? 0.35 : 1, boxShadow: f >= 450 ? '0 22px 54px rgba(245, 158, 11, 0.28)' : 'none'}}>
              <div style={{fontSize: 32, fontWeight: 900, color: DEEP_AMBER}}>自有品牌 ✓</div>
              <div style={{padding: '16px 42px', borderRadius: 14, backgroundColor: AMBER, color: '#FFFFFF', fontSize: 36, fontWeight: 900}}>XX 租车店</div>
              <div style={{fontSize: 120}}>🏪</div>
              <div style={{fontSize: 24, color: '#92400E', fontWeight: 700, textAlign: 'center'}}>门头和小程序全用自己的名字</div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 2: SELF PRICING & OPERATIONS ================= */}
      {ch === 2 && (
        <AbsoluteFill style={{padding: '84px 72px', boxSizing: 'border-box', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 60, fontWeight: 900}}>自己决定定价与运营</div>

          <div style={{width: 680, borderRadius: 32, backgroundColor: '#FEF3C7', border: `3px solid ${AMBER}`, padding: 42, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 34}}>
            {[
              {lbl: '日租定价策略', pct: interpolate(f, [640, 900], [38, 78], CLAMP)},
              {lbl: '会员复购折扣', pct: interpolate(f, [640, 900], [72, 46], CLAMP)},
            ].map((s) => (
              <div key={s.lbl}>
                <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 28, fontWeight: 800, marginBottom: 14}}>
                  <span>{s.lbl}</span>
                  <span style={{color: DEEP_AMBER}}>{Math.round(s.pct)}%</span>
                </div>
                <div style={{height: 22, borderRadius: 11, backgroundColor: '#FFFFFF', overflow: 'hidden'}}>
                  <div style={{width: `${s.pct}%`, height: '100%', backgroundColor: AMBER}} />
                </div>
              </div>
            ))}
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 32, fontSize: 96}}>
            <span>💰</span>
            <span style={{fontSize: 44, fontWeight: 900, color: DEEP_AMBER}}>收益 100% 自主掌握</span>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 3: USERS & DATA STAY IN YOUR OWN PLATFORM ================= */}
      {ch === 3 && (
        <AbsoluteFill style={{padding: '84px 72px', boxSizing: 'border-box', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 58, fontWeight: 900}}>用户与数据留在自己平台</div>

          <div style={{display: 'flex', gap: 32, width: '100%'}}>
            {[
              {icon: '🛵', label: '车辆资产'},
              {icon: '👥', label: '私域用户'},
              {icon: '📋', label: '实时订单'},
            ].map((item) => (
              <div key={item.label} style={{flex: 1, height: 240, borderRadius: 28, backgroundColor: '#FFFBEB', border: '2px solid #FDE68A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
                <div style={{fontSize: 82}}>{item.icon}</div>
                <div style={{fontSize: 30, fontWeight: 800}}>{item.label}</div>
              </div>
            ))}
          </div>

          <div style={{width: '100%', height: 280, borderRadius: 34, background: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)', border: `4px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 44px', boxSizing: 'border-box'}}>
            <div style={{fontSize: 42, fontWeight: 900, color: '#92400E'}}>自有数据中台</div>
            <div style={{fontSize: 46, color: DEEP_AMBER, fontWeight: 900}}>⇄ 实时同步</div>
            <div style={{fontSize: 96}}>📱</div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 4: CUSTOMIZABLE MINI-PROGRAM ================= */}
      {ch === 4 && (
        <AbsoluteFill style={{padding: '74px 64px', boxSizing: 'border-box', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 58, fontWeight: 900}}>按运营需求灵活定制</div>

          <div style={{display: 'flex', gap: 44, alignItems: 'center', width: '100%'}}>
            <div style={{width: 340, height: 610, borderRadius: 42, border: '10px solid #1E293B', backgroundColor: '#FFFBEB', padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{fontSize: 28, fontWeight: 900, color: DEEP_AMBER}}>XX 租车小程序</div>
              <div style={{fontSize: 120}}>🛵</div>
              <div style={{width: '100%', padding: '16px 0', borderRadius: 16, backgroundColor: AMBER, color: '#FFFFFF', textAlign: 'center', fontSize: 26, fontWeight: 900}}>
                一键扫码租车
              </div>
            </div>

            <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 26}}>
              {['订单管理模块', '会员储值体系', '门店换肤配色', '+ 按需扩展新功能'].map((feat, i) => (
                <div key={feat} style={{padding: '24px 30px', borderRadius: 20, backgroundColor: i === 3 ? AMBER : '#F8FAFC', color: i === 3 ? '#FFFFFF' : '#1E293B', border: '2px solid #E2E8F0', fontSize: 30, fontWeight: 800, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span>{feat}</span>
                  <span>{i < 3 ? '🟢' : '✦'}</span>
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 5: THREE CORE ADVANTAGES SUMMARY ================= */}
      {ch === 5 && (
        <AbsoluteFill style={{padding: '84px 72px', boxSizing: 'border-box', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 60, fontWeight: 900}}>
            自有品牌的<span style={{color: DEEP_AMBER}}>三大优势</span>
          </div>

          <div style={{width: '100%', display: 'flex', flexDirection: 'column', gap: 32, transform: `scale(${(0.92 + sp * 0.08).toFixed(3)})`}}>
            {[
              {icon: '🏪', title: '品牌归自己', desc: '顾客认准你的门店与小程序'},
              {icon: '💰', title: '收益自己掌握', desc: '定价、营销、分润全自主'},
              {icon: '📊', title: '数据留在自家平台', desc: '沉淀私域会员，轻松开分店'},
            ].map((adv) => (
              <div key={adv.title} style={{borderRadius: 28, backgroundColor: '#FFFBEB', border: `3px solid ${AMBER}`, padding: '32px 40px', display: 'flex', alignItems: 'center', gap: 36, boxShadow: '0 14px 32px rgba(245, 158, 11, 0.14)'}}>
                <div style={{fontSize: 78}}>{adv.icon}</div>
                <div>
                  <div style={{fontSize: 40, fontWeight: 900, color: '#1E293B'}}>{adv.title}</div>
                  <div style={{fontSize: 26, color: '#64748B', marginTop: 8}}>{adv.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
