import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 排行榜动画 ranking animation（科技七雄 · 十年市值赛跑 2015–2024）
 * 1920×1080 / 30fps / 312 frames (10.4s)
 *
 * Intro (0..54): Violet aurora title "科技七雄 · 十年市值赛跑".
 * Race (54..312): Dynamic bar-chart race from 2015 to 2024 across Apple, Microsoft,
 *   Alphabet, Amazon, Meta, Tesla, and NVIDIA (whose lime-green bar surges into the top 3).
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Inter", "DIN Alternate", sans-serif';

interface FirmSpec {
  id: string;
  name: string;
  color: string;
  textColor?: string;
  // Market cap ($B) across 10 annual snapshots: 2015 .. 2024
  caps: number[];
}

const FIRMS: FirmSpec[] = [
  {
    id: 'AAPL',
    name: '苹果 Apple',
    color: '#F8FAFC',
    textColor: '#0F172A',
    caps: [650, 610, 860, 750, 1280, 2250, 2910, 2070, 2990, 3450],
  },
  {
    id: 'MSFT',
    name: '微软 Microsoft',
    color: '#5A8BFD',
    caps: [440, 485, 660, 780, 1200, 1680, 2520, 1790, 2790, 3180],
  },
  {
    id: 'GOOG',
    name: '谷歌 Alphabet',
    color: '#2EE59D',
    textColor: '#062C1E',
    caps: [525, 540, 730, 725, 920, 1185, 1920, 1145, 1760, 2190],
  },
  {
    id: 'AMZN',
    name: '亚马逊 Amazon',
    color: '#F59E42',
    textColor: '#2A1604',
    caps: [318, 356, 566, 735, 916, 1634, 1691, 856, 1570, 2080],
  },
  {
    id: 'META',
    name: 'Meta',
    color: '#9B6BFF',
    caps: [295, 332, 512, 375, 585, 778, 935, 315, 910, 1460],
  },
  {
    id: 'NVDA',
    name: '英伟达 NVIDIA',
    color: '#A3E635',
    textColor: '#1A2E05',
    caps: [18, 58, 118, 82, 144, 323, 735, 360, 1220, 3280],
  },
  {
    id: 'TSLA',
    name: '特斯拉 Tesla',
    color: '#F43F5E',
    caps: [31, 34, 52, 57, 75, 668, 1060, 388, 790, 1090],
  },
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const introOpacity = 1 - interpolate(f, [44, 58], [0, 1], CLAMP);
  const titleIn = interpolate(f, [4, 24], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  // Continuous year index u in [0, 9] corresponding to 2015..2024 across frames 56..280
  const u = interpolate(f, [56, 280], [0, 9], CLAMP);
  const yIdx = Math.min(8, Math.floor(u));
  const frac = u - yIdx;
  const displayYear = 2015 + Math.min(9, Math.round(u));

  // Interpolate each firm's current market cap & compute smooth rank positions
  const current = FIRMS.map((firm) => {
    const v0 = firm.caps[yIdx];
    const v1 = firm.caps[yIdx + 1];
    const val = v0 + (v1 - v0) * frac;
    return {...firm, val};
  });

  const sorted = [...current].sort((a, b) => b.val - a.val);
  const maxVal = Math.max(700, sorted[0].val);
  const rankMap = new Map<string, number>();
  sorted.forEach((item, idx) => rankMap.set(item.id, idx));

  const raceAlpha = interpolate(f, [50, 64], [0, 1], CLAMP);
  const badgeIn = interpolate(f, [282, 296], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090D',
        fontFamily: FONT,
        color: '#F1F5F9',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Subtle dark tech dot-grid backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Intro Aurora Title Card */}
      {introOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: introOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'radial-gradient(ellipse 60% 45% at 50% 50%, rgba(92, 52, 196, 0.34) 0%, rgba(7, 9, 13, 0.96) 75%)',
            zIndex: 20,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: 4,
              color: '#F8FAFC',
              opacity: titleIn,
              transform: `translateY(${((1 - titleIn) * 18).toFixed(1)}px)`,
            }}
          >
            科技七雄 · 十年市值赛跑
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 20,
              letterSpacing: 5,
              color: '#94A3B8',
              opacity: titleIn,
            }}
          >
            MAGNIFICENT 7 · A DECADE OF MARKET CAP ($B)
          </div>
        </AbsoluteFill>
      )}

      {/* Bar Chart Race Stage */}
      {raceAlpha > 0.01 && (
        <AbsoluteFill style={{opacity: raceAlpha}}>
          {/* Top-right giant year counter */}
          <div
            style={{
              position: 'absolute',
              right: 96,
              top: 52,
              fontSize: 96,
              fontWeight: 800,
              color: '#E2E8F0',
              letterSpacing: -2,
            }}
          >
            {displayYear}
          </div>

          {/* 7 Racing Bars */}
          <div style={{position: 'absolute', left: 96, top: 175, right: 96, bottom: 90}}>
            {current.map((firm) => {
              const rank = rankMap.get(firm.id) ?? 0;
              const y = rank * 112;
              const barW = Math.max(48, (firm.val / maxVal) * 1420);

              return (
                <div
                  key={firm.id}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: y,
                    height: 76,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {/* Firm Name Label */}
                  <div
                    style={{
                      width: 175,
                      paddingRight: 18,
                      textAlign: 'right',
                      fontSize: 20,
                      fontWeight: 700,
                      color: '#CBD5E1',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {firm.name}
                  </div>

                  {/* Animated Bar */}
                  <div
                    style={{
                      width: barW,
                      height: 68,
                      borderRadius: 10,
                      backgroundColor: firm.color,
                      boxShadow: `0 0 28px ${firm.color}33`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingRight: 18,
                      boxSizing: 'border-box',
                    }}
                  >
                    {barW > 140 && (
                      <span
                        style={{
                          fontSize: 21,
                          fontWeight: 800,
                          color: firm.textColor ?? '#FFFFFF',
                        }}
                      >
                        ${Math.round(firm.val).toLocaleString('en-US')}B
                      </span>
                    )}
                  </div>

                  {barW <= 140 && (
                    <span
                      style={{
                        marginLeft: 14,
                        fontSize: 20,
                        fontWeight: 700,
                        color: '#E2E8F0',
                      }}
                    >
                      ${Math.round(firm.val)}B
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Finale Highlight Pill for NVIDIA's 180x surge */}
          {badgeIn > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: 270,
                bottom: 34,
                padding: '10px 22px',
                borderRadius: 12,
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                border: '1.5px solid rgba(167, 139, 250, 0.55)',
                color: '#EDE9FE',
                fontSize: 19,
                fontWeight: 700,
                opacity: badgeIn,
              }}
            >
              ⚡ 英伟达 NVDA：十年市值从 $18B → $3,280B，涨幅超 180 倍
            </div>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
