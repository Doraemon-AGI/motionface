import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const ease = Easing.inOut(Easing.quad);

/** 鱼眼畸变效果（Fisheye + 摩尔纹 + 暗角）1080×1102 / 30fps / 60 帧 */
export const Fisheye: React.FC = () => {
  const f = useCurrentFrame();
  // 镜头缓慢左右摇摆
  const shiftX = interpolate(f, [0, 30, 60], [12, -14, 10], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const shiftY = interpolate(f, [0, 30, 60], [-6, 8, -4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  // 「浙大通」逐字高亮
  const h1 = f >= 22;
  const h2 = f >= 28;
  const h3 = f >= 34;
  const cursor = f >= 18 && f < 24;

  return (
    <AbsoluteFill style={{background: '#050505', overflow: 'hidden', fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif'}}>
      {/* 鱼眼弯曲的短信界面：上下边缘呈弧形 */}
      <div
        style={{
          position: 'absolute', left: -40, top: 110, width: 1160, height: 880,
          transform: `translate(${shiftX}px, ${shiftY}px) perspective(900px) rotateX(4deg)`,
          background: 'linear-gradient(180deg, #1c1c1e 0%, #242426 40%, #161618 100%)',
          borderRadius: '50% 50% 50% 50% / 16% 16% 14% 14%',
          boxShadow: '0 0 90px 40px rgba(0,0,0,0.95), inset 0 0 90px 24px rgba(0,0,0,0.7)',
          overflow: 'hidden',
        }}
      >
        {/* 顶部状态栏 */}
        <div style={{position: 'absolute', left: 36, top: 36, fontSize: 22, color: '#d8d8dc', fontWeight: 700}}>信息</div>
        <div style={{position: 'absolute', right: 44, top: 36, display: 'flex', gap: 10, alignItems: 'center', color: '#d8d8dc', fontSize: 20}}>
          <span>▂▄▆</span><span>◉</span><span style={{border: '2px solid #d8d8dc', borderRadius: 3, padding: '1px 4px', fontSize: 15}}>86</span>
        </div>

        {/* 头像 + 号码 */}
        <div style={{position: 'absolute', left: '50%', top: 96, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{width: 86, height: 86, borderRadius: '50%', background: 'linear-gradient(145deg,#d2d2d8,#8e8e96)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 30, height: 30, borderRadius: '50%', background: '#f0f0f2'}} />
            <div style={{position: 'absolute', width: 56, height: 26, borderRadius: '28px 28px 0 0', background: '#f0f0f2', marginTop: 34}} />
          </div>
          <div style={{fontSize: 22, color: '#b8b8be', marginTop: 12}}>10688037970779</div>
          <div style={{fontSize: 20, color: '#9a9aa0', marginTop: 18}}>信息 · 短信</div>
          <div style={{fontSize: 20, color: '#9a9aa0', marginTop: 4}}>前天 21:07</div>
        </div>

        {/* 短信正文 */}
        <div
          style={{
            position: 'absolute', left: 86, right: 86, top: 400,
            fontSize: 36, lineHeight: 1.7, color: '#f0f0f2', fontWeight: 500,
            letterSpacing: 0.5,
          }}
        >
          【浙江大学】欢迎您在 2026 年 09 月 04 日-2026 年 09 月 04 日访问紫金港校区。支付宝“
          {cursor ? <span style={{display: 'inline-block', width: 4, height: 38, background: '#ffd83a', verticalAlign: 'middle'}} /> : null}
          <span style={{background: h1 ? '#ffd83a' : 'transparent', color: h1 ? '#111' : '#f0f0f2', padding: '0 2px'}}>浙</span>
          <span style={{background: h2 ? '#ffd83a' : 'transparent', color: h2 ? '#111' : '#f0f0f2', padding: '0 2px'}}>大</span>
          <span style={{background: h3 ? '#ffd83a' : 'transparent', color: h3 ? '#111' : '#f0f0f2', padding: '0 2px'}}>通</span>
          ”小程序通行码或本人身份证进入校园。
        </div>
      </div>

      {/* 摩尔纹（细密斜纹） */}
      <div
        style={{
          position: 'absolute', inset: 0, opacity: 0.09, pointerEvents: 'none',
          backgroundImage: 'repeating-linear-gradient(89deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 4px)',
          mixBlendMode: 'overlay',
        }}
      />
      {/* 鱼眼暗角 */}
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 260px 120px #000', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
