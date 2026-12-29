import React from 'react';
import {interpolate, spring, useCurrentFrame} from 'remotion';
import {C} from './theme';

type Props = {start?: number; scale?: number; x?: number; y?: number; broken?: boolean; cardText?: string};

export const OmniBox: React.FC<Props> = ({start = 0, scale = 1, x = 0, y = 0, broken = false, cardText = '海边，女孩，电影感'}) => {
  const f = useCurrentFrame() - start;
  const rise = spring({frame: Math.max(0, f), fps: 30, config: {damping: 16, stiffness: 90}});
  const cardOut = interpolate(f, [18, 55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cardY = interpolate(cardOut, [0, 1], [10, 170]);
  const cardRot = interpolate(cardOut, [0, 1], [0, -8]);
  const cardOp = interpolate(f, [14, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const tilt = interpolate(f, [0, 60], [-10, -4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <div
      style={{
        position: 'absolute',
        left: 960 + x,
        top: 520 + y,
        width: 0,
        height: 0,
        transform: `scale(${scale})`,
      }}
    >
      {/* 桌面投影 */}
      <div style={{position: 'absolute', left: -220, top: 130, width: 460, height: 110, background: 'rgba(0,0,0,0.42)', filter: 'blur(28px)', borderRadius: '50%'}} />

      <div style={{position: 'absolute', left: -190, top: -230, perspective: 1200}}>
        <div
          style={{
            position: 'relative',
            width: 300,
            height: 300,
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt}deg) rotateY(-24deg) translateY(${(1 - rise) * 40}px)`,
            opacity: rise,
          }}
        >
          {/* 正面 */}
          <div
            style={{
              position: 'absolute', width: 300, height: 300,
              background: 'linear-gradient(150deg, #e8ddc2, #c9b892)',
              border: '2px solid #a8946e',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'inset 0 0 40px rgba(0,0,0,0.12)',
            }}
          >
            <div style={{fontSize: 76, fontWeight: 900, letterSpacing: 6, fontFamily: 'Georgia, serif', color: '#2b2620'}}>OMNI</div>
            <div style={{fontSize: 16, letterSpacing: 3, color: '#5a5044', marginTop: 2}}>AI VIDEO MODEL</div>
            <div style={{width: 186, height: 22, background: '#191612', marginTop: 40, borderRadius: 2}} />
            {broken ? (
              <div style={{position: 'absolute', right: 18, top: 18, width: 62, height: 62, border: '5px solid #c93b2b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-18deg)'}}>
                <div style={{width: 70, height: 6, background: '#c93b2b', transform: 'rotate(-45deg)'}} />
              </div>
            ) : null}
          </div>
          {/* 右侧面 */}
          <div
            style={{
              position: 'absolute', width: 110, height: 300, left: 300,
              transformOrigin: 'left center', transform: 'rotateY(90deg)',
              background: 'linear-gradient(180deg, #c0ae89, #9d8a68)',
              border: '2px solid #8c7a58',
            }}
          >
            {broken ? <div style={{position: 'absolute', left: 20, top: 110, width: 46, height: 120, background: '#7a6a4e', transform: 'rotate(6deg)'}} /> : null}
          </div>
          {/* 顶面 */}
          <div
            style={{
              position: 'absolute', width: 300, height: 110, top: -110,
              transformOrigin: 'bottom center', transform: 'rotateX(90deg)',
              background: 'linear-gradient(90deg, #efe5cd, #d6c6a3)',
              border: '2px solid #b09d79',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <div style={{width: 190, height: 14, background: '#1b1814', borderRadius: 2}} />
            <div style={{position: 'absolute', top: 34, fontSize: 13, letterSpacing: 4, color: '#7d6d52'}}>PROMPT IN</div>
          </div>
        </div>
      </div>

      {/* 飞出的提示词卡片 */}
      {!broken && cardOp > 0 ? (
        <div
          style={{
            position: 'absolute', left: 110, top: 30 + cardY,
            width: 340, height: 160,
            background: '#f5e7cb', border: '1px solid #cbb58d',
            transform: `rotate(${cardRot}deg) skewX(-4deg)`,
            opacity: cardOp,
            boxShadow: '0 18px 36px rgba(0,0,0,0.45)',
            padding: '16px 20px',
            boxSizing: 'border-box',
            fontFamily: '"PingFang SC", sans-serif',
          }}
        >
          <div style={{fontSize: 15, color: '#8b7b60', borderBottom: '1px solid #d8c6a2', paddingBottom: 8}}>一句话提示词</div>
          <div style={{fontSize: 24, color: '#2b2620', marginTop: 22, fontFamily: 'Kaiti, "KaiTi", serif', letterSpacing: 2}}>{cardText}</div>
        </div>
      ) : null}

      {/* 砸烂的盒子卡片 */}
      {broken ? (
        <div style={{position: 'absolute', left: -170, top: 160, width: 190, height: 110, background: '#f3e6cc', transform: 'rotate(-8deg) skewX(-6deg)', boxShadow: '0 10px 22px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 96, height: 96, border: '6px solid #c93b2b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 110, height: 7, background: '#c93b2b', transform: 'rotate(-45deg)'}} />
          </div>
        </div>
      ) : null}
    </div>
  );
};
