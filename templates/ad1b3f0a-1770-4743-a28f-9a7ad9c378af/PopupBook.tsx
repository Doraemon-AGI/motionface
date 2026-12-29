import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame} from 'remotion';
import {Desk} from './Desk';
import {OmniBox} from './OmniBox';
import {PopupBookScene} from './PopupBookScene';
import {Subtitle} from './Subtitle';
import {C} from './theme';

const fade = (f: number, from: number, to: number, dur = 12) =>
  interpolate(f, [from, from + dur, to - dur, to], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

const SpeechBubble: React.FC<{side: 'left' | 'right'; label: string; color: string; icon: string; f: number}> = ({side, label, color, icon, f}) => {
  const p = spring({frame: Math.max(0, f), fps: 30, config: {damping: 12, stiffness: 110}});
  const left = side === 'left';
  return (
    <div style={{position: 'absolute', [left ? 'left' : 'right']: 180, top: 380, transform: `scale(${p}) translateY(${(1 - p) * 30}px)`}}>
      <div style={{width: 150, height: 96, borderRadius: '50%', background: color, border: '4px solid #f4ead6', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 28px rgba(0,0,0,0.4)'}}>
        <span style={{fontSize: 44, color: '#f4ead6', fontWeight: 800}}>{icon}</span>
        <div style={{position: 'absolute', bottom: -24, left: left ? 28 : 90, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `28px solid ${color}`, transform: 'rotate(14deg)'}} />
      </div>
      <div style={{marginTop: 46, width: 170, height: 76, background: '#f4ead6', border: '2px solid #cbb58d', transform: `rotate(${left ? -6 : 5}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700, color: C.ink, fontFamily: '"PingFang SC", sans-serif', boxShadow: '0 10px 20px rgba(0,0,0,0.4)'}}>
        {label}
      </div>
    </div>
  );
};

const PromptPlaque: React.FC<{f: number; label?: string}> = ({f, label = '视频生成提示词'}) => {
  const p = spring({frame: Math.max(0, f), fps: 30, config: {damping: 14, stiffness: 90}});
  return (
    <div
      style={{
        position: 'absolute', left: 960, top: 620,
        width: 660, height: 150, marginLeft: -330,
        transform: `translateY(${(1 - p) * 90}px) rotateX(54deg) rotateZ(-2deg)`,
        opacity: p,
        background: `linear-gradient(180deg, #124b5f, ${C.navy})`,
        border: `4px solid ${C.gold}`,
        boxShadow: '0 26px 48px rgba(0,0,0,0.55), inset 0 0 32px rgba(0,0,0,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: '"PingFang SC", sans-serif', fontSize: 52, fontWeight: 800, letterSpacing: 8, color: '#f4ead6',
      }}
    >
      {label}
    </div>
  );
};

const FlyingPapers: React.FC<{f: number}> = ({f}) => {
  const p = interpolate(f, [0, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {Array.from({length: 34}).map((_, i) => {
        const seed = i * 97;
        const x = (seed * 13 + f * (1.2 + (i % 5) * 0.4)) % 2100 - 90;
        const y = ((seed * 7 + f * (2.4 + (i % 4) * 0.7)) % 1300) - 120;
        const rot = (seed + f * (i % 2 ? 2 : -2)) % 360;
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: x, top: y,
              width: 86 + (i % 4) * 22, height: 108 + (i % 3) * 26,
              background: i % 7 === 0 ? '#e8d9ba' : '#f6ecd7',
              border: '2px solid #c9b28a',
              transform: `rotate(${rot}deg) skewX(${(i % 5) * 4}deg)`,
              opacity: p * (0.75 + (i % 3) * 0.08),
              boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
            }}
          >
            <div style={{height: 8, background: '#d9c6a2', margin: 12, width: '60%'}} />
            <div style={{height: 6, background: '#e2d3b5', margin: 8, width: '80%'}} />
            <div style={{height: 6, background: '#e2d3b5', margin: 8, width: '50%'}} />
          </div>
        );
      })}
    </div>
  );
};

export const PopupBook: React.FC = () => {
  const f = useCurrentFrame();
  // 镜头缓慢推进 / 呼吸
  const cam = interpolate(f, [0, 1146], [1.0, 1.045], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: C.deskDark, fontFamily: '"PingFang SC", sans-serif', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${cam})`}}>
        <Desk />

        {/* S1: OMNI 盒子 + 一句话提示词 (0 – 135) */}
        {f < 150 ? (
          <div style={{position: 'absolute', inset: 0, opacity: fade(f, 0, 150)}}>
            <OmniBox start={0} scale={1.05} />
          </div>
        ) : null}

        {/* S2: 空白立体书 + 我和 Gemini 对话 → 提示词牌匾 (135 – 270) */}
        {f >= 130 && f < 285 ? (
          <div style={{position: 'absolute', inset: 0, opacity: fade(f, 130, 285)}}>
            <PopupBookScene start={135} backdrop={false} tagCount={0} open={0} />
            <SpeechBubble side="left" label="我" color="#1d6b5b" icon="◎" f={f - 135} />
            <SpeechBubble side="right" label="✦Gemini" color="#c78a2c" icon="⧗" f={f - 145} />
            {f >= 185 ? <PromptPlaque f={f - 185} /> : null}
          </div>
        ) : null}

        {/* S3: 立体书展开 + 约束标签 + 胶片分镜 (270 – 675) */}
        {f >= 260 && f < 690 ? (
          <div style={{position: 'absolute', inset: 0, opacity: fade(f, 260, 690)}}>
            <PopupBookScene
              start={270}
              backdrop
              tagCount={f >= 310 ? Math.min(5, Math.floor((f - 310) / 55) + 1) : 0}
              shots={f >= 390}
              characters={f >= 390}
              open={1}
            />
          </div>
        ) : null}

        {/* S4: OMNI ≠ 立体书 (675 – 855) */}
        {f >= 660 && f < 870 ? (
          <div style={{position: 'absolute', inset: 0, opacity: fade(f, 660, 870)}}>
            <OmniBox start={675} scale={0.72} x={-460} y={-40} broken />
            <div
              style={{
                position: 'absolute', left: 880, top: 560, transform: 'translate(-50%, -50%) rotate(-8deg)', zIndex: 5,
                fontSize: 150, fontWeight: 900, color: C.red,
                textShadow: '0 8px 0 #7d1d14, 0 20px 30px rgba(0,0,0,0.5)',
                WebkitTextStroke: '6px #f6ecd7',
              }}
            >
              ≠
            </div>
            <PopupBookScene start={675} scale={0.82} x={470} y={-30} backdrop tagCount={5} shots characters />
          </div>
        ) : null}

        {/* S5: 纸片飞舞，提示词被淹没 (855 – 990) */}
        {f >= 845 && f < 1005 ? (
          <div style={{position: 'absolute', inset: 0, opacity: fade(f, 845, 1005)}}>
            <PromptPlaque f={f - 855} />
            <FlyingPapers f={f - 855} />
          </div>
        ) : null}

        {/* S6: 立体书重新浮现，脱颖而出 (990 – 1146) */}
        {f >= 980 ? (
          <div style={{position: 'absolute', inset: 0, opacity: fade(f, 980, 1146, 18)}}>
            <PopupBookScene start={990} backdrop tagCount={5} shots characters open={1} />
          </div>
        ) : null}
      </div>

      <Subtitle />
    </AbsoluteFill>
  );
};
