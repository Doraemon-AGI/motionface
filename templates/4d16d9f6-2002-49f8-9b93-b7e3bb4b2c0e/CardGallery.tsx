import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {HaloScene, PhoneScene, RedScene, UgcScene, WhiteScene} from './Cards';
import {BG, CARD_H, CARD_W, GAP_X, GAP_Y} from './theme';

const ease = Easing.inOut(Easing.cubic);
const kf = (f: number, input: number[], output: number[]) =>
  interpolate(f, input, output, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

/** 六卡片 · 连续运镜空间画廊（1920×1080 / 60fps / 776 帧） */
export const CardGallery: React.FC = () => {
  const f = useCurrentFrame();
  const scale = kf(f, [0, 120, 300, 500, 680, 776], [0.94, 1.06, 1.26, 1.48, 1.68, 1.75]);
  const x = kf(f, [0, 120, 300, 500, 680, 776], [210, 110, -70, -230, -310, -330]);
  const y = kf(f, [0, 120, 300, 500, 680, 776], [70, 36, 0, -40, -140, -152]);
  const rotZ = kf(f, [0, 120, 300, 500, 680, 776], [-8, -5, -1.5, -0.4, 0, 0]);
  const rotX = kf(f, [0, 120, 300, 500, 680, 776], [6, 4, 2, 0.5, 0, 0]);
  const rotY = kf(f, [0, 120, 300, 500, 680, 776], [-3, -2, -0.6, 0, 0, 0]);

  const ugcVisible = f >= 280;
  const whiteProgress = interpolate(f, [330, 430, 500], [0, 0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      {/* 极轻的环境光 */}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(255,110,30,0.05), transparent 70%)'}} />

      <div
        style={{
          position: 'absolute', left: '50%', top: '50%',
          width: (CARD_W + GAP_X) * 3 - GAP_X,
          height: (CARD_H + GAP_Y) * 2 - GAP_Y,
          marginLeft: -((CARD_W + GAP_X) * 3 - GAP_X) / 2,
          marginTop: -((CARD_H + GAP_Y) * 2 - GAP_Y) / 2,
          perspective: 1600,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(3, ${CARD_W}px)`,
            gridTemplateRows: `repeat(2, ${CARD_H}px)`,
            columnGap: GAP_X,
            rowGap: GAP_Y,
            transformStyle: 'preserve-3d',
            transform: `translate(${x}px, ${y}px) scale(${scale}) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
          }}
        >
          <RedScene />
          <HaloScene />
          <UgcScene show={ugcVisible} />
          <WhiteScene progress={whiteProgress} />
          <PhoneScene />
          <RedScene variant="close" />
        </div>
      </div>

      {/* 细微暗角 */}
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 220px 60px rgba(0,0,0,0.55)', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
