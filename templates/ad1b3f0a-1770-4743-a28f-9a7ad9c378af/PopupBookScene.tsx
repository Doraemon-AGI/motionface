import React from 'react';
import {interpolate, spring, useCurrentFrame} from 'remotion';
import {C, SHOTS, TAGS} from './theme';

type Props = {
  start?: number;
  scale?: number;
  x?: number;
  y?: number;
  /** 是否已展开夜景背板 */
  backdrop?: boolean;
  /** 底部约束标签落位进度 0..5 */
  tagCount?: number;
  /** 是否展示四张胶片分镜卡 */
  shots?: boolean;
  /** 是否展示弹窗人物 */
  characters?: boolean;
  /** 书页打开角度 0..1 */
  open?: number;
};

const MoonBackdrop: React.FC = () => (
  <div
    style={{
      position: 'absolute', left: 0, top: 0, width: 940, height: 520,
      background: `linear-gradient(180deg, #0b3b3a 0%, #175c52 52%, #c78d55 88%, #e0aa6b 100%)`,
      border: '12px solid #0b3030',
      boxSizing: 'border-box',
      overflow: 'hidden',
      boxShadow: '0 22px 44px rgba(0,0,0,0.45)',
    }}
  >
    {/* 星星 */}
    {Array.from({length: 26}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: (i * 137 + 41) % 910, top: (i * 73 + 19) % 250, width: 3, height: 3, borderRadius: '50%', background: 'rgba(255,245,210,0.65)'}} />
    ))}
    {/* 月亮 */}
    <div style={{position: 'absolute', left: 250, top: 54, width: 170, height: 170, borderRadius: '50%', background: C.moon, boxShadow: '0 0 60px rgba(245,233,200,0.35)'}}>
      {[[40, 50, 22], [105, 42, 14], [75, 105, 26], [128, 112, 12]].map(([l, t, s], i) => (
        <div key={i} style={{position: 'absolute', left: l, top: t, width: s, height: s, borderRadius: '50%', background: 'rgba(214,198,158,0.45)'}} />
      ))}
    </div>
    {/* 远山 */}
    <svg viewBox="0 0 940 220" style={{position: 'absolute', left: 0, bottom: 120, width: '100%', height: 220}}>
      <path d="M0 160 Q120 90 240 150 T480 130 T720 155 T940 110 L940 220 L0 220Z" fill="#1b4b46" />
      <path d="M0 185 Q160 130 320 175 T640 160 T940 175 L940 220 L0 220Z" fill="#123935" />
    </svg>
    {/* 海面 */}
    <div style={{position: 'absolute', left: 0, bottom: 96, width: 940, height: 96, background: 'linear-gradient(180deg, #0f3f3e, #092b2b)'}} />
    {[0, 1, 2, 3, 4].map((i) => (
      <div key={i} style={{position: 'absolute', left: 320 - i * 6, bottom: 166 - i * 14, width: 56 + i * 12, height: 3, background: 'rgba(245,233,200,0.32)'}} />
    ))}
    {/* 彩色小屋 */}
    <div style={{position: 'absolute', left: 58, bottom: 210, display: 'flex', gap: 4}}>
      {['#d85a4a', '#f0b65a', '#8fd18a', '#e4d47c', '#b95aa8', '#e99a4a'].map((col, i) => (
        <div key={i} style={{width: 34, height: 56, background: '#f6e8c8', borderTop: `18px solid ${col}`, borderLeft: '2px solid #2b2620', borderRight: '2px solid #2b2620', borderBottom: '2px solid #2b2620'}} />
      ))}
    </div>
    {/* 灯塔与光束 */}
    <div style={{position: 'absolute', right: 120, bottom: 96, width: 0, height: 0}}>
      <div style={{position: 'absolute', left: -240, top: -128, width: 260, height: 110, background: 'linear-gradient(90deg, rgba(247,232,180,0), rgba(247,232,180,0.85))', clipPath: 'polygon(100% 50%, 0% 0%, 0% 100%)'}} />
      <div style={{position: 'absolute', left: 0, top: -116, width: 44, height: 140, background: 'repeating-linear-gradient(180deg, #f4ead2 0 26px, #cf4234 26px 52px)', border: '2px solid #2b2620'}} />
      <div style={{position: 'absolute', left: -4, top: -134, width: 52, height: 22, background: '#c93b2b', borderRadius: '4px 4px 0 0'}} />
      <div style={{position: 'absolute', left: 130, top: -56, width: 0, height: 0, borderLeft: '30px solid #c93b2b', borderTop: '16px solid transparent', borderBottom: '16px solid transparent'}} />
    </div>
    {/* 前景草丛 */}
    <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: 96, background: '#1c5e4f'}} />
    {Array.from({length: 10}).map((_, i) => (
      <div key={i} style={{position: 'absolute', left: i * 96, bottom: 84, width: 96, height: 44, borderRadius: '50% 50% 0 0', background: '#2a8068'}} />
    ))}
  </div>
);

const ShotCard: React.FC<{shot: (typeof SHOTS)[number]; index: number; f: number}> = ({shot, index, f}) => {
  const p = spring({frame: Math.max(0, f - index * 12), fps: 30, config: {damping: 14, stiffness: 110}});
  return (
    <div
      style={{
        width: 172, height: 128,
        background: '#f4ead6',
        border: '3px solid #2b2620',
        padding: '14px 10px 8px',
        boxSizing: 'border-box',
        transform: `translateY(${(1 - p) * 90}px) rotate(${(index - 1.5) * 1.5}deg)`,
        opacity: p,
        boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#7a6b52', marginBottom: 4}}>
        <span>{shot.title}</span><span>{shot.year}</span>
      </div>
      <div style={{position: 'relative', width: '100%', height: 80, background: `linear-gradient(180deg, ${shot.sky[0]}, ${shot.sky[1]})`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', bottom: 0, width: '100%', height: 22, background: shot.ground}} />
        {shot.kind === 'train' ? <div style={{position: 'absolute', left: 18, bottom: 16, width: 84, height: 22, background: '#1b1512', borderRadius: 3}}><div style={{position: 'absolute', left: 8, top: 6, width: 14, height: 10, background: '#e8a45c'}} /><div style={{position: 'absolute', right: 8, top: 6, width: 14, height: 10, background: '#e8a45c'}} /></div> : null}
        {shot.kind === 'rocket' ? <div style={{position: 'absolute', left: 72, bottom: 14, width: 16, height: 46, background: '#f4ead6', clipPath: 'polygon(50% 0, 100% 70%, 100% 100%, 0 100%, 0 70%)'}} /> : null}
        {shot.kind === 'city' ? <div style={{position: 'absolute', left: 12, bottom: 18, display: 'flex', gap: 4}}>{[22, 36, 18, 30, 24].map((h, i) => <div key={i} style={{width: 16, height: h, background: '#274a78'}} />)}</div> : null}
        {shot.kind === 'wind' ? <div style={{position: 'absolute', left: 30, bottom: 18, display: 'flex', gap: 18}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 4, height: 50, background: '#e4ebe8', position: 'relative'}}><div style={{position: 'absolute', left: -12, top: -8, width: 28, height: 4, background: '#e4ebe8', transform: 'rotate(35deg)'}} /></div>)}</div> : null}
      </div>
    </div>
  );
};

const Girl: React.FC = () => (
  <div style={{position: 'absolute', right: 60, bottom: 130, width: 74, height: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{width: 54, height: 54, borderRadius: '50%', background: '#f2d5b2', border: '3px solid #2b2620', position: 'relative'}}>
      <div style={{position: 'absolute', left: -3, top: -3, width: 60, height: 28, borderRadius: '28px 28px 0 0', background: '#2b2620'}} />
      <div style={{position: 'absolute', left: 12, top: 28, width: 5, height: 5, borderRadius: '50%', background: '#2b2620'}} />
      <div style={{position: 'absolute', right: 12, top: 28, width: 5, height: 5, borderRadius: '50%', background: '#2b2620'}} />
    </div>
    <div style={{width: 64, height: 54, background: '#e2b63c', border: '3px solid #2b2620', borderRadius: '4px'}} />
    <div style={{display: 'flex', gap: 8}}><div style={{width: 16, height: 24, background: '#2b5470'}} /><div style={{width: 16, height: 24, background: '#2b5470'}} /></div>
    <div style={{display: 'flex', gap: 8}}><div style={{width: 18, height: 10, background: '#c93b2b', borderRadius: 3}} /><div style={{width: 18, height: 10, background: '#c93b2b', borderRadius: 3}} /></div>
  </div>
);

export const PopupBookScene: React.FC<Props> = ({
  start = 0, scale = 1, x = 0, y = 0,
  backdrop = true, tagCount = 0, shots = false, characters = false, open = 1,
}) => {
  const f = useCurrentFrame() - start;
  const rise = spring({frame: Math.max(0, f), fps: 30, config: {damping: 16, stiffness: 80}});
  const bd = spring({frame: Math.max(0, f - 12), fps: 30, config: {damping: 14, stiffness: 70}});
  const pageOpen = interpolate(open, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <div style={{position: 'absolute', left: 960 + x, top: 560 + y, width: 0, height: 0, transform: `scale(${scale})`}}>
      {/* 桌面投影 */}
      <div style={{position: 'absolute', left: -540, top: 180, width: 1080, height: 180, background: 'rgba(0,0,0,0.46)', filter: 'blur(34px)', borderRadius: '50%'}} />

      <div style={{position: 'absolute', left: -480, top: -320, perspective: 1500, transformStyle: 'preserve-3d'}}>
        {/* 立体书整体：轻微俯视倾角 */}
        <div style={{position: 'relative', width: 960, height: 600, transformStyle: 'preserve-3d', transform: `rotateX(12deg) rotateY(${(1 - rise) * -8}deg) translateY(${(1 - rise) * 60}px)`, opacity: rise}}>
          {/* 背板夜景 */}
          {backdrop ? (
            <div style={{position: 'absolute', left: 10, top: 0, width: 940, height: 520, transformOrigin: 'bottom center', transform: `rotateX(${(1 - bd) * -88}deg)`, opacity: bd}}>
              <MoonBackdrop />
            </div>
          ) : null}

          {/* 摊开的双页底板 */}
          <div
            style={{
              position: 'absolute', left: 0, bottom: 0, width: 960, height: 260,
              background: `linear-gradient(180deg, ${C.paper} 0%, ${C.paperWarm} 100%)`,
              border: `8px solid ${C.navy}`,
              boxSizing: 'border-box',
              transform: 'rotateX(62deg)',
              transformOrigin: 'bottom center',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5), inset 0 0 60px rgba(150,110,60,0.18)',
            }}
          >
            <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 3, background: 'rgba(80,60,40,0.22)'}} />
          </div>

          {/* 竖起的折叠内页（未完全展开时更明显） */}
          <div style={{position: 'absolute', left: 140, bottom: 118, width: 260, height: 210, background: '#e8d9ba', border: '3px solid #9e8b6c', transform: `rotateY(${-18 * pageOpen}deg)`, opacity: shots ? 0 : 0.55, boxShadow: '0 10px 20px rgba(0,0,0,0.25)'}} />
          <div style={{position: 'absolute', left: 470, bottom: 118, width: 260, height: 210, background: '#e8d9ba', border: '3px solid #9e8b6c', transform: `rotateY(${18 * pageOpen}deg)`, opacity: shots ? 0 : 0.55, boxShadow: '0 10px 20px rgba(0,0,0,0.25)'}} />

          {/* 四张胶片分镜卡 */}
          {shots ? (
            <div style={{position: 'absolute', left: 104, bottom: 142, display: 'flex', gap: 10}}>
              {SHOTS.map((s, i) => <ShotCard key={s.year} shot={s} index={i} f={f} />)}
            </div>
          ) : null}

          {/* 人物 */}
          {characters ? <Girl /> : null}
          {characters ? (
            <div style={{position: 'absolute', left: 30, bottom: 120, width: 90, height: 110, background: '#5b2a6e', borderRadius: '50% 50% 18% 18%', transform: 'rotate(-8deg)', boxShadow: '0 10px 20px rgba(0,0,0,0.3)'}} />
          ) : null}

          {/* 底部五个约束标签 */}
          <div style={{position: 'absolute', left: -40, bottom: -42, display: 'flex', gap: 12, alignItems: 'flex-end'}}>
            {TAGS.map((t, i) => {
              const appear = tagCount > i ? spring({frame: Math.max(0, f - 60 - i * 10), fps: 30, config: {damping: 12, stiffness: 130}}) : 0;
              return (
                <div
                  key={t.label}
                  style={{
                    width: 176, height: 68,
                    background: '#f6ecd7',
                    border: '2px solid #c9b28a',
                    boxShadow: '0 12px 24px rgba(0,0,0,0.4)',
                    transform: `translateY(${(1 - appear) * 120}px) rotate(${(i - 2) * 2.5}deg)`,
                    opacity: appear,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    fontFamily: '"PingFang SC", sans-serif', fontSize: 22, fontWeight: 700, color: t.color,
                    position: 'relative',
                  }}
                >
                  <span style={{fontSize: 24}}>{t.icon}</span>
                  <span>{t.label}</span>
                  {tagCount > i + 2 ? (
                    <div style={{position: 'absolute', right: 10, top: -12, color: C.red, fontSize: 34, fontWeight: 900, transform: 'rotate(-12deg)'}}>✓</div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
