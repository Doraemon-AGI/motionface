import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 星研链2026星火杯 (Evidence-First Research Agent Launch Film)
 * 1920×1080 / 30fps / 1200 frames (40.0s)
 *
 * Crisp minimalist ivory-studio (#F5F4EE) 3D geometric brand film anchored by a
 * luminous cobalt research orb across 8 clear chapters:
 * 1: "AI 可以一次给你十个选题"
 * 2: "星研链，不急着给答案"
 * 3: "先把条件问清楚"
 * 4: "检索、去重、逐条核验" (cobalt gate tunnel)
 * 5: "有了证据，才生成五个方向"
 * 6: "三条硬规则，压住虚高" (red cap line flattening inflated bars)
 * 7: "交付方案，也交代边界" (concentric orbital shields)
 * 8: "星研链 · 先找证据，再给结论"
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const BLUE = '#2563EB';

const CHAPTERS = [
  {en: 'WHY THIS DIRECTION?', cn: 'AI 可以一次给你十个选题', sub: '真正困难的是：这个方向，凭什么比那个好？'},
  {en: 'EVIDENCE FIRST', cn: '星研链，不急着给答案', sub: '先搜证据，再给结论'},
  {en: 'CONDITIONS BEFORE IDEAS', cn: '先把条件问清楚', sub: '研究目标 · 时间 · 算力 · 预算 · 风险偏好'},
  {en: 'SEARCH · DEDUP · VERIFY · CITE', cn: '检索、去重、逐条核验', sub: '汇成带编号的证据链'},
  {en: 'FIVE DIRECTIONS · ONE RULER', cn: '有了证据，才生成五个方向', sub: '用同一把尺子评分'},
  {en: 'HARD RULES, NOT REMINDERS', cn: '三条硬规则，压住虚高', sub: '评分可以复查，结论可以追溯'},
  {en: 'DELIVER WITH BOUNDARIES', cn: '交付方案，也交代边界', sub: '证据不足 · 明确边界 · 附确认条件'},
  {en: 'EVIDENCE-FIRST RESEARCH AGENT', cn: '星研链', sub: '先找证据，再给结论'},
];

const CobaltOrb: React.FC<{r?: number; yOffset?: number}> = ({r = 68, yOffset = 0}) => (
  <g transform={`translate(0, ${yOffset})`}>
    <defs>
      <radialGradient id="starOrb" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#93C5FD" />
        <stop offset="48%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </radialGradient>
    </defs>
    <circle r={r} fill="url(#starOrb)" />
  </g>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 8 chapters of 150 frames each (1200 frames total)
  const ch = Math.min(7, Math.floor(f / 150));
  const lf = f - ch * 150;
  const sp = spring({frame: lf, fps, config: {damping: 14, stiffness: 135}});
  const cur = CHAPTERS[ch];

  const barCapY = interpolate(lf, [25, 88], [0, 1], {...CLAMP, easing: Easing.inOut(Easing.cubic)});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F5F4EE',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#1E293B',
      }}
    >
      {/* Top Minimal Brand Navigation Bar */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 68,
          top: 44,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 20,
          fontWeight: 800,
          color: '#334155',
        }}
      >
        <span style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <span style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: BLUE}} />
          星研链
        </span>
        <div style={{display: 'flex', gap: 10}}>
          {CHAPTERS.map((_, i) => (
            <span
              key={i}
              style={{
                width: i === ch ? 32 : 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: i === ch ? BLUE : '#CBD5E1',
              }}
            />
          ))}
        </div>
      </div>

      {/* Central 3D Geometric Metaphor Canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: -90,
        }}
      >
        <svg width={960} height={540} viewBox="-480 -270 960 540">
          {/* Floor shadow */}
          <ellipse cx={0} cy={176} rx={240} ry={22} fill="rgba(30, 58, 138, 0.09)" />

          {/* Chapter 0, 1, 2: Portal Arch & Floating Cobalt Research Orb */}
          {(ch === 0 || ch === 1 || ch === 2) && (
            <g transform={`scale(${(0.85 + sp * 0.15).toFixed(3)})`}>
              <path
                d="M -115 150 L -115 -140 L 115 -140 L 115 150"
                fill="none"
                stroke="#60A5FA"
                strokeWidth={22}
                strokeLinejoin="round"
                opacity={ch === 0 ? 0.45 : 0.85}
              />
              <ellipse
                cx={0}
                cy={0}
                rx={168}
                ry={58}
                fill="none"
                stroke="#93C5FD"
                strokeWidth={4}
                transform={`rotate(${(f * 0.8).toFixed(1)})`}
              />
              <CobaltOrb r={66} yOffset={Math.sin(f * 0.08) * 10} />
            </g>
          )}

          {/* Chapter 3: Multi-Gate Verification Tunnel */}
          {ch === 3 && (
            <g>
              {[-100, -50, 0, 50, 100].map((dx, i) => (
                <path
                  key={i}
                  d={`M ${-130 + dx * 0.4} 150 L ${-130 + dx * 0.4} -145 L ${130 + dx * 0.4} -145 L ${130 + dx * 0.4} 150`}
                  fill="none"
                  stroke={i % 2 === 0 ? '#3B82F6' : '#93C5FD'}
                  strokeWidth={14}
                  opacity={0.75}
                />
              ))}
              <CobaltOrb r={62} />
            </g>
          )}

          {/* Chapter 4: Five Directions Under One Ruler */}
          {ch === 4 && (
            <g>
              <path d="M -210 150 L -210 -120 L 210 -120 L 210 150" fill="none" stroke="#60A5FA" strokeWidth={18} />
              <ellipse cx={0} cy={0} rx={180} ry={76} fill="none" stroke="#93C5FD" strokeWidth={3} />
              <CobaltOrb r={64} />
            </g>
          )}

          {/* Chapter 5: Three Hard Rules Capping Inflated Columns */}
          {ch === 5 && (
            <g>
              {[-220, -110, 0, 110, 220].map((x, i) => {
                const rawH = [120, 175, 225, 160, 110][i];
                const h = Math.min(rawH, interpolate(barCapY, [0, 1], [230, 155]));
                return (
                  <rect
                    key={i}
                    x={x - 36}
                    y={155 - h}
                    width={72}
                    height={h}
                    rx={12}
                    fill={i === 2 ? '#34D399' : '#2563EB'}
                    opacity={0.9}
                  />
                );
              })}
              {/* Hard crimson ceiling rule line */}
              <line
                x1={-310}
                y1={interpolate(barCapY, [0, 1], [-125, -4])}
                x2={310}
                y2={interpolate(barCapY, [0, 1], [-125, -4])}
                stroke="#EF4444"
                strokeWidth={6}
              />
              <CobaltOrb r={48} yOffset={-75} />
            </g>
          )}

          {/* Chapter 6: Concentric Boundary Rings */}
          {ch === 6 && (
            <g>
              {[195, 148, 102].map((r, i) => (
                <circle
                  key={i}
                  r={r}
                  fill="none"
                  stroke={i === 0 ? '#60A5FA' : '#3B82F6'}
                  strokeWidth={i === 0 ? 10 : 5}
                  strokeDasharray={i === 1 ? '40 18' : 'none'}
                  transform={`rotate(${(f * (i % 2 === 0 ? 0.6 : -0.8)).toFixed(1)})`}
                />
              ))}
              <CobaltOrb r={56} />
            </g>
          )}

          {/* Chapter 7: Brand Signature Finale */}
          {ch === 7 && (
            <g transform={`scale(${sp.toFixed(3)})`}>
              <circle r={126} fill="none" stroke="#93C5FD" strokeWidth={5} />
              <CobaltOrb r={74} />
            </g>
          )}
        </svg>
      </div>

      {/* Bottom Clean Editorial Title Stack */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 132,
          textAlign: 'center',
          opacity: sp,
          transform: `translateY(${((1 - sp) * 24).toFixed(1)}px)`,
        }}
      >
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 5, color: '#64748B', marginBottom: 14}}>
          {cur.en}
        </div>
        <div style={{fontSize: ch === 7 ? 88 : 66, fontWeight: 900, letterSpacing: 4, color: '#0F172A'}}>
          {cur.cn}
        </div>
        <div style={{fontSize: 26, color: '#64748B', marginTop: 18, letterSpacing: 2}}>
          {cur.sub}
        </div>
      </div>
    </AbsoluteFill>
  );
};
