import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Codex 文件夹工作流：收集、人工筛选与成果交付
 * 1080×1920 / 30fps / 540 frames (18.0s)
 *
 * Crisp dark-mode editorial vertical workflow explainer (#0C0D10 + acid-lime #A3E635):
 * 01 真实成品 ("这张图，只是其中一步。") -> 02 发出指令 ("重复的找图，交给 AI 协助。")
 * -> 03 批量收集 (Codex mascot feeds 60 cards into "候选图库" folder)
 * -> 04 人工筛选 (Human curation removes inconsistent style cards)
 * -> 05 图像生成 ("01 LoRA 训练 -> 02 Stable Diffusion 生图" + 3 motif results)
 * -> 06 整理交付 ("沿用结构，填入这次内容。" + Report card & delivery summary).
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const LIME = '#A3E635';

const LotusMotif: React.FC<{size: number; palette?: 'green' | 'gold' | 'indigo'}> = ({
  size,
  palette = 'green',
}) => {
  const colors =
    palette === 'green'
      ? {bg: '#F3EEE1', c1: '#2F6F4E', c2: '#A8423B', c3: '#C8A352'}
      : palette === 'gold'
        ? {bg: '#F4EDE0', c1: '#B57B2E', c2: '#7D3E28', c3: '#4A6B5C'}
        : {bg: '#ECEFF5', c1: '#2E4C7D', c2: '#C78A3B', c3: '#5A78A0'};
  return (
    <svg width={size} height={size} viewBox="-100 -100 200 200" style={{display: 'block'}}>
      <rect x={-100} y={-100} width={200} height={200} rx={14} fill={colors.bg} />
      <circle r={86} fill="none" stroke={colors.c1} strokeWidth={4} strokeDasharray="8 4" />
      <circle r={72} fill="none" stroke={colors.c2} strokeWidth={2.5} />
      {Array.from({length: 8}, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <path d="M 0 -24 C 22 -46, 22 -74, 0 -84 C -22 -74, -22 -46, 0 -24 Z" fill={colors.c1} opacity={0.86} />
          <path d="M 0 -30 C 12 -44, 12 -64, 0 -72 C -12 -64, -12 -44, 0 -30 Z" fill={colors.c3} opacity={0.9} />
        </g>
      ))}
      <circle r={34} fill={colors.c2} />
      <circle r={20} fill={colors.bg} />
      <circle r={10} fill={colors.c1} />
    </svg>
  );
};

const CodexBot: React.FC = () => (
  <div
    style={{
      width: 158,
      height: 158,
      borderRadius: 34,
      backgroundColor: '#1E2A4A',
      border: '5px solid #60A5FA',
      boxShadow: '0 16px 38px rgba(59, 130, 246, 0.35)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
    }}
  >
    <div style={{fontFamily: MONO, fontSize: 48, fontWeight: 900, color: '#E0F2FE'}}>&gt;_</div>
    <div style={{display: 'flex', gap: 22}}>
      <span style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: '#60A5FA'}} />
      <span style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: '#60A5FA'}} />
    </div>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 6 evenly-paced chapters of 90 frames each (540 frames total)
  const step = Math.min(5, Math.floor(f / 90));
  const lf = f - step * 90;

  const enter = spring({frame: lf, fps, config: {damping: 14, stiffness: 145}});

  const headers = [
    {num: '01 / 真实成品', h1: '这张图，', h2: '只是其中一步。', foot: '找图 → 训练 → 生图 → 报告'},
    {num: '02 / 发出指令', h1: '重复的找图，', h2: '交给 AI 协助。', foot: '确定风格后，收集对应候选图'},
    {num: '03 / 批量收集', h1: '先快一点，', h2: '再一张张补齐。', foot: 'Codex 小人把候选图扔进文件夹'},
    {num: '04 / 人工筛选', h1: '风格不一致，', h2: '就移出去。', foot: '我判断，小人演示移出的动作'},
    {num: '05 / 图像生成', h1: '筛选之后，', h2: '再训练、生图。', foot: 'LoRA 训练 → Stable Diffusion'},
    {num: '06 / 整理交付', h1: '沿用结构，', h2: '填入这次内容。', foot: '图片 + 过程材料 + 文案'},
  ];
  const cur = headers[step];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0C0E',
        fontFamily: FONT,
        color: '#F8FAFC',
        padding: '74px 72px',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: MONO,
          fontSize: 20,
          color: '#64748B',
          letterSpacing: 2,
          marginBottom: 42,
        }}
      >
        <span>个人 AI 实践</span>
        <span>WORKFLOW</span>
      </div>

      {/* Chapter Number & Two-Line Headline */}
      <div
        style={{
          fontFamily: MONO,
          fontSize: 24,
          fontWeight: 700,
          color: LIME,
          letterSpacing: 2,
          marginBottom: 18,
        }}
      >
        {cur.num}
      </div>
      <div
        style={{
          fontSize: 74,
          fontWeight: 900,
          lineHeight: 1.24,
          letterSpacing: 2,
          transform: `translateY(${((1 - enter) * 28).toFixed(1)}px)`,
          opacity: enter,
        }}
      >
        <div>{cur.h1}</div>
        <div>{cur.h2}</div>
      </div>

      {/* ================= MIDDLE INTERACTIVE STAGE ================= */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          top: 465,
          height: 980,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* STEP 0: 真实成品 */}
        {step === 0 && (
          <div
            style={{
              transform: `scale(${(0.88 + enter * 0.12).toFixed(3)})`,
              boxShadow: '0 36px 90px rgba(0, 0, 0, 0.72)',
              borderRadius: 24,
              overflow: 'hidden',
            }}
          >
            <LotusMotif size={760} palette="green" />
          </div>
        )}

        {/* STEP 1: 发出指令 (AI Chat Card) */}
        {step === 1 && (
          <div
            style={{
              width: '100%',
              height: 760,
              borderRadius: 34,
              backgroundColor: '#F7F7F5',
              color: '#18181B',
              padding: 46,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transform: `scale(${(0.9 + enter * 0.1).toFixed(3)})`,
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#71717A', fontWeight: 600}}>
              <span>AI 助手</span>
              <span>流程演示</span>
            </div>
            <div style={{fontSize: 42, fontWeight: 800, textAlign: 'center', color: '#27272A'}}>
              请帮我抓取对应图库
            </div>
            <div
              style={{
                border: '2px solid #E4E4E7',
                borderRadius: 22,
                backgroundColor: '#FFFFFF',
                padding: '28px 30px',
                boxShadow: '0 10px 28px rgba(0,0,0,0.06)',
              }}
            >
              <div style={{fontSize: 28, color: '#A1A1AA', marginBottom: 24}}>继续输入...</div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span style={{fontSize: 22, fontWeight: 700, color: '#52525B'}}>+ AI 助手 ▾</span>
                <span
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    backgroundColor: '#18181B',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                  }}
                >
                  ↑
                </span>
              </div>
            </div>
            <div style={{fontSize: 24, color: '#71717A'}}>正在思考{'.'.repeat((Math.floor(lf / 8) % 3) + 1)}</div>
          </div>
        )}

        {/* STEP 2 & 3: 批量收集 & 人工筛选 (Codex Bot + Candidate Folder) */}
        {(step === 2 || step === 3) && (
          <div style={{width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 46}}>
            {/* Top Status Tag */}
            <div
              style={{
                padding: '14px 36px',
                borderRadius: 999,
                backgroundColor: step === 2 ? LIME : '#F97316',
                color: '#090D08',
                fontSize: 28,
                fontWeight: 900,
              }}
            >
              {step === 2 ? '约 60 张候选' : '人工判断：这些风格不一致'}
            </div>

            <div style={{display: 'flex', alignItems: 'flex-end', gap: 36, position: 'relative'}}>
              <CodexBot />

              {/* Blue Folder with Emerging Motif Cards */}
              <div style={{position: 'relative', width: 580, height: 420}}>
                {/* 3 Cards popping into / out of folder */}
                {[
                  {x: 64, rot: -6, bad: false, icon: 'green' as const},
                  {x: 214, rot: 2, bad: step === 3, icon: 'gold' as const},
                  {x: 364, rot: 7, bad: false, icon: 'indigo' as const},
                ].map((card, i) => {
                  const flyOut = step === 3 && card.bad ? interpolate(lf, [22, 65], [0, -240], CLAMP) : 0;
                  const op = step === 3 && card.bad ? interpolate(lf, [35, 68], [1, 0], CLAMP) : 1;
                  return (
                    <div
                      key={i}
                      style={{
                        position: 'absolute',
                        left: card.x,
                        top: 26 + flyOut,
                        width: 165,
                        height: 165,
                        borderRadius: 18,
                        backgroundColor: '#FFFFFF',
                        padding: 10,
                        boxSizing: 'border-box',
                        border: card.bad ? '4px solid #EF4444' : '2px solid #CBD5E1',
                        transform: `rotate(${card.rot}deg)`,
                        opacity: op,
                        boxShadow: '0 14px 28px rgba(0,0,0,0.45)',
                      }}
                    >
                      <LotusMotif size={140} palette={card.icon} />
                    </div>
                  );
                })}

                {/* Folder Front Body */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 270,
                    borderRadius: 34,
                    background: 'linear-gradient(180deg, #74AEFA 0%, #4E8EF0 100%)',
                    boxShadow: '0 24px 60px rgba(59, 130, 246, 0.35)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 12,
                  }}
                >
                  <div style={{fontSize: 52, fontWeight: 900, color: '#FFFFFF'}}>候选图库</div>
                  <div style={{fontSize: 22, color: 'rgba(255,255,255,0.86)'}}>
                    {step === 2 ? '先批量收集，再人工筛选' : '保留风格一致的好图片'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: 图像生成 (LoRA -> SD -> 3 Generated Motifs) */}
        {step === 4 && (
          <div style={{width: '100%', display: 'flex', flexDirection: 'column', gap: 36}}>
            <div
              style={{
                borderRadius: 24,
                backgroundColor: '#16181D',
                border: '2px solid #272A32',
                padding: '34px 40px',
                fontSize: 40,
                fontWeight: 800,
              }}
            >
              <span style={{color: LIME, marginRight: 20, fontFamily: MONO}}>01</span>
              LoRA 训练
            </div>
            <div style={{textAlign: 'center', fontSize: 48, color: LIME, fontWeight: 900}}>↓</div>
            <div
              style={{
                borderRadius: 24,
                backgroundColor: '#16181D',
                border: '2px solid #272A32',
                padding: '34px 40px',
                fontSize: 40,
                fontWeight: 800,
              }}
            >
              <span style={{color: LIME, marginRight: 20, fontFamily: MONO}}>02</span>
              Stable Diffusion 生图
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14}}>
              {(['green', 'gold', 'indigo'] as const).map((pal, i) => (
                <div
                  key={pal}
                  style={{
                    borderRadius: 18,
                    overflow: 'hidden',
                    border: '2px solid rgba(255,255,255,0.18)',
                    transform: `scale(${interpolate(lf - i * 8, [0, 22], [0.8, 1], CLAMP).toFixed(3)})`,
                  }}
                >
                  <LotusMotif size={285} palette={pal} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: 整理交付 (Deliverable Report Card) */}
        {step === 5 && (
          <div style={{width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 38}}>
            <div
              style={{
                width: '100%',
                borderRadius: 30,
                backgroundColor: '#F5F4EE',
                color: '#18181B',
                padding: 40,
                boxSizing: 'border-box',
                transform: `scale(${(0.9 + enter * 0.1).toFixed(3)})`,
              }}
            >
              <div style={{fontSize: 34, fontWeight: 900, marginBottom: 28}}>图案生成 / 过程报告</div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 28}}>
                <LotusMotif size={255} palette="green" />
                <LotusMotif size={255} palette="gold" />
                <LotusMotif size={255} palette="indigo" />
              </div>
              <div style={{height: 16, width: '78%', borderRadius: 8, backgroundColor: '#D4D4D8', marginBottom: 14}} />
              <div style={{height: 16, width: '56%', borderRadius: 8, backgroundColor: '#E4E4E7'}} />
            </div>
            <div style={{fontSize: 38, fontWeight: 800, color: LIME, letterSpacing: 2}}>
              AI 生成 → 检查交付
            </div>
          </div>
        )}
      </div>

      {/* Bottom Summary Footer */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 108,
          borderTop: '2px solid #262930',
          paddingTop: 32,
          textAlign: 'center',
        }}
      >
        <div style={{fontSize: 32, fontWeight: 700, color: '#E2E8F0', letterSpacing: 1}}>
          {cur.foot}
        </div>
      </div>
    </AbsoluteFill>
  );
};
