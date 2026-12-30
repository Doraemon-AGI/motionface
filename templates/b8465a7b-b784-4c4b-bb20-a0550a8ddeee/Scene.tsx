import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 常住人口变化：徐汇vs长宁五年数据全景（人口流动浮出水面）
 * 1080×1920 / 30fps / 443 frames (14.8s)
 *
 * Clean warm-ivory editorial data-journalism pictogram comparing 2022 Hukou births
 * vs. 2025 kindergarten enrollments in Changning (+5.2%) and Xuhui (+41.4%),
 * where each silhouette icon represents 100 children and newly incoming non-local
 * children light up in golden amber to reveal net urban inflow.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const NUM = '"DIN Alternate", "Helvetica Neue", Arial, sans-serif';

const PersonIcon: React.FC<{fill: string; scale?: number; opacity?: number}> = ({
  fill,
  scale = 1,
  opacity = 1,
}) => (
  <svg
    width={26}
    height={34}
    viewBox="0 0 26 34"
    style={{
      transform: `scale(${scale.toFixed(3)})`,
      opacity,
      display: 'block',
    }}
  >
    <circle cx={13} cy={7} r={5.2} fill={fill} />
    <path d="M 4 29 C 4 19, 8 15, 13 15 C 18 15, 22 19, 22 29 Z" fill={fill} />
  </svg>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Timeline milestones across 443 frames:
  // 0..70: Base 2022 Hukou birth icons appear (Changning 24, Xuhui 43)
  // 70..190: Transition to 2025 enrollment — Xuhui surges from 43 -> 60 icons (+17 amber inflow)
  // 190..260: Xuhui "+41.4%" callout & ratio equation pop in
  // 260..340: Changning edges from 24 -> 25 icons (+1 subtle inflow)
  // 340..443: Changning "+5.2%" callout & bottom conclusion bar settle cleanly

  const baseProg = interpolate(f, [8, 66], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const xhSurge = interpolate(f, [82, 200], [0, 1], {...CLAMP, easing: Easing.inOut(Easing.cubic)});
  const xhBadge = interpolate(f, [196, 226], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const cnSurge = interpolate(f, [268, 326], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const cnBadge = interpolate(f, [332, 362], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const footerIn = interpolate(f, [215, 248], [0, 1], CLAMP);

  const cnCount = Math.round(interpolate(cnSurge, [0, 1], [2356, 2479]));
  const xhCount = Math.round(interpolate(xhSurge, [0, 1], [4273, 6042]));

  const cols = 15;
  const cnTotalIcons = 25;
  const cnBaseIcons = 24;
  const xhTotalIcons = 60;
  const xhBaseIcons = 43;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F3F0E6',
        fontFamily: FONT,
        color: '#2A2723',
        padding: '150px 76px 120px',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Kicker & Title */}
      <div style={{textAlign: 'center', marginBottom: 42}}>
        <div style={{fontSize: 28, color: '#787166', letterSpacing: 2, marginBottom: 14}}>
          同一批孩子：2022 出生 → 2025 入园
        </div>
        <div style={{fontSize: 66, fontWeight: 900, letterSpacing: 4, color: '#1F1C18'}}>
          人口流动浮出水面
        </div>
      </div>

      {/* Legend Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 34,
          fontSize: 21,
          color: '#6E675C',
          marginBottom: 62,
          paddingBottom: 24,
          borderBottom: '2px solid #E2DDD0',
        }}
      >
        <span style={{display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#3E6B89'}} />
          户籍出生
        </span>
        <span style={{display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#C88928'}} />
          入园总量
        </span>
        <span style={{display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#E8B752', border: '2px solid #B97A1B'}} />
          非户籍+外区净流入
        </span>
        <span>每个图标 = 100 人</span>
      </div>

      {/* ================= CHANGNING SECTION ================= */}
      <div style={{marginBottom: 78}}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: 22,
          }}
        >
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
            <span style={{fontSize: 52, fontWeight: 900, color: '#355E7D'}}>长宁</span>
            <span style={{fontSize: 26, color: '#6F685D', fontWeight: 600}}>
              {f < 268 ? '2022 户籍出生' : '2025 入园'}{' '}
              <strong style={{fontFamily: NUM, fontSize: 34, color: '#274C66'}}>
                {cnCount.toLocaleString()}
              </strong>
            </span>
          </div>
          <div
            style={{
              textAlign: 'right',
              opacity: cnBadge,
              transform: `translateY(${((1 - cnBadge) * 14).toFixed(1)}px)`,
            }}
          >
            <div style={{fontFamily: NUM, fontSize: 56, fontWeight: 900, color: '#355E7D', lineHeight: 1}}>
              +5.2%
            </div>
            <div style={{fontFamily: NUM, fontSize: 18, color: '#7D766B', marginTop: 6}}>
              2,479 ÷ 2,356 = 1.05
            </div>
          </div>
        </div>

        {/* Changning Pictogram Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            rowGap: 14,
            columnGap: 10,
            padding: '18px 0',
          }}
        >
          {Array.from({length: cnTotalIcons}, (_, i) => {
            const isExtra = i >= cnBaseIcons;
            const p = isExtra
              ? cnSurge
              : Math.max(0, Math.min(1, baseProg * 1.4 - (i / cnBaseIcons) * 0.4));
            return (
              <div key={i} style={{display: 'flex', justifyContent: 'center'}}>
                <PersonIcon
                  fill={isExtra ? '#D9A036' : '#3E6B89'}
                  scale={0.6 + p * 0.4}
                  opacity={p}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= XUHUI SECTION ================= */}
      <div style={{marginBottom: 68}}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: 22,
          }}
        >
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
            <span style={{fontSize: 52, fontWeight: 900, color: '#B87619'}}>徐汇</span>
            <span style={{fontSize: 26, color: '#6F685D', fontWeight: 600}}>
              {f < 82 ? '2022 户籍出生' : '2025 入园'}{' '}
              <strong style={{fontFamily: NUM, fontSize: 34, color: '#9E610E'}}>
                {xhCount.toLocaleString()}
              </strong>
            </span>
          </div>
          <div
            style={{
              textAlign: 'right',
              opacity: xhBadge,
              transform: `translateY(${((1 - xhBadge) * 14).toFixed(1)}px)`,
            }}
          >
            <div style={{fontFamily: NUM, fontSize: 64, fontWeight: 900, color: '#C57B14', lineHeight: 1}}>
              +41.4%
            </div>
            <div style={{fontFamily: NUM, fontSize: 18, color: '#7D766B', marginTop: 6}}>
              6,042 ÷ 4,273 = 1.41
            </div>
          </div>
        </div>

        {/* Xuhui Pictogram Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            rowGap: 14,
            columnGap: 10,
            padding: '18px 0',
          }}
        >
          {Array.from({length: xhTotalIcons}, (_, i) => {
            const isExtra = i >= xhBaseIcons;
            const extraIdx = i - xhBaseIcons;
            const p = isExtra
              ? Math.max(0, Math.min(1, xhSurge * 1.45 - (extraIdx / 17) * 0.45))
              : Math.max(0, Math.min(1, baseProg * 1.4 - (i / xhBaseIcons) * 0.4));
            return (
              <div key={i} style={{display: 'flex', justifyContent: 'center'}}>
                <PersonIcon
                  fill={isExtra ? '#E5A93B' : '#B9781A'}
                  scale={0.6 + p * 0.4}
                  opacity={p}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Insight Callout Box */}
      <div
        style={{
          marginTop: 18,
          padding: '22px 30px',
          borderRadius: 16,
          backgroundColor: '#EAE4D4',
          borderLeft: '6px solid #C57B14',
          fontSize: 25,
          fontWeight: 600,
          color: '#3B352D',
          opacity: footerIn,
          transform: `translateY(${((1 - footerIn) * 18).toFixed(1)}px)`,
        }}
      >
        2025 入园 &gt; 2022 户籍出生 · 差额就是新家庭的净流入
      </div>

      {/* Data Source & Signature */}
      <div
        style={{
          position: 'absolute',
          left: 76,
          right: 76,
          bottom: 72,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          fontSize: 16,
          color: '#91897D',
          lineHeight: 1.6,
        }}
      >
        <div>
          数据来源：上海市教委 2025 幼儿园招生统计、各区卫健委 2022 年户籍出生公报
          <br />
          Source: Shanghai Municipal Education Commission · District Statistics
        </div>
        <div style={{fontSize: 22, fontWeight: 700, color: '#5E574D'}}>李杰的理想家</div>
      </div>
    </AbsoluteFill>
  );
};
