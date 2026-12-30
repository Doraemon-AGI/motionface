import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 图标墙展示（百模竞逐）
 * 1920×1080 / 30fps / 372 frames (12.4s)
 *
 * Deep cosmic-navy radial HUD backdrop topped with crisp title "百模竞逐".
 * 33 flagship global & Chinese AI brand badges appear in staggered kinetic waves
 * while the camera smoothly zooms out from an intimate 4-icon hero focus into the
 * full 4-row constellation matrix.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';

type Brand = {
  name: string;
  glyph: string;
  color: string;
  accent: string;
  row: number;
  col: number;
  delay: number;
};

const BRANDS: Brand[] = [
  // Row 0 (9 items)
  {name: 'OpenAI', glyph: '◎', color: '#E8F0F8', accent: '#74D2C8', row: 0, col: 0, delay: 18},
  {name: 'Anthropic', glyph: 'A\\', color: '#F3D7B6', accent: '#D99B66', row: 0, col: 1, delay: 34},
  {name: 'Google', glyph: 'G', color: '#4285F4', accent: '#EA4335', row: 0, col: 2, delay: 50},
  {name: 'Meta', glyph: '∞', color: '#3B82F6', accent: '#60A5FA', row: 0, col: 3, delay: 66},
  {name: 'DeepSeek', glyph: '◈', color: '#4F7DF3', accent: '#7FA5FF', row: 0, col: 4, delay: 82},
  {name: '通义千问', glyph: '✦', color: '#7C6CF6', accent: '#A89BFF', row: 0, col: 5, delay: 98},
  {name: 'Kimi', glyph: 'K', color: '#E2E8F0', accent: '#94A3B8', row: 0, col: 6, delay: 112},
  {name: '智谱', glyph: '❖', color: '#4EA8DE', accent: '#72EFDD', row: 0, col: 7, delay: 124},
  {name: '字节跳动', glyph: '川', color: '#38BDF8', accent: '#2DD4BF', row: 0, col: 8, delay: 136},

  // Row 1 (9 items)
  {name: 'MiniMax', glyph: '≈', color: '#F97316', accent: '#F43F5E', row: 1, col: 0, delay: 148},
  {name: 'xAI', glyph: 'X', color: '#F8FAFC', accent: '#CBD5E1', row: 1, col: 1, delay: 158},
  {name: 'Claude', glyph: '✳', color: '#F59E6B', accent: '#EA7C46', row: 1, col: 2, delay: 168},
  {name: 'Gemini', glyph: '✧', color: '#60A5FA', accent: '#A78BFA', row: 1, col: 3, delay: 176},
  {name: 'Grok', glyph: '⊘', color: '#E5E7EB', accent: '#9CA3AF', row: 1, col: 4, delay: 184},
  {name: 'Mistral', glyph: 'M', color: '#F59E0B', accent: '#EF4444', row: 1, col: 5, delay: 192},
  {name: '月之暗面', glyph: '◐', color: '#A5B4FC', accent: '#818CF8', row: 1, col: 6, delay: 199},
  {name: '豆包', glyph: '●', color: '#38BDF8', accent: '#818CF8', row: 1, col: 7, delay: 206},
  {name: '文心', glyph: '文', color: '#3B82F6', accent: '#22D3EE', row: 1, col: 8, delay: 212},

  // Row 2 (8 items, centered)
  {name: '腾讯混元', glyph: '元', color: '#2563EB', accent: '#38BDF8', row: 2, col: 0, delay: 218},
  {name: '阶跃星辰', glyph: '★', color: '#6366F1', accent: '#A855F7', row: 2, col: 1, delay: 224},
  {name: '零一万物', glyph: 'Yi', color: '#E2E8F0', accent: '#38BDF8', row: 2, col: 2, delay: 230},
  {name: 'NVIDIA', glyph: '◉', color: '#84CC16', accent: '#A3E635', row: 2, col: 3, delay: 236},
  {name: 'Perplexity', glyph: '⌘', color: '#2DD4BF', accent: '#38BDF8', row: 2, col: 4, delay: 242},
  {name: 'Midjourney', glyph: '⛵', color: '#E2E8F0', accent: '#94A3B8', row: 2, col: 5, delay: 248},
  {name: 'Stability AI', glyph: 'S', color: '#A855F7', accent: '#EC4899', row: 2, col: 6, delay: 254},
  {name: 'Runway', glyph: 'R', color: '#F1F5F9', accent: '#CBD5E1', row: 2, col: 7, delay: 260},

  // Row 3 (7 items, centered)
  {name: '商汤', glyph: 'S', color: '#38BDF8', accent: '#60A5FA', row: 3, col: 0, delay: 266},
  {name: 'DALL-E', glyph: '▤', color: '#34D399', accent: '#FBBF24', row: 3, col: 1, delay: 272},
  {name: 'Suno', glyph: '♫', color: '#F8FAFC', accent: '#F472B6', row: 3, col: 2, delay: 278},
  {name: 'Manus', glyph: '✋', color: '#E2E8F0', accent: '#94A3B8', row: 3, col: 3, delay: 284},
  {name: 'Devin', glyph: '◈', color: '#22D3EE', accent: '#34D399', row: 3, col: 4, delay: 290},
  {name: 'OpenClaw', glyph: '⬡', color: '#F87171', accent: '#FB923C', row: 3, col: 5, delay: 296},
  {name: 'Cursor', glyph: 'C', color: '#60A5FA', accent: '#818CF8', row: 3, col: 6, delay: 302},
];

const ROW_COUNTS = [9, 9, 8, 7];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Camera smoothly pulls back from hero cluster to full 4-row wall
  const camScale = interpolate(f, [20, 145, 250], [1.46, 1.18, 1.0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const camX = interpolate(f, [20, 145, 250], [340, 110, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const camY = interpolate(f, [20, 145, 250], [190, 75, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const titleOp = interpolate(f, [0, 18], [0, 1], CLAMP);

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 74% 74% at 50% 52%, #0C314D 0%, #061829 55%, #020A13 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* Background radial radar wireframe */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{position: 'absolute', inset: 0, opacity: 0.55}}
      >
        {[160, 290, 440, 610, 800].map((r, i) => (
          <ellipse
            key={i}
            cx={960}
            cy={560}
            rx={r}
            ry={r * 0.68}
            fill="none"
            stroke="#2E86B8"
            strokeWidth={i % 2 === 0 ? 1.2 : 0.7}
            strokeDasharray={i % 2 === 0 ? '14 10' : '4 14'}
            opacity={0.45}
            transform={`rotate(${(f * (i % 2 === 0 ? 0.08 : -0.06)).toFixed(2)} 960 560)`}
          />
        ))}
        {Array.from({length: 24}, (_, i) => {
          const a = (i * 15 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={960 + Math.cos(a) * 60}
              y1={560 + Math.sin(a) * 42}
              x2={960 + Math.cos(a) * 980}
              y2={560 + Math.sin(a) * 680}
              stroke="#246A94"
              strokeWidth={0.8}
              opacity={0.32}
            />
          );
        })}
      </svg>

      {/* Top Title */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          width: '100%',
          textAlign: 'center',
          fontSize: 54,
          fontWeight: 700,
          letterSpacing: 8,
          color: '#EFF7FF',
          textShadow: '0 0 24px rgba(84, 196, 255, 0.55)',
          opacity: titleOp,
          zIndex: 10,
        }}
      >
        百模竞逐
      </div>

      {/* Camera-controlled Icon Wall */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${camX.toFixed(1)}px, ${camY.toFixed(1)}px) scale(${camScale.toFixed(3)})`,
          transformOrigin: '50% 54%',
        }}
      >
        {BRANDS.map((b) => {
          if (f < b.delay) return null;
          const sp = spring({
            frame: f - b.delay,
            fps,
            config: {damping: 13, stiffness: 150},
          });
          const count = ROW_COUNTS[b.row];
          const spacingX = 186;
          const spacingY = 196;
          const rowStartX = 960 - ((count - 1) * spacingX) / 2;
          const x = rowStartX + b.col * spacingX;
          const y = 264 + b.row * spacingY;
          const breathe = 1 + Math.sin(f * 0.06 + b.col * 0.6 + b.row) * 0.025;

          return (
            <div
              key={b.name}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 150,
                height: 150,
                transform: `translate(-50%, -50%) scale(${(sp * breathe).toFixed(3)})`,
                opacity: interpolate(f - b.delay, [0, 10], [0, 1], CLAMP),
                borderRadius: 24,
                background:
                  'linear-gradient(155deg, rgba(16, 46, 76, 0.84) 0%, rgba(7, 22, 39, 0.92) 100%)',
                border: `1.5px solid rgba(118, 206, 255, 0.34)`,
                boxShadow: `0 14px 32px rgba(0, 8, 18, 0.62), inset 0 0 22px rgba(86, 188, 245, 0.14)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 18,
                  background: `radial-gradient(circle at 30% 30%, ${b.color}28 0%, ${b.accent}10 100%)`,
                  border: `1.5px solid ${b.color}66`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: b.glyph.length > 1 ? 26 : 36,
                  fontWeight: 800,
                  color: b.color,
                  textShadow: `0 0 16px ${b.accent}88`,
                }}
              >
                {b.glyph}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: '#DCEAF8',
                  letterSpacing: 0.4,
                  whiteSpace: 'nowrap',
                }}
              >
                {b.name}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
