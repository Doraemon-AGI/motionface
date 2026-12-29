import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame} from 'remotion';

const ease = Easing.inOut(Easing.cubic);
const kf = (f: number, input: number[], output: number[]) =>
  interpolate(f, input, output, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

const Pill: React.FC<{text: string; top: number; tone?: 'purple' | 'violet'}> = ({text, top, tone = 'purple'}) => (
  <div style={{position: 'absolute', left: '50%', top, transform: 'translateX(-50%)'}}>
    <div
      style={{
        padding: '7px 20px', borderRadius: 999,
        background: tone === 'purple' ? 'linear-gradient(90deg,#6d3fd6,#9b5cff)' : 'linear-gradient(90deg,#5b32b8,#8048e8)',
        border: '1px solid rgba(190,150,255,0.65)',
        color: '#fff', fontSize: 22, fontWeight: 700, letterSpacing: 1,
        boxShadow: '0 0 20px rgba(140,80,255,0.45)',
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  </div>
);

/** 一张卡拆成两类｜分类对比动效（1280×720 / 30fps / 87 帧） */
export const CardSplit: React.FC = () => {
  const f = useCurrentFrame();
  const split = spring({frame: Math.max(0, f - 34), fps: 30, config: {damping: 18, stiffness: 110}});
  const rightIn = spring({frame: Math.max(0, f - 40), fps: 30, config: {damping: 16, stiffness: 120}});
  const labelIn = interpolate(f, [46, 58], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const outro = interpolate(f, [76, 87], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const caption = f < 38 ? '它真正说明的是，' : '错误也分两种。';

  // 左卡：从居中大卡 → 左侧小卡
  const leftX = kf(f, [34, 60], [640, 355]);
  const leftY = kf(f, [34, 60], [360, 392]);
  const leftW = kf(f, [34, 60], [520, 290]);
  const leftH = kf(f, [34, 60], [210, 178]);
  const leftTitle = kf(f, [34, 60], [56, 32]);

  return (
    <AbsoluteFill style={{background: '#07070b', opacity: outro, fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif', overflow: 'hidden'}}>
      {/* 细网格 */}
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(120,90,180,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(120,90,180,0.06) 1px, transparent 1px)', backgroundSize: '36px 36px'}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 48% at 50% 50%, rgba(110,60,220,0.12), transparent 70%)'}} />
      {Array.from({length: 30}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: (i * 173 + 29) % 1260, top: (i * 97 + 41) % 700, width: 2, height: 2, borderRadius: '50%', background: 'rgba(180,150,255,0.45)'}} />
      ))}

      <Pill text="风险价值" top={28} />
      <Pill text="错误 ≠ 同一种风险" top={72} tone="violet" />

      {/* 左卡（原「错误」大卡） */}
      <div
        style={{
          position: 'absolute', left: leftX, top: leftY,
          width: leftW, height: leftH,
          transform: 'translate(-50%,-50%)',
          background: '#0a0a0e', border: '2px solid rgba(220,220,235,0.7)', borderRadius: 12,
          boxShadow: '0 0 30px rgba(130,70,255,0.28)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <div style={{fontSize: leftTitle, fontWeight: 800, color: '#f4f4fa', letterSpacing: 4}}>错误</div>
        {labelIn > 0 ? (
          <div style={{opacity: labelIn, textAlign: 'center', marginTop: 12}}>
            <div style={{fontSize: 20, fontWeight: 700, color: '#e6e6f0'}}>多 · 可撤回</div>
            <div style={{fontSize: 11, color: '#9b8fb8', letterSpacing: 1.2, marginTop: 4}}>LOW REVERSAL COST</div>
          </div>
        ) : null}
      </div>

      {/* 右卡（拆出的「少 · 高代价」） */}
      {rightIn > 0 ? (
        <div
          style={{
            position: 'absolute', left: 925 + (1 - rightIn) * 140, top: 392,
            width: 290, height: 178,
            transform: 'translate(-50%,-50%)',
            background: '#0a0a10', border: '2px solid #a96bff', borderRadius: 12,
            boxShadow: '0 0 42px rgba(150,80,255,0.55), inset 0 0 28px rgba(120,50,220,0.2)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            opacity: rightIn,
          }}
        >
          <div style={{fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: 1}}>少 · 高代价</div>
          <div style={{fontSize: 13, color: '#ff6b5a', letterSpacing: 1.2, marginTop: 10, fontWeight: 700}}>HIGH CONSEQUENCE</div>
        </div>
      ) : null}

      {/* 中央下方「两种错误」 */}
      {labelIn > 0 ? (
        <div style={{position: 'absolute', left: 640, top: 545, transform: 'translateX(-50%)', opacity: labelIn, fontSize: 40, fontWeight: 900, color: '#fff', letterSpacing: 3, textShadow: '0 0 24px rgba(150,80,255,0.6)'}}>
          两种错误
        </div>
      ) : null}

      {/* 底部字幕 */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 46, textAlign: 'center', fontSize: 24, fontWeight: 700, color: '#f2f2f8'}}>{caption}</div>
      {/* 底部细时间轴装饰 */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 16, background: 'linear-gradient(90deg,#2a1d3d,#4c3175,#2a1d3d)', opacity: 0.6}} />
    </AbsoluteFill>
  );
};
