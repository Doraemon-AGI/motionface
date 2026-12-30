import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 排名攀升动效（Text Arena AI 大模型榜单 · Alibaba qwen3.5-max 攀升至第2）
 * 1080×1920 / 30fps / 240 frames (8.0s)
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "SF Pro Display", -apple-system, sans-serif';

interface ModelEntry {
  icon: string;
  color: string;
  lab: string;
  model: string;
  score: number;
}

const RIVALS: ModelEntry[] = [
  {icon: 'A', color: '#D97757', lab: 'Anthropic', model: 'claude-opus-4.6', score: 1509},
  {icon: '∞', color: '#2563EB', lab: 'Meta', model: 'muse-spark-1.1', score: 1490},
  {icon: 'G', color: '#3B82F6', lab: 'Google', model: 'gemini-3-pro', score: 1486},
  {icon: 'K', color: '#18181B', lab: 'Moonshot', model: 'kimi-k3-instruct', score: 1485},
  {icon: '◎', color: '#10A37F', lab: 'OpenAI', model: 'gpt-5.4-xhigh', score: 1483},
  {icon: 'X', color: '#111827', lab: 'SpaceXAI', model: 'grok-4.20-beta1', score: 1474},
  {icon: 'Z', color: '#4F46E5', lab: 'Z.ai', model: 'glm-5.2-max', score: 1469},
  {icon: 'B', color: '#1D4ED8', lab: 'Baidu', model: 'ernie-5.1', score: 1468},
  {icon: 'M', color: '#F97316', lab: 'Xiaomi', model: 'mimo-v2.5-pro', score: 1466},
  {icon: '🐳', color: '#2563EB', lab: 'DeepSeek', model: 'deepseek-v4-pre', score: 1458},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const climb = interpolate(f, [4, 92], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const heroSlot = interpolate(climb, [0, 1], [9, 1]);
  const heroScore = Math.round(interpolate(climb, [0, 1], [1460, 1496]));

  const pullOut = interpolate(f, [172, 208], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const scale = interpolate(pullOut, [0, 1], [1.48, 0.96]);
  const rotZ = interpolate(pullOut, [0, 1], [-11.5, 0]);
  const rotX = interpolate(pullOut, [0, 1], [13, 0]);
  const trackY = interpolate(climb, [0, 1], [-370, 115]);
  const ty = interpolate(pullOut, [0, 1], [trackY, 0]);

  const ROW_H = 84;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 45%, #E7E4DD 0%, #CBC6BC 68%, #ACA69B 100%)',
        fontFamily: FONT,
        overflow: 'hidden',
        perspective: '1200px',
        userSelect: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 84,
          top: 300,
          width: 912,
          height: 1260,
          borderRadius: 22,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 36px 90px rgba(20, 18, 15, 0.28)',
          padding: '36px 42px',
          boxSizing: 'border-box',
          transform: `translateY(${ty.toFixed(1)}px) scale(${scale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
          transformOrigin: 'center 420px',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{fontSize: 30, fontWeight: 800, color: '#111827'}}>Text Arena</span>
              <span
                style={{
                  padding: '3px 9px',
                  borderRadius: 6,
                  backgroundColor: '#F3F4F6',
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#4B5563',
                }}
              >
                Overall
              </span>
            </div>
            <div style={{marginTop: 6, fontSize: 13, color: '#6B7280'}}>
              Crowdsourced blind human preference Elo leaderboard · 142,800+ votes
            </div>
          </div>
          <div
            style={{
              padding: '7px 14px',
              borderRadius: 8,
              backgroundColor: '#111827',
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            Live Elo
          </div>
        </div>

        <div
          style={{
            marginTop: 26,
            paddingBottom: 10,
            borderBottom: '1.5px solid #E5E7EB',
            display: 'flex',
            fontSize: 13.5,
            fontWeight: 600,
            color: '#6B7280',
          }}
        >
          <span style={{width: 68}}>Lab Rank</span>
          <span style={{flex: 1}}>Lab / Model</span>
          <span style={{width: 150, textAlign: 'right'}}>Model Score ↓</span>
          <span style={{width: 105, textAlign: 'right'}}>CI (±)</span>
        </div>

        <div style={{position: 'relative', marginTop: 8, height: ROW_H * 11}}>
          {RIVALS.map((m, i) => {
            const shift =
              i === 0 ? 0 : interpolate(heroSlot, [i - 0.5, i + 0.5], [1, 0], CLAMP);
            const y = (i + shift) * ROW_H;
            const rank = Math.round(i + shift + 1);

            return (
              <div
                key={m.lab}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: y,
                  height: ROW_H - 4,
                  display: 'flex',
                  alignItems: 'center',
                  borderBottom: '1px solid #F3F4F6',
                  padding: '0 8px',
                }}
              >
                <span style={{width: 68, fontSize: 19, fontWeight: 700, color: '#4B5563'}}>
                  {rank}
                </span>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    backgroundColor: '#F3F4F6',
                    color: m.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                    fontWeight: 800,
                    marginRight: 14,
                  }}
                >
                  {m.icon}
                </div>
                <div style={{flex: 1}}>
                  <div style={{fontSize: 19, fontWeight: 700, color: '#111827'}}>{m.lab}</div>
                  <div style={{fontSize: 13, color: '#6B7280'}}>{m.model}</div>
                </div>
                <span style={{width: 150, textAlign: 'right', fontSize: 21, fontWeight: 700, color: '#1F2937'}}>
                  {m.score}
                </span>
                <span style={{width: 105, textAlign: 'right', fontSize: 13.5, color: '#9CA3AF'}}>
                  ±5
                </span>
              </div>
            );
          })}

          {/* Climbing Hero: Alibaba qwen3.5-max */}
          <div
            style={{
              position: 'absolute',
              left: -10,
              right: -10,
              top: heroSlot * ROW_H,
              height: ROW_H - 2,
              borderRadius: 14,
              background:
                'linear-gradient(90deg, rgba(220, 252, 231, 0.95) 0%, rgba(187, 247, 208, 0.98) 100%)',
              border: '2px solid #16A34A',
              boxShadow: '0 14px 30px rgba(22, 163, 74, 0.24)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 18px',
              zIndex: 10,
            }}
          >
            <span style={{width: 68, fontSize: 22, fontWeight: 900, color: '#15803D'}}>
              {Math.round(heroSlot + 1)}
            </span>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                backgroundColor: '#16A34A',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 17,
                fontWeight: 900,
                marginRight: 14,
              }}
            >
              Q
            </div>
            <div style={{flex: 1}}>
              <div style={{fontSize: 21, fontWeight: 800, color: '#064E3B'}}>Alibaba</div>
              <div style={{fontSize: 13.5, fontWeight: 600, color: '#15803D'}}>qwen3.5-max</div>
            </div>
            <span style={{width: 150, textAlign: 'right', fontSize: 26, fontWeight: 900, color: '#15803D'}}>
              {heroScore}
            </span>
            <span style={{width: 105, textAlign: 'right', fontSize: 14, fontWeight: 800, color: '#16A34A'}}>
              ±10 ↑
            </span>
          </div>
        </div>
      </div>

      {pullOut < 0.95 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            boxShadow: 'inset 0 0 140px 48px rgba(198, 192, 182, 0.8)',
            opacity: 1 - pullOut,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
