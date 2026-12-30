import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 三部分文件 · 聚焦展开
 * 1920×1080 / 60fps / 840 frames (14.0s)
 *
 * Deep obsidian backdrop crowned with a vivid neon-emerald aurora arc (#57E82A).
 * Three frosted glass document cards ("1 口播视频", "2 录屏素材", "3 剪映草稿") enter
 * under the header "首先，我只准备了 / 三部分文件", then a silky spatial camera dollies
 * in and pans across each card one by one as its live preview media reveals, before
 * pulling back to showcase all three cards side by side.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SANS = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const SERIF = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, serif';

const kf = (f: number, inp: number[], out: number[]) =>
  interpolate(f, inp, out, {...CLAMP, easing: Easing.inOut(Easing.cubic)});

const CardPreview: React.FC<{idx: number; reveal: number}> = ({idx, reveal}) => {
  if (idx === 0) {
    // 口播视频 thumbnail UI
    return (
      <div
        style={{
          position: 'absolute',
          inset: 22,
          borderRadius: 24,
          backgroundColor: '#1E242B',
          overflow: 'hidden',
          opacity: reveal,
          display: 'flex',
          flexDirection: 'column',
          border: '2px solid rgba(255,255,255,0.2)',
        }}
      >
        {/* Top bar */}
        <div style={{height: 28, backgroundColor: '#13171C', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 6}}>
          <span style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: '#EF4444'}} />
          <span style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: '#F59E0B'}} />
          <span style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: '#22C55E'}} />
          <span style={{marginLeft: 8, fontSize: 11, color: '#94A3B8'}}>talking_head.mp4</span>
        </div>
        {/* Studio portrait frame */}
        <div
          style={{
            flex: 1,
            background: 'radial-gradient(circle at 50% 35%, #5C6B73 0%, #242D35 72%)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Speaker silhouette */}
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 32}}>
            <div style={{width: 68, height: 68, borderRadius: '50%', backgroundColor: '#D6B8A2'}} />
            <div style={{width: 144, height: 96, borderRadius: '64px 64px 12px 12px', backgroundColor: '#273444', marginTop: 6}} />
          </div>
          {/* Live audio wave badge */}
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: 16,
              right: 16,
              height: 22,
              borderRadius: 6,
              backgroundColor: 'rgba(0,0,0,0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            {[6, 12, 16, 9, 14, 18, 10, 7, 15, 11, 8].map((h, k) => (
              <div key={k} style={{width: 4, height: h, borderRadius: 2, backgroundColor: '#4CE024'}} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (idx === 1) {
    // 录屏素材 desktop screen recording UI
    return (
      <div
        style={{
          position: 'absolute',
          inset: 22,
          borderRadius: 24,
          backgroundColor: '#131920',
          overflow: 'hidden',
          opacity: reveal,
          padding: 14,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          border: '2px solid rgba(255,255,255,0.2)',
        }}
      >
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, flex: 1}}>
          {Array.from({length: 12}, (_, k) => (
            <div
              key={k}
              style={{
                borderRadius: 8,
                backgroundColor: k % 3 === 0 ? '#1F3A28' : '#212B36',
                border: k === 5 ? '1.5px solid #4CE024' : '1px solid #334155',
              }}
            />
          ))}
        </div>
        <div style={{height: 24, borderRadius: 6, backgroundColor: '#1E293B', display: 'flex', alignItems: 'center', padding: '0 10px', gap: 8}}>
          <div style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444'}} />
          <div style={{fontSize: 11, color: '#CBD5E1'}}>REC · screen_capture_4k.mov</div>
        </div>
      </div>
    );
  }

  // 剪映草稿 Jianying timeline editor UI
  return (
    <div
      style={{
        position: 'absolute',
        inset: 22,
        borderRadius: 24,
        backgroundColor: '#141519',
        overflow: 'hidden',
        opacity: reveal,
        padding: 14,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        border: '2px solid rgba(255,255,255,0.2)',
      }}
    >
      <div style={{display: 'flex', gap: 10, height: 108}}>
        <div style={{flex: 1, borderRadius: 10, backgroundColor: '#222630'}} />
        <div
          style={{
            flex: 1.4,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #27374D 0%, #111827 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#A3E635',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          剪映风格预设
        </div>
      </div>
      {/* Mini multi-track clips */}
      {[
        {c: '#22C55E', w: '82%'},
        {c: '#38BDF8', w: '64%'},
        {c: '#F59E0B', w: '90%'},
      ].map((t, k) => (
        <div key={k} style={{height: 18, borderRadius: 5, backgroundColor: '#1E222B', overflow: 'hidden'}}>
          <div style={{width: t.w, height: '100%', backgroundColor: t.c, opacity: 0.85}} />
        </div>
      ))}
    </div>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Camera spatial rig:
  // 0..140: Overview (scale 1, x 0)
  // 140..330: Focus Card 1 (left card at -440 -> camX +440, scale 1.42)
  // 330..530: Focus Card 2 (center card at 0 -> camX 0, scale 1.42)
  // 530..720: Focus Card 3 (right card at +440 -> camX -440, scale 1.42)
  // 720..840: Pull back to Overview (scale 1, x 0)
  const camScale = kf(f, [0, 90, 150, 210, 320, 370, 510, 560, 700, 770], [1.18, 1.0, 1.0, 1.42, 1.42, 1.42, 1.42, 1.42, 1.42, 1.0]);
  const camX = kf(f, [0, 150, 210, 320, 385, 510, 575, 700, 770], [120, 0, 440, 440, 0, 0, -440, -440, 0]);
  const camY = kf(f, [0, 150, 210, 700, 770], [0, 0, -24, -24, 0]);

  const headerOp = interpolate(f, [15, 55], [0, 1], CLAMP) * kf(f, [150, 195, 715, 765], [1, 0, 0, 1]);

  const cards = [
    {
      num: '1',
      title: '口播视频',
      sub: '我的口播视频',
      x: -440,
      enterF: 20,
      revealF: 200,
    },
    {
      num: '2',
      title: '录屏素材',
      sub: '一镜到底录屏',
      x: 0,
      enterF: 44,
      revealF: 390,
    },
    {
      num: '3',
      title: '剪映草稿',
      sub: '预设风格参考',
      x: 440,
      enterF: 68,
      revealF: 580,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#040604',
        overflow: 'hidden',
        fontFamily: SANS,
      }}
    >
      {/* Vivid Neon Green Curved Aurora Arc at Top */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: -780,
          width: 2400,
          height: 1520,
          borderRadius: '50%',
          transform: 'translateX(-50%)',
          border: '26px solid #7DF942',
          boxShadow:
            '0 0 110px 44px rgba(82, 230, 34, 0.65), inset 0 0 90px 28px rgba(82, 230, 34, 0.5)',
          opacity: 0.92,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: -120,
          width: 1400,
          height: 460,
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(ellipse at 50% 20%, rgba(114, 245, 58, 0.32) 0%, rgba(30, 96, 12, 0.14) 52%, transparent 78%)',
          filter: 'blur(26px)',
        }}
      />

      {/* Top Section Heading */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          width: '100%',
          textAlign: 'center',
          opacity: headerOp,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: 'rgba(220, 245, 214, 0.85)',
            letterSpacing: 3,
            marginBottom: 8,
            opacity: f < 600 ? 1 : 0,
          }}
        >
          首先，我只准备了
        </div>
        <div
          style={{
            fontSize: 66,
            fontFamily: SERIF,
            fontWeight: 700,
            color: '#F5FFF2',
            letterSpacing: 6,
            textShadow: '0 4px 28px rgba(0, 0, 0, 0.55)',
          }}
        >
          三部分文件
        </div>
      </div>

      {/* Spatial Camera Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${camX.toFixed(1)}px, ${camY.toFixed(1)}px) scale(${camScale.toFixed(3)})`,
          transformOrigin: '50% 56%',
        }}
      >
        {cards.map((c, idx) => {
          const enter = interpolate(f, [c.enterF, c.enterF + 38], [0, 1], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          });
          const reveal = interpolate(f, [c.revealF, c.revealF + 36], [0, 1], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          });
          const isFocused =
            (idx === 0 && f >= 180 && f < 355) ||
            (idx === 1 && f >= 355 && f < 545) ||
            (idx === 2 && f >= 545 && f < 735);
          const focusDim =
            f >= 195 && f < 735 ? (isFocused ? 1 : 0.34) : 1;

          return (
            <div
              key={c.num}
              style={{
                position: 'absolute',
                left: 960 + c.x,
                top: 560,
                transform: `translate(-50%, -50%) translateY(${((1 - enter) * 90).toFixed(1)}px)`,
                opacity: enter * focusDim,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 24,
              }}
            >
              {/* Frosted White Glass Card */}
              <div
                style={{
                  width: 318,
                  height: 318,
                  borderRadius: 48,
                  background:
                    'linear-gradient(155deg, rgba(242, 252, 238, 0.96) 0%, rgba(212, 235, 206, 0.9) 100%)',
                  boxShadow: isFocused
                    ? '0 28px 80px rgba(82, 235, 36, 0.35), 0 0 0 3px rgba(154, 250, 114, 0.8)'
                    : '0 20px 52px rgba(0, 0, 0, 0.65)',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                {/* Big green serif index number (fades to corner badge when revealed) */}
                <div
                  style={{
                    fontFamily: SERIF,
                    fontSize: interpolate(reveal, [0, 1], [190, 42]),
                    fontWeight: 700,
                    color: '#6BB858',
                    position: 'absolute',
                    right: interpolate(reveal, [0, 1], [116, 22]),
                    top: interpolate(reveal, [0, 1], [48, 8]),
                    opacity: interpolate(reveal, [0, 1], [0.85, 0.95]),
                    zIndex: 5,
                  }}
                >
                  {c.num}
                </div>

                {/* Live content thumbnail inside card */}
                <CardPreview idx={idx} reveal={reveal} />
              </div>

              {/* Card Title & Subtitle */}
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: 34, fontWeight: 700, color: '#F1F8EE', letterSpacing: 2}}>
                  {c.title}
                </div>
                <div
                  style={{
                    fontSize: 20,
                    color: '#86B37C',
                    marginTop: 6,
                    opacity: interpolate(f, [c.enterF + 30, c.enterF + 56], [0, 1], CLAMP),
                  }}
                >
                  {c.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
