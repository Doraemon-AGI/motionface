import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 剪纸风 · 收益证据墙（视觉精修版）
 * 1920×1080 / 30fps / 180 frames (6.0s)
 *
 * Rich wooden desk backdrop scattered with colorful paper-cut banknotes along the top,
 * a live rolling revenue card ("到账 · 实时" climbing from ¥30,769 to ¥207,193,178),
 * a slide-in campaign stats card ("AI 赚钱经历征集"), and 12 Polaroid proof photos
 * slapping onto the board around them.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const NUM_FONT = '"DIN Alternate", "Bahnschrift", "Helvetica Neue", Arial, sans-serif';

const BANKNOTES: Array<{x: number; y: number; rot: number; bg: string; denom: string}> = [
  {x: -30, y: -15, rot: -16, bg: '#C66A56', denom: '50'},
  {x: 130, y: 24, rot: 14, bg: '#C96D59', denom: '100'},
  {x: 210, y: 95, rot: -10, bg: '#7E9B7B', denom: '20'},
  {x: 340, y: -20, rot: 8, bg: '#D1A661', denom: '50'},
  {x: 780, y: -18, rot: -14, bg: '#C86755', denom: '100'},
  {x: 880, y: 76, rot: 11, bg: '#7A9985', denom: '100'},
  {x: 1120, y: -12, rot: -12, bg: '#5C6BB8', denom: '20'},
  {x: 1290, y: 40, rot: 15, bg: '#C76857', denom: '100'},
  {x: 1460, y: -10, rot: -9, bg: '#6C9A82', denom: '10'},
  {x: 1640, y: 18, rot: 13, bg: '#5B6AB8', denom: '20'},
  {x: 1750, y: 85, rot: -11, bg: '#C86958', denom: '100'},
  {x: 50, y: 220, rot: -22, bg: '#6E9983', denom: '10'},
  {x: 1730, y: 230, rot: 19, bg: '#D0A45E', denom: '50'},
];

const POLAROIDS: Array<{
  x: number;
  y: number;
  rot: number;
  enter: number;
  kind: 'piggy' | 'receipt' | 'coin';
}> = [
  {x: 72, y: 452, rot: -9, enter: 62, kind: 'piggy'},
  {x: 268, y: 472, rot: 6, enter: 68, kind: 'receipt'},
  {x: 1435, y: 465, rot: -6, enter: 74, kind: 'coin'},
  {x: 1658, y: 448, rot: 8, enter: 80, kind: 'receipt'},
  {x: 132, y: 695, rot: 7, enter: 88, kind: 'coin'},
  {x: 360, y: 726, rot: -5, enter: 95, kind: 'piggy'},
  {x: 1365, y: 718, rot: 6, enter: 102, kind: 'piggy'},
  {x: 1612, y: 694, rot: -7, enter: 108, kind: 'receipt'},
  {x: 580, y: 816, rot: -4, enter: 115, kind: 'receipt'},
  {x: 865, y: 824, rot: 3, enter: 121, kind: 'piggy'},
  {x: 1138, y: 816, rot: -5, enter: 127, kind: 'coin'},
  {x: 1765, y: 838, rot: 9, enter: 133, kind: 'piggy'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Revenue counter climbs smoothly from ¥30,769 -> ¥207,193,178
  const revCurve = interpolate(f, [0, 24, 56, 100, 155, 179], [0, 0.22, 0.52, 0.78, 0.99, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.quad),
  });
  const revenue = Math.round(30769 + revCurve * (207193178 - 30769));

  // Top card shifts slightly up around frame 38 to make room for the second stats card
  const shiftUp = interpolate(f, [34, 48], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const topCardY = interpolate(shiftUp, [0, 1], [190, 108]);
  const topCardScale = interpolate(shiftUp, [0, 1], [1, 0.88]);

  // Second card ("AI 赚钱经历征集") enters frames 38..52
  const card2In = interpolate(f, [38, 52], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const statP = interpolate(f, [50, 155], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  const s1 = Math.round(208 * statP);
  const s2 = Math.round(42 * statP);
  const s3 = Math.round(436 * statP);
  const s4 = Math.round(112840 * statP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#5C381E',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Warm wood desk radial lighting & dark vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 78% 72% at 50% 44%, #9A663D 0%, #6A4123 56%, #3A2110 100%)',
        }}
      />

      {/* Scattered paper-cut banknotes */}
      {BANKNOTES.map((bn, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: bn.x,
            top: bn.y,
            width: 196,
            height: 98,
            borderRadius: 6,
            backgroundColor: bn.bg,
            border: '3px solid rgba(255, 244, 224, 0.42)',
            boxShadow: '0 8px 18px rgba(24, 12, 4, 0.35)',
            transform: `rotate(${bn.rot}deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px',
            boxSizing: 'border-box',
            color: 'rgba(255, 248, 232, 0.78)',
            fontFamily: NUM_FONT,
            fontWeight: 800,
            fontSize: 24,
          }}
        >
          <span>{bn.denom}</span>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              border: '2px solid rgba(255,248,232,0.45)',
            }}
          />
          <span>¥</span>
        </div>
      ))}

      {/* Polaroid Evidence Wall Cards */}
      {POLAROIDS.map((pl, idx) => {
        if (f < pl.enter) return null;
        const sp = spring({
          frame: f - pl.enter,
          fps,
          config: {damping: 12, stiffness: 210, mass: 0.65},
        });
        const sc = interpolate(sp, [0, 1], [1.35, 1]);
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: pl.x,
              top: pl.y,
              width: 168,
              height: 192,
              backgroundColor: '#FAF4E6',
              borderRadius: 6,
              padding: '12px 12px 30px',
              boxSizing: 'border-box',
              boxShadow: '0 14px 28px rgba(22, 10, 3, 0.45)',
              transform: `rotate(${pl.rot}deg) scale(${sc.toFixed(3)})`,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 4,
                backgroundColor:
                  pl.kind === 'piggy' ? '#FCE4EC' : pl.kind === 'coin' ? '#FFF4D4' : '#E3F2FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {pl.kind === 'piggy' && (
                <svg width={84} height={84} viewBox="0 0 84 84">
                  <circle cx={42} cy={46} r={26} fill="#F48FB1" />
                  <ellipse cx={42} cy={50} rx={10} ry={7} fill="#F06292" />
                  <circle cx={39} cy={50} r={2} fill="#880E4F" />
                  <circle cx={45} cy={50} r={2} fill="#880E4F" />
                  <circle cx={33} cy={38} r={2.6} fill="#4A148C" />
                  <circle cx={51} cy={38} r={2.6} fill="#4A148C" />
                  <circle cx={42} cy={18} r={8} fill="#FFB300" stroke="#F57F17" strokeWidth={2} />
                </svg>
              )}
              {pl.kind === 'coin' && (
                <svg width={84} height={84} viewBox="0 0 84 84">
                  <circle cx={42} cy={42} r={27} fill="#FFC107" stroke="#E65100" strokeWidth={3} />
                  <text
                    x={42}
                    y={51}
                    textAnchor="middle"
                    fontSize={28}
                    fontWeight={900}
                    fill="#B71C1C"
                  >
                    ¥
                  </text>
                </svg>
              )}
              {pl.kind === 'receipt' && (
                <svg width={84} height={84} viewBox="0 0 84 84">
                  <rect x={18} y={12} width={48} height={60} rx={6} fill="#FFFFFF" stroke="#64B5F6" strokeWidth={2.5} />
                  <rect x={25} y={22} width={34} height={6} rx={2} fill="#4CAF50" />
                  <rect x={25} y={34} width={28} height={4} rx={2} fill="#B0BEC5" />
                  <rect x={25} y={44} width={32} height={4} rx={2} fill="#B0BEC5" />
                  <circle cx={52} cy={58} r={6} fill="#FF7043" />
                </svg>
              )}
            </div>
          </div>
        );
      })}

      {/* Primary Paper-Cut Revenue Card ("到账 · 实时") */}
      <div
        style={{
          position: 'absolute',
          left: 510,
          top: topCardY,
          width: 900,
          height: 310,
          backgroundColor: '#F5ECDA',
          borderRadius: 10,
          boxShadow: '0 22px 48px rgba(24, 10, 2, 0.48), inset 0 0 0 2px #E5D6BA',
          padding: '32px 48px',
          boxSizing: 'border-box',
          transform: `rotate(-0.8deg) scale(${topCardScale.toFixed(3)})`,
          transformOrigin: 'center top',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontSize: 28, fontWeight: 700, color: '#4E3E2E', letterSpacing: 1}}>
            到账 · 实时
          </span>
          {/* Red circular verification stamp */}
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              border: '3px solid #C63A2B',
              color: '#C63A2B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              fontWeight: 800,
              transform: 'rotate(14deg)',
              opacity: 0.85,
            }}
          >
            核验
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            textAlign: 'right',
            fontFamily: NUM_FONT,
            fontSize: 108,
            fontWeight: 900,
            color: '#9F2019',
            letterSpacing: 1,
          }}
        >
          ¥{revenue.toLocaleString('en-US')}
        </div>
      </div>

      {/* Secondary Paper-Cut Stats Card ("AI 赚钱经历征集") */}
      {card2In > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 556,
            top: 438,
            width: 808,
            height: 315,
            backgroundColor: '#F5ECDA',
            borderRadius: 10,
            boxShadow: '0 22px 48px rgba(24, 10, 2, 0.48), inset 0 0 0 2px #E5D6BA',
            padding: '28px 42px',
            boxSizing: 'border-box',
            opacity: card2In,
            transform: `translateY(${((1 - card2In) * 38).toFixed(1)}px) rotate(0.5deg)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 4,
                backgroundColor: '#C63A2B',
                color: '#FFF8EE',
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              汇总
            </span>
            <span style={{fontSize: 30, fontWeight: 800, color: '#2E241B'}}>
              AI 赚钱经历征集
            </span>
          </div>

          <div
            style={{
              marginTop: 14,
              fontSize: 18,
              lineHeight: 1.5,
              color: '#6E5E4E',
              borderBottom: '1.5px dashed #D2C3A8',
              paddingBottom: 16,
            }}
          >
            真实案例归档与收益凭证抽样核验 · 多渠道独立变现记录实时入库
          </div>

          <div
            style={{
              marginTop: 22,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            {[
              {label: '有效样本', val: s1.toLocaleString('en-US')},
              {label: '细分赛道', val: s2.toLocaleString('en-US')},
              {label: '核验凭证', val: s3.toLocaleString('en-US')},
              {label: '样本均值 (¥)', val: s4.toLocaleString('en-US')},
            ].map((item) => (
              <div key={item.label}>
                <div style={{fontSize: 16, color: '#7D6D5C', marginBottom: 6}}>{item.label}</div>
                <div
                  style={{
                    fontFamily: NUM_FONT,
                    fontSize: 38,
                    fontWeight: 800,
                    color: '#2A2018',
                  }}
                >
                  {item.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
