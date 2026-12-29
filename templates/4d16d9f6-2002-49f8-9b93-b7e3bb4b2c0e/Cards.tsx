import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {CARD_H, CARD_W, GOLD, MICRO, ORANGE, RED, WHITE} from './theme';

const Frame: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#0a0a0a'}) => (
  <div
    style={{
      width: CARD_W, height: CARD_H, background: bg,
      border: `7px solid ${WHITE}`, boxSizing: 'border-box',
      position: 'relative', overflow: 'hidden',
      boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
    }}
  >
    {children}
  </div>
);

/** 卡片 1 / 6：橙红窗光下用笔记本的人物 */
export const RedScene: React.FC<{variant?: 'wide' | 'close'}> = ({variant = 'wide'}) => (
  <Frame bg="#2a0804">
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(100deg, #9c1a08 0%, #e64610 42%, #3a0a04 100%)'}} />
    {/* 窗格暖光 */}
    <div style={{position: 'absolute', left: variant === 'close' ? 60 : 130, top: 0, width: variant === 'close' ? 210 : 150, height: '100%', background: 'linear-gradient(180deg, #ffb338, #ff6a00)', opacity: 0.85, filter: 'blur(2px)'}} />
    {[0, 1, 2].map((i) => (
      <div key={i} style={{position: 'absolute', left: variant === 'close' ? 60 : 130, top: 40 + i * 92, width: variant === 'close' ? 210 : 150, height: 6, background: '#3a0a04', opacity: 0.75}} />
    ))}
    {/* 城市剪影 */}
    <div style={{position: 'absolute', right: 0, bottom: 0, width: '55%', height: '48%', background: 'linear-gradient(180deg, rgba(60,10,4,0.1), #1a0402)', clipPath: 'polygon(0 40%, 18% 22%, 32% 35%, 55% 12%, 72% 30%, 100% 18%, 100% 100%, 0 100%)'}} />
    {/* 人物剪影 */}
    <div style={{position: 'absolute', left: variant === 'close' ? 210 : 250, bottom: 34, width: 130, height: 150, background: '#120403', borderRadius: '70px 70px 20px 20px'}}>
      <div style={{position: 'absolute', left: 38, top: -34, width: 54, height: 58, borderRadius: '50%', background: '#120403'}} />
    </div>
    {/* 笔记本电脑 */}
    <div style={{position: 'absolute', left: variant === 'close' ? 175 : 215, bottom: 34, width: 170, height: 70, background: '#1b0705', transform: 'skewX(-14deg)', borderTop: '8px solid #3a1209'}} />
    {/* 右侧小字 */}
    <div style={{position: 'absolute', right: 26, bottom: 40, width: 130, color: '#f4e3d5', fontFamily: MICRO, lineHeight: 1.45, opacity: 0.9}}>
      In today's fast-paced world, capturing attention
    </div>
    {/* 暗角 */}
    <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 90px 30px rgba(0,0,0,0.55)'}} />
  </Frame>
);

/** 卡片 2：金色光环人像 */
export const HaloScene: React.FC = () => (
  <Frame bg="#070707">
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 38%, rgba(255,140,0,0.14), transparent 60%)'}} />
    <div style={{position: 'absolute', left: '50%', top: 44, width: 126, height: 126, marginLeft: -63, borderRadius: '50%', background: GOLD, boxShadow: '0 0 48px 18px rgba(255,175,30,0.75)'}} />
    <div style={{position: 'absolute', left: '50%', top: 80, width: 94, height: 160, marginLeft: -47, background: '#0b0b0b', borderRadius: '48px 48px 12px 12px', clipPath: 'polygon(18% 0, 82% 0, 100% 100%, 0 100%)'}} />
    <div style={{position: 'absolute', left: '50%', top: 56, width: 58, height: 64, marginLeft: -29, borderRadius: '50%', background: '#0b0b0b'}} />
    <div style={{position: 'absolute', left: 34, top: 150, width: 110, color: '#dedede', fontFamily: MICRO, lineHeight: 1.4}}>eyes followers</div>
    <div style={{position: 'absolute', right: 30, top: 66, width: 120, color: '#dedede', fontFamily: MICRO, lineHeight: 1.4, textAlign: 'right'}}>with your unique perspective</div>
  </Frame>
);

/** 卡片 3：U.G.C. 橙色大字 */
export const UgcScene: React.FC<{show?: boolean}> = ({show = true}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [280, 310], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Frame bg={show ? '#1a0603' : '#070707'}>
      {show ? (
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 45% 55%, rgba(255,96,0,0.35), #140402 72%)'}}>
          <div
            style={{
              position: 'absolute', left: 22, top: '50%', transform: `translateY(-50%) scale(${0.94 + p * 0.06})`,
              fontSize: 156, fontWeight: 900, fontFamily: 'Impact, "Arial Black", sans-serif',
              letterSpacing: -6, color: ORANGE,
              textShadow: '0 0 34px rgba(255,90,0,0.7), 0 0 8px rgba(255,140,30,0.9)',
              opacity: p,
            }}
          >
            U.G.C.
          </div>
        </div>
      ) : null}
    </Frame>
  );
};

/** 卡片 4：白色文案卡 + 逐行动画 + 橙色按钮 + 鼠标 */
export const WhiteScene: React.FC<{progress?: number}> = ({progress = 1}) => {
  const f = useCurrentFrame();
  const showBody = progress > 0.2;
  const showBtn = progress > 0.5;
  const btnW = showBtn ? interpolate(f, [420, 455], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const cursorX = 240 + interpolate(f % 180, [0, 90, 180], [0, 34, 0]);
  const cursorY = 246 + interpolate(f % 180, [0, 90, 180], [0, 8, 0]);
  return (
    <Frame bg={WHITE}>
      <div style={{position: 'absolute', left: 36, top: 28, fontSize: 12, color: ORANGE, fontWeight: 700, letterSpacing: 0.6}}>Lifestyle Brand</div>
      <div style={{position: 'absolute', left: 36, top: 52, fontSize: 38, fontWeight: 900, lineHeight: 1.06, color: '#141414', fontFamily: '"Helvetica Neue", Arial, sans-serif'}}>
        Lifestyle Brand<br />Collaboration
      </div>
      <div style={{position: 'absolute', left: 36, top: 146, fontSize: 13, fontWeight: 800, color: '#141414'}}>About the campaign</div>
      {showBody ? (
        <div style={{position: 'absolute', left: 36, top: 168, width: 430, fontSize: 11, lineHeight: 1.65, color: '#333'}}>
          We're partnering with select creators to share our latest collection.<br />
          Create engaging content with a distinct call to action.
        </div>
      ) : null}
      {showBtn ? (
        <div style={{position: 'absolute', left: 36, top: 246, width: 430 * btnW, height: 26, background: ORANGE, borderRadius: 2}} />
      ) : null}
      <svg width="18" height="22" viewBox="0 0 18 22" style={{position: 'absolute', left: cursorX, top: cursorY}}>
        <path d="M1 1 L1 18 L6 13 L9 20 L12 19 L9 12 L15 12 Z" fill="#111" stroke="#fff" strokeWidth="1.2" />
      </svg>
    </Frame>
  );
};

/** 卡片 5：橙色光晕手机 */
export const PhoneScene: React.FC = () => (
  <Frame bg="#080808">
    <div style={{position: 'absolute', left: 60, top: 20, width: 240, height: 280, background: 'radial-gradient(ellipse at 50% 50%, rgba(255,110,0,0.95), rgba(220,50,0,0.35) 46%, transparent 72%)', filter: 'blur(8px)'}} />
    <div
      style={{
        position: 'absolute', left: 130, top: 48, width: 92, height: 212,
        borderRadius: 18, background: 'linear-gradient(160deg, #2b2622, #0d0c0b)',
        border: '2px solid #4a3830', transform: 'rotate(-12deg)',
        boxShadow: '0 0 24px rgba(255,110,0,0.55), inset 0 0 12px rgba(255,120,20,0.2)',
      }}
    >
      <div style={{position: 'absolute', left: 10, top: 12, width: 34, height: 34, borderRadius: 9, background: '#151312', border: '1px solid #3c3029'}}>
        {[[4, 4], [18, 4], [4, 18]].map(([l, t], i) => <div key={i} style={{position: 'absolute', left: l, top: t, width: 11, height: 11, borderRadius: '50%', background: '#0a0908', border: '1px solid #5a4438'}} />)}
      </div>
      <div style={{position: 'absolute', left: '50%', top: '52%', width: 16, height: 16, marginLeft: -8, borderRadius: '50%', background: '#2a241f'}} />
    </div>
    <div style={{position: 'absolute', right: 28, top: 132, width: 150, color: '#e8e8e8', fontFamily: MICRO, lineHeight: 1.45, textAlign: 'right'}}>
      with the ever-growing<br />number of handheld devices
    </div>
  </Frame>
);
