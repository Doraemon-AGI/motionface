import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 带音乐的排行变动视频（A股企业榜单 · 长鑫国际逆袭攀升）
 * 1080×1920 / 30fps / 240 frames (8.0s)
 *
 * Close-up 3D tilted depth-of-field camera tracks "长鑫国际 (688699 · 科创板)" with an
 * emerald gradient highlight row as its score climbs to 1496 and overtakes rivals up
 * to #2 (behind 贵州茅台 1509), then pulls back to reveal the crisp full leaderboard.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const NUM_FONT = '"DIN Alternate", "Bahnschrift", "Inter", sans-serif';

interface CompanyRow {
  badge: string;
  badgeBg: string;
  name: string;
  code: string;
  score: number;
  delta: string;
  isHero?: boolean;
}

const OTHERS: CompanyRow[] = [
  {badge: '茅', badgeBg: '#B91C1C', name: '贵州茅台', code: '600519 · 上交所', score: 1509, delta: '—'},
  {badge: '平', badgeBg: '#EA580C', name: '中国平安', code: '601318 · 上交所', score: 1490, delta: '↓ 1'},
  {badge: '招', badgeBg: '#DC2626', name: '招商银行', code: '600036 · 上交所', score: 1486, delta: '↓ 1'},
  {badge: '芯', badgeBg: '#2563EB', name: '中芯国际', code: '688981 · 科创板', score: 1485, delta: '↓ 1'},
  {badge: '海', badgeBg: '#0284C7', name: '海光信息', code: '688041 · 科创板', score: 1483, delta: '↓ 1'},
  {badge: '寒', badgeBg: '#4F46E5', name: '寒武纪', code: '688256 · 科创板', score: 1474, delta: '↓ 1'},
  {badge: '隆', badgeBg: '#16A34A', name: '隆基绿能', code: '601012 · 上交所', score: 1469, delta: '↓ 1'},
  {badge: '移', badgeBg: '#0EA5E9', name: '中国移动', code: '600941 · 上交所', score: 1468, delta: '↓ 1'},
  {badge: '电', badgeBg: '#0369A1', name: '长江电力', code: '600900 · 上交所', score: 1466, delta: '↓ 1'},
  {badge: '中', badgeBg: '#334155', name: '中微公司', code: '688012 · 科创板', score: 1458, delta: '↓ 1'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Hero row ("长鑫国际") climbs continuously from index 9 (rank #10) to index 1 (rank #2) across frames 0..76
  const climbP = interpolate(f, [4, 76], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const heroPos = interpolate(climbP, [0, 1], [9, 1]); // 0-indexed rank position
  const heroScore = Math.round(interpolate(climbP, [0, 1], [1462, 1496]));

  // 3D Camera: starts zoomed-in & tilted tracking the hero row, then pulls out frames 168..206 to flat overview
  const pullOut = interpolate(f, [168, 206], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const camScale = interpolate(pullOut, [0, 1], [1.46, 0.96]);
  const rotZ = interpolate(pullOut, [0, 1], [-12, -1.2]);
  const rotX = interpolate(pullOut, [0, 1], [14, 2]);
  const trackY = interpolate(climbP, [0, 1], [-360, 110]);
  const camY = interpolate(pullOut, [0, 1], [trackY, 0]);

  const ROW_H = 86;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 45%, #E8E6DF 0%, #CFCBC1 68%, #B2AEA3 100%)',
        fontFamily: FONT,
        overflow: 'hidden',
        perspective: '1200px',
        userSelect: 'none',
      }}
    >
      {/* 3D Floating Leaderboard Sheet */}
      <div
        style={{
          position: 'absolute',
          left: 90,
          top: 300,
          width: 900,
          height: 1260,
          borderRadius: 24,
          backgroundColor: '#FCFDFB',
          boxShadow: '0 36px 90px rgba(24, 22, 18, 0.28), 0 0 0 1px rgba(255,255,255,0.8)',
          padding: '38px 44px',
          boxSizing: 'border-box',
          transform: `translateY(${camY.toFixed(1)}px) scale(${camScale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
          transformOrigin: 'center 420px',
        }}
      >
        {/* Top Sheet Header */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div>
            <div style={{fontSize: 32, fontWeight: 800, color: '#18181B'}}>A股企业榜单</div>
            <div style={{marginTop: 6, fontSize: 15, color: '#71717A'}}>
              季度研发与成长动能综合指数 · 实时重排
            </div>
          </div>
          <div
            style={{
              padding: '6px 14px',
              borderRadius: 16,
              backgroundColor: '#ECFDF5',
              color: '#059669',
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            科创领涨 ↑
          </div>
        </div>

        {/* Column headers */}
        <div
          style={{
            marginTop: 28,
            paddingBottom: 12,
            borderBottom: '1.5px solid #E4E4E7',
            display: 'flex',
            fontSize: 15,
            fontWeight: 600,
            color: '#71717A',
          }}
        >
          <span style={{width: 64}}>名次</span>
          <span style={{flex: 1}}>企业名称</span>
          <span style={{width: 160, textAlign: 'right'}}>综合评分 ↓</span>
          <span style={{width: 110, textAlign: 'right'}}>变动</span>
        </div>

        {/* Animated Rows Container */}
        <div style={{position: 'relative', marginTop: 8, height: ROW_H * 11}}>
          {OTHERS.map((row, i) => {
            // Rows with index >= 1 shift down by 1 slot once heroPos passes above them
            const rawRankIdx = i === 0 ? 0 : i;
            const shift =
              i === 0 ? 0 : interpolate(heroPos, [rawRankIdx - 0.5, rawRankIdx + 0.5], [1, 0], CLAMP);
            const y = (rawRankIdx + shift) * ROW_H;
            const dispRank = Math.round(rawRankIdx + shift + 1);

            return (
              <div
                key={row.name}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: y,
                  height: ROW_H - 6,
                  display: 'flex',
                  alignItems: 'center',
                  borderBottom: '1px solid #F1F1F4',
                  padding: '0 10px',
                }}
              >
                <span
                  style={{
                    width: 54,
                    fontFamily: NUM_FONT,
                    fontSize: 22,
                    fontWeight: 700,
                    color: dispRank <= 3 ? '#18181B' : '#71717A',
                  }}
                >
                  {dispRank}
                </span>

                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    backgroundColor: row.badgeBg,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 17,
                    fontWeight: 800,
                    marginRight: 14,
                  }}
                >
                  {row.badge}
                </div>

                <div style={{flex: 1}}>
                  <div style={{fontSize: 20, fontWeight: 700, color: '#18181B'}}>{row.name}</div>
                  <div style={{fontSize: 13, color: '#9CA3AF'}}>{row.code}</div>
                </div>

                <span
                  style={{
                    width: 160,
                    textAlign: 'right',
                    fontFamily: NUM_FONT,
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#27272A',
                  }}
                >
                  {row.score}
                </span>

                <span
                  style={{
                    width: 110,
                    textAlign: 'right',
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#9CA3AF',
                  }}
                >
                  {shift > 0.5 ? row.delta : '—'}
                </span>
              </div>
            );
          })}

          {/* Hero Climbing Row: 长鑫国际 */}
          <div
            style={{
              position: 'absolute',
              left: -10,
              right: -10,
              top: heroPos * ROW_H,
              height: ROW_H - 2,
              borderRadius: 16,
              background:
                'linear-gradient(90deg, rgba(209, 250, 229, 0.92) 0%, rgba(167, 243, 208, 0.96) 100%)',
              border: '2px solid #10B981',
              boxShadow: '0 14px 32px rgba(16, 185, 129, 0.25)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              zIndex: 10,
            }}
          >
            <span
              style={{
                width: 54,
                fontFamily: NUM_FONT,
                fontSize: 25,
                fontWeight: 900,
                color: '#047857',
              }}
            >
              {Math.round(heroPos + 1)}
            </span>

            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: '#059669',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                fontWeight: 800,
                marginRight: 14,
              }}
            >
              鑫
            </div>

            <div style={{flex: 1}}>
              <div style={{fontSize: 22, fontWeight: 800, color: '#064E3B'}}>长鑫国际</div>
              <div style={{fontSize: 13.5, color: '#047857', fontWeight: 600}}>
                688699 · 科创板
              </div>
            </div>

            <span
              style={{
                width: 160,
                textAlign: 'right',
                fontFamily: NUM_FONT,
                fontSize: 30,
                fontWeight: 900,
                color: '#047857',
              }}
            >
              {heroScore}
            </span>

            <span
              style={{
                width: 110,
                textAlign: 'right',
                fontSize: 16,
                fontWeight: 800,
                color: '#059669',
              }}
            >
              ↑ +{Math.round(9 - heroPos)}
            </span>
          </div>
        </div>
      </div>

      {/* Shallow depth-of-field edge blur vignette during close-up */}
      {pullOut < 0.95 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            boxShadow: 'inset 0 0 140px 45px rgba(205, 200, 190, 0.78)',
            opacity: 1 - pullOut,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
