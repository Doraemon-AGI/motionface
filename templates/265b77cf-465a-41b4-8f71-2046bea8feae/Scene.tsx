import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * coca-cola-popup-book (可口可乐立体书)
 * 1920×1080 / 60fps / 1230 frames (20.5s)
 *
 * Tactile craft-paper Coca-Cola 3D pop-up book theater on warm mahogany desk:
 * Act 1 (0..220): Red-bound book unfolds ("翻开这一页，唤醒 1886 年的畅爽").
 * Act 2 (220..480): Sunset ocean, ice cubes, and iconic contour bottle pop upright as the
 *   bottle cap "OPEN" pops off in fizzing bubbles ("“啵——”一声启盖，万千气泡跃然纸上").
 * Act 3 (480..990): Horizontal panoramic tour across three fold-out paper dioramas:
 *   "夏日海滩 BEACH" -> "热血球场 ARENA (GOAL!)" -> "挚友干杯 CHEERS".
 * Act 4 (990..1230): Grand wide pull-back revealing the complete Coca-Cola pop-up theater
 *   ("Coca-Cola · 畅爽此夏" / "可口可乐 · 每一刻，都值得立体绽放").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Songti SC", "Microsoft YaHei", sans-serif';
const DISPLAY = '"Georgia", "Times New Roman", serif';
const COKE_RED = '#C8102E';
const CREAM = '#F4EDE0';

const CokeBottle: React.FC<{scale?: number; popCap?: number}> = ({scale = 1, popCap = 0}) => (
  <svg
    width={140}
    height={340}
    viewBox="-70 -180 140 340"
    style={{
      transform: `scale(${scale})`,
      filter: 'drop-shadow(0 16px 24px rgba(32, 12, 8, 0.45))',
      overflow: 'visible',
    }}
  >
    {/* Popping Bottle Cap */}
    <g transform={`translate(${(popCap * 42).toFixed(1)}, ${(-166 - popCap * 85).toFixed(1)}) rotate(${(popCap * 28).toFixed(1)})`}>
      <rect x={-22} y={-14} width={44} height={20} rx={5} fill={COKE_RED} stroke="#FFFFFF" strokeWidth={2} />
      {popCap > 0.2 && (
        <text x={0} y={-24} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={900}>
          OPEN
        </text>
      )}
    </g>

    {/* Iconic Contour Glass Silhouette */}
    <path
      d="M -18 -150 L 18 -150 L 22 -96 C 46 -56, 48 -14, 34 26 C 44 68, 42 118, 34 150 L -34 150 C -42 118, -44 68, -34 26 C -48 -14, -46 -56, -22 -96 Z"
      fill="#260A08"
      stroke="#EAE0D2"
      strokeWidth={4}
    />
    {/* Gloss Highlight */}
    <path
      d="M -22 -84 C -34 -46, -34 -10, -24 26 C -30 66, -28 110, -22 140"
      fill="none"
      stroke="rgba(255,255,255,0.28)"
      strokeWidth={6}
      strokeLinecap="round"
    />
    {/* Iconic Red Wrap Label */}
    <rect x={-38} y={-28} width={76} height={54} rx={4} fill={COKE_RED} />
    <text
      x={0}
      y={5}
      textAnchor="middle"
      fill="#FFFFFF"
      fontFamily={DISPLAY}
      fontStyle="italic"
      fontWeight={700}
      fontSize={18}
    >
      Coca-Cola
    </text>
  </svg>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Act timings across 1230 frames
  const bookOpen = interpolate(f, [24, 150], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const bottlePop = spring({
    frame: Math.max(0, f - 145),
    fps,
    config: {damping: 12, stiffness: 120},
  });
  const capLaunch = interpolate(f, [260, 340], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.back(1.4)),
  });

  // Panoramic tour phase (480..985)
  const isTour = f >= 480 && f < 990;
  const tourPan = interpolate(f, [510, 670, 830, 955], [0, -1, -2, -2], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const isFinale = f >= 990;

  // Subtitle matching exact script beats
  let sub = '翻开这一页，唤醒 1886 年的畅爽';
  if (f >= 135 && f < 255) sub = '冰块咔嗒立起，经典曲线破纸而出';
  else if (f >= 255 && f < 480) sub = '“啵——”一声启盖，万千气泡跃然纸上';
  else if (f >= 480 && f < 660) sub = '夏日海滩 · 冰爽随海风而来';
  else if (f >= 660 && f < 825) sub = '热血球场 · 为每一次欢呼举杯';
  else if (f >= 825 && f < 990) sub = '挚友干杯 · 碰响每一刻欢聚';
  else if (f >= 990) sub = '可口可乐 · 每一刻，都值得立体绽放';

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 42%, #683A26 0%, #442416 62%, #28130B 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* ================= MAIN BOOK / FINALE STAGE ================= */}
      {!isTour && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {/* Top Arch Banner in Finale */}
          {isFinale && (
            <div
              style={{
                position: 'absolute',
                top: 95,
                padding: '14px 72px',
                borderRadius: 999,
                backgroundColor: COKE_RED,
                border: '4px solid #F6E7CE',
                boxShadow: '0 14px 36px rgba(0,0,0,0.48)',
                color: '#FFFFFF',
                fontSize: 36,
                fontWeight: 900,
                letterSpacing: 4,
                zIndex: 20,
              }}
            >
              Coca-Cola · 畅爽此夏
            </div>
          )}

          {/* Open Pop-up Book Back Wall & Floor Spread */}
          <div style={{position: 'relative', width: 1320, height: 740, marginTop: -20}}>
            {/* Vertical Standing Back Pop-up Backdrop */}
            <div
              style={{
                position: 'absolute',
                left: 60,
                right: 60,
                top: 40,
                height: 410,
                background:
                  bookOpen < 0.25
                    ? CREAM
                    : 'linear-gradient(180deg, #C93A2B 0%, #E8823A 46%, #1E5D66 47%, #0E343D 100%)',
                border: `10px solid ${COKE_RED}`,
                borderBottom: 'none',
                borderRadius: '14px 14px 0 0',
                overflow: 'hidden',
                boxShadow: '0 24px 60px rgba(0,0,0,0.52)',
                transformOrigin: 'bottom center',
                transform: `scaleY(${(0.2 + bookOpen * 0.8).toFixed(3)})`,
              }}
            >
              {/* Sunset Golden Sun */}
              {bookOpen > 0.3 && (
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '44%',
                    width: 176,
                    height: 176,
                    borderRadius: '50%',
                    backgroundColor: '#FDE68A',
                    transform: 'translate(-50%, -50%)',
                    boxShadow: '0 0 60px rgba(253, 230, 138, 0.7)',
                  }}
                />
              )}

              {/* Paper-Cut Ocean Waves */}
              {bookOpen > 0.35 && (
                <svg width={1200} height={190} viewBox="0 0 1200 190" style={{position: 'absolute', bottom: 0}}>
                  <path d="M 0 80 Q 150 20 300 80 T 600 80 T 900 80 T 1200 80 L 1200 190 L 0 190 Z" fill="#1C7C82" />
                  <path d="M 0 125 Q 140 75 280 125 T 560 125 T 840 125 T 1200 125 L 1200 190 L 0 190 Z" fill="#11515A" />
                </svg>
              )}

              {/* Red & White Beach Cabana Left */}
              {bookOpen > 0.4 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 88,
                    bottom: 65,
                    width: 170,
                    height: 112,
                    background:
                      'repeating-linear-gradient(90deg, #C8102E 0 18px, #F8F3EA 18px 36px)',
                    borderRadius: '10px 10px 0 0',
                    border: '3px solid #F8F3EA',
                  }}
                />
              )}
            </div>

            {/* Flat Perspective Book Floor Page */}
            <div
              style={{
                position: 'absolute',
                left: 16,
                right: 16,
                top: 450,
                height: 245,
                backgroundColor: CREAM,
                border: `10px solid ${COKE_RED}`,
                borderRadius: '4px 4px 16px 16px',
                boxShadow: '0 28px 64px rgba(0,0,0,0.58)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                padding: '24px 60px',
                boxSizing: 'border-box',
              }}
            >
              {/* Three Pop-up Feature Tabs */}
              {f >= 140 &&
                ['❄ 极速冰镇', '🫧 绵密气泡', '✦ 畅爽时刻'].map((tag, i) => (
                  <div
                    key={tag}
                    style={{
                      padding: '14px 36px',
                      borderRadius: 12,
                      backgroundColor: i === 1 ? '#FDE68A' : '#FFFFFF',
                      border: `3px solid ${COKE_RED}`,
                      color: COKE_RED,
                      fontSize: 28,
                      fontWeight: 900,
                      boxShadow: '0 10px 22px rgba(0,0,0,0.18)',
                    }}
                  >
                    {tag}
                  </div>
                ))}
            </div>

            {/* Center Pop-up Coca-Cola Bottle & Floating Ice Cubes */}
            {f >= 140 && (
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: 345,
                  transform: `translate(-50%, -50%) scale(${bottlePop.toFixed(3)})`,
                  zIndex: 12,
                }}
              >
                {/* Fizzing Bubbles */}
                {capLaunch > 0.1 &&
                  Array.from({length: 14}, (_, i) => {
                    const bx = Math.sin(i * 1.9 + f * 0.08) * 95;
                    const by = -140 - ((f * 3 + i * 24) % 180);
                    return (
                      <div
                        key={i}
                        style={{
                          position: 'absolute',
                          left: 70 + bx,
                          top: 160 + by,
                          width: 10 + (i % 4) * 5,
                          height: 10 + (i % 4) * 5,
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 250, 235, 0.78)',
                          border: '2px solid #FFFFFF',
                        }}
                      />
                    );
                  })}
                <CokeBottle scale={1.16} popCap={capLaunch} />
              </div>
            )}

            {/* Finale Mini Side Triptych Cards */}
            {isFinale && (
              <>
                <div
                  style={{
                    position: 'absolute',
                    left: 110,
                    top: 380,
                    width: 240,
                    height: 145,
                    borderRadius: 12,
                    backgroundColor: '#FFFDF7',
                    border: `4px solid ${COKE_RED}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 30,
                    fontWeight: 900,
                    color: '#0E5866',
                    boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
                  }}
                >
                  🏖️ 夏日海滩
                </div>
                <div
                  style={{
                    position: 'absolute',
                    right: 110,
                    top: 380,
                    width: 240,
                    height: 145,
                    borderRadius: 12,
                    backgroundColor: '#FFFDF7',
                    border: `4px solid ${COKE_RED}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 30,
                    fontWeight: 900,
                    color: COKE_RED,
                    boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
                  }}
                >
                  ⚽ 热血球场
                </div>
              </>
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: PANORAMIC THREE-PANEL DIORAMA TOUR ================= */}
      {isTour && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              display: 'flex',
              gap: 60,
              transform: `translateX(${(940 + tourPan * 940).toFixed(1)}px)`,
            }}
          >
            {[
              {
                cn: '夏日海滩',
                en: 'BEACH',
                bg: '#EAF4F4',
                accent: '#0E7490',
                emoji: '🏖️ 🌊 🏄',
                banner: 'SUMMER WAVE',
              },
              {
                cn: '热血球场',
                en: 'ARENA',
                bg: '#F4F1E6',
                accent: COKE_RED,
                emoji: '⚽ 🏟️ 🔥',
                banner: 'GOAL!',
              },
              {
                cn: '挚友干杯',
                en: 'CHEERS',
                bg: '#F8EFE6',
                accent: '#B45309',
                emoji: '🥂 ✨ 🎸',
                banner: 'CHEERS!',
              },
            ].map((panel) => (
              <div
                key={panel.en}
                style={{
                  width: 880,
                  height: 640,
                  borderRadius: 18,
                  backgroundColor: CREAM,
                  border: `8px solid ${COKE_RED}`,
                  boxShadow: '0 32px 72px rgba(0,0,0,0.55)',
                  padding: '44px 52px',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                  <span style={{fontSize: 54, fontWeight: 900, color: '#241812'}}>{panel.cn}</span>
                  <span style={{fontSize: 34, fontWeight: 800, color: panel.accent, letterSpacing: 4}}>
                    {panel.en}
                  </span>
                </div>
                <div
                  style={{
                    flex: 1,
                    marginTop: 28,
                    borderRadius: 16,
                    backgroundColor: panel.bg,
                    border: `4px solid ${panel.accent}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 24,
                  }}
                >
                  <div
                    style={{
                      padding: '12px 44px',
                      borderRadius: 10,
                      backgroundColor: panel.accent,
                      color: '#FFFFFF',
                      fontSize: 56,
                      fontWeight: 900,
                      letterSpacing: 6,
                    }}
                  >
                    {panel.banner}
                  </div>
                  <div style={{fontSize: 82}}>{panel.emoji}</div>
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* Bottom Craft-Paper Subtitle Strip */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 58,
          transform: 'translateX(-50%)',
          padding: '16px 46px',
          borderRadius: 10,
          backgroundColor: 'rgba(248, 243, 232, 0.94)',
          border: `3px solid ${COKE_RED}`,
          boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
          fontSize: 32,
          fontWeight: 800,
          color: '#2B1810',
          whiteSpace: 'nowrap',
        }}
      >
        {sub}
      </div>
    </AbsoluteFill>
  );
};
