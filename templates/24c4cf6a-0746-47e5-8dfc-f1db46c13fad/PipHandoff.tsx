import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const ease = Easing.inOut(Easing.cubic);
const kf = (f: number, input: number[], output: number[]) =>
  interpolate(f, input, output, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

/** 画中画旋落交接（1920×1080 / 30fps / 92 帧） */
export const PipHandoff: React.FC = () => {
  const f = useCurrentFrame();
  // 米白插画层：从全屏 → 旋转缩小落到右下角画中画
  const scale = kf(f, [22, 68], [1, 0.34]);
  const tx = kf(f, [22, 68], [0, 600]);
  const ty = kf(f, [22, 68], [0, 245]);
  const rot = kf(f, [22, 68], [0, -16]);
  const radius = kf(f, [22, 68], [0, 36]);
  const bgReveal = interpolate(f, [20, 46], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#141312', overflow: 'hidden', fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif'}}>
      {/* 底层：深色 WORKSPACE / CONTEXT 界面 */}
      <div style={{position: 'absolute', inset: 0, opacity: 0.35 + bgReveal * 0.65}}>
        <div style={{position: 'absolute', left: 44, top: 30, fontSize: 15, letterSpacing: 2, color: '#8e8d8a'}}>• WORKSPACE / CONTEXT</div>
        <div style={{position: 'absolute', left: 44, top: 100, width: 240, fontSize: 18, color: '#a5a4a0', lineHeight: 2.4}}>
          <div>• 素材与目标</div><div>• 人物与场景</div><div>• 内容分镜</div><div>• 镜头与节奏</div>
        </div>
        <div style={{position: 'absolute', left: 340, top: 96, fontSize: 28, fontWeight: 700, color: '#e8e7e2'}}>
          One continuous world, two contextual layers
        </div>
        <div style={{position: 'absolute', left: 340, top: 190, display: 'grid', gridTemplateColumns: 'repeat(2, 420px)', gap: 26}}>
          {[
            ['素材与目标', '定义视觉基调、配色与约束，让所有镜头共享同一套素材语言。'],
            ['人物与场景', '固定角色造型与空间关系，保证跨镜头连续性。'],
            ['内容分镜', '按节奏拆分镜头，明确每帧的构图与信息重点。'],
            ['镜头与节奏', '统一运镜与转场，形成连贯的画中画交接。'],
          ].map(([title, body], i) => (
            <div key={i} style={{background: '#1d1d1c', border: '1px solid #2e2e2c', borderRadius: 10, padding: '22px 24px', height: 200}}>
              <div style={{fontSize: 22, fontWeight: 700, color: '#efeee9', marginBottom: 14}}>{title}</div>
              <div style={{fontSize: 15, color: '#8f8e8a', lineHeight: 1.8}}>{body}</div>
              <div style={{marginTop: 14, height: 4, width: '68%', background: '#3a6ea8', borderRadius: 2, opacity: 0.65}} />
              <div style={{marginTop: 8, height: 4, width: '82%', background: '#3a3a38', borderRadius: 2}} />
            </div>
          ))}
        </div>
      </div>

      {/* 上层：米白插画 → 旋落为画中画 */}
      <div
        style={{
          position: 'absolute', left: 0, top: 0, width: 1920, height: 1080,
          background: '#f6f1e6',
          transformOrigin: 'center center',
          transform: `translate(${tx}px, ${ty}px) scale(${scale}) rotate(${rot}deg)`,
          borderRadius: radius,
          overflow: 'hidden',
          boxShadow: f > 30 ? '0 30px 80px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.5)' : 'none',
        }}
      >
        {/* 顶部一排小方框 */}
        <div style={{position: 'absolute', left: 180, top: 76, display: 'flex', gap: 90}}>
          {['#e7d9c6', '#cfe0f2', '#f0dac6', '#e5e0f2', '#cfe0f2'].map((c, i) => (
            <div key={i} style={{width: 92, height: 62, border: '2px solid #1d1d1b', background: c}} />
          ))}
        </div>
        <div style={{position: 'absolute', left: 46, top: 34, fontSize: 14, color: '#777'}}>WORKSPACE / CONTEXT</div>

        {/* 几何人物 */}
        <div style={{position: 'absolute', left: '50%', top: 170, transform: 'translateX(-50%)', width: 560, height: 720}}>
          {/* 蓝色身体 */}
          <div style={{position: 'absolute', left: 60, top: 300, width: 440, height: 420, borderRadius: '220px 220px 0 0', background: '#3b7cd3'}} />
          {/* 黑色宽檐帽 */}
          <div style={{position: 'absolute', left: 70, top: 96, width: 420, height: 110, borderRadius: '50%', background: '#1d1d1b'}} />
          {/* 橙色圆脸 */}
          <div style={{position: 'absolute', left: 145, top: 128, width: 270, height: 270, borderRadius: '50%', background: '#e8754d'}} />
          {/* 黑色竖条 */}
          <div style={{position: 'absolute', left: 266, top: 210, width: 28, height: 330, background: '#1d1d1b', borderRadius: 4}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
