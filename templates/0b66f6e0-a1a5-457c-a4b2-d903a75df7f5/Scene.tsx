import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * by sandydesignstudio (SDS Kinetic Brand Reel)
 * 736×414 / 30fps / 629 frames (21.0s)
 *
 * Electric cobalt-blue silk gradient backdrop (#041038 -> #1049B8 -> #56B2FF):
 * Act 1 (0..180): Crisp white typography with playful vector micro-icons:
 *   "Creativity is like a ..." -> "and yes, we like"
 * Act 2 (180..360): Anchored "to play" beside a 3D cylindrical rolling service wheel
 *   (Brand Identity, Brand Strategy, Brand Story, Graphic Design, Video Production...).
 * Act 3 (360..480): Smooth 3D curved Cover-Flow portfolio carousel gliding across screen.
 * Act 4 (480..629): Three crisp circles align vertically and morph into the iconic
 *   "SDS · SANDYDESIGNSTUDIO" geometric emblem.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';

const SERVICES = [
  'Brand Identity',
  'Brand Strategy',
  'Brand Story',
  'Graphic Design',
  'Video Production',
  'Video Editing',
  'Content Strategy',
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Flowing electric blue light waves
  const glowX = Math.sin(f * 0.03) * 140;
  const glowY = Math.cos(f * 0.025) * 65;

  const a1 = f < 185;
  const a2 = f >= 185 && f < 365;
  const a3 = f >= 365 && f < 490;
  const a4 = f >= 490;

  // Service wheel scroll index in Act 2
  const activeSvc = interpolate(f, [195, 345], [0, 5], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  // Coverflow progress in Act 3
  const flowP = interpolate(f, [370, 480], [-1.5, 2.5], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  // Logo morph in Act 4
  const logoSplit = interpolate(f, [535, 575], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#040F34',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#FFFFFF',
      }}
    >
      {/* Dynamic Silk Cobalt Light Waves */}
      <div
        style={{
          position: 'absolute',
          left: -120 + glowX,
          top: -90 + glowY,
          width: 620,
          height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 152, 255, 0.72) 0%, rgba(16, 62, 178, 0.25) 55%, transparent 78%)',
          filter: 'blur(38px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: -120 - glowX * 0.8,
          bottom: -100 - glowY * 0.8,
          width: 620,
          height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(96, 182, 255, 0.58) 0%, rgba(10, 48, 156, 0.22) 55%, transparent 78%)',
          filter: 'blur(42px)',
        }}
      />

      {/* ================= ACT 1: KINETIC COPY + MICRO ICONS ================= */}
      {a1 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {f < 65 && (
            <div style={{fontSize: 30, fontWeight: 500, letterSpacing: -0.5}}>
              Creativity is like a{' '}
              <span style={{display: 'inline-block', width: 22, borderBottom: '2px solid #93C5FD'}} />
            </div>
          )}
          {f >= 65 && f < 125 && (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
              <div style={{fontSize: 16, letterSpacing: 6, color: '#BAE6FD'}}>✦ ◉ ⊞ ↻</div>
              <div style={{fontSize: 32, fontWeight: 600}}>
                like a <span style={{fontSize: 22, marginLeft: 6}}>⚡ ✦ ➔</span>
              </div>
            </div>
          )}
          {f >= 125 && (
            <div
              style={{
                fontSize: 30,
                fontWeight: 400,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{opacity: 0.8}}>and yes, we</span>
              <span style={{fontWeight: 800, fontSize: 36}}>like</span>
              <span style={{fontSize: 18, color: '#93C5FD'}}>▶ ✦ ⌂</span>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= ACT 2: "to play" + 3D ROLLING SERVICE LIST ================= */}
      {a2 && (
        <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', padding: '0 64px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 28, fontWeight: 500, width: 150, flexShrink: 0}}>to play</div>
          <div style={{flex: 1, position: 'relative', height: 340, overflow: 'hidden'}}>
            {SERVICES.map((svc, idx) => {
              const dist = idx - activeSvc;
              const y = 170 + dist * 46;
              const rot = dist * -4.5;
              const isFocus = Math.abs(dist) < 0.45;
              const op = interpolate(Math.abs(dist), [0, 1.5, 3.5], [1, 0.55, 0.14], CLAMP);
              return (
                <div
                  key={svc}
                  style={{
                    position: 'absolute',
                    left: 10,
                    top: y,
                    transform: `translateY(-50%) rotate(${rot.toFixed(1)}deg) scale(${isFocus ? 1.06 : 0.94})`,
                    fontSize: 34,
                    fontWeight: isFocus ? 700 : 400,
                    color: isFocus ? '#FFFFFF' : '#93C5FD',
                    opacity: op,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isFocus ? '• ' : ''}
                  {svc}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: 3D CURVED PORTFOLIO COVER FLOW ================= */}
      {a3 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', perspective: 900}}>
          {[
            {title: 'HAWAII', bg: 'linear-gradient(135deg, #1E293B 0%, #475569 100%)', tag: 'BRAND'},
            {title: 'SOVEREIGN', bg: 'linear-gradient(135deg, #312E81 0%, #1E1B4B 100%)', tag: 'IDENTITY'},
            {title: 'AURA', bg: 'linear-gradient(135deg, #FFF7ED 0%, #FDBA74 100%)', tag: 'CAMPAIGN', dark: true},
            {title: 'STUDIO', bg: 'linear-gradient(135deg, #78716C 0%, #292524 100%)', tag: 'MOTION'},
          ].map((card, i) => {
            const offset = i - flowP;
            const x = offset * 175;
            const z = -Math.abs(offset) * 110;
            const rotY = offset * -24;
            const op = interpolate(Math.abs(offset), [0, 1.8, 2.8], [1, 0.85, 0], CLAMP);
            return (
              <div
                key={card.title}
                style={{
                  position: 'absolute',
                  width: 170,
                  height: 210,
                  borderRadius: 16,
                  background: card.bg,
                  color: card.dark ? '#1C1917' : '#FFFFFF',
                  boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
                  border: '1.5px solid rgba(255,255,255,0.28)',
                  transform: `translateX(${x.toFixed(1)}px) translateZ(${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`,
                  opacity: op,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <div style={{fontSize: 11, letterSpacing: 3, opacity: 0.7}}>{card.tag}</div>
                <div style={{fontSize: 22, fontWeight: 900, letterSpacing: 1}}>{card.title}</div>
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= ACT 4: THREE DOTS -> SDS LOGO ================= */}
      {a4 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            {/* Morphing 3-circle geometric SDS mark */}
            <svg
              width={110}
              height={130}
              viewBox="-55 -65 110 130"
              style={{
                transform: `translateX(${((1 - logoSplit) * 80).toFixed(1)}px)`,
              }}
            >
              <circle
                cx={interpolate(logoSplit, [0, 1], [0, 18])}
                cy={interpolate(logoSplit, [0, 1], [-42, -18])}
                r={18}
                fill="#FFFFFF"
              />
              <circle
                cx={interpolate(logoSplit, [0, 1], [0, -24])}
                cy={interpolate(logoSplit, [0, 1], [0, -14])}
                r={14}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={7}
              />
              <circle
                cx={interpolate(logoSplit, [0, 1], [0, -4])}
                cy={interpolate(logoSplit, [0, 1], [44, 24])}
                r={16}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={7}
              />
            </svg>

            {/* SDS Wordmark */}
            <div
              style={{
                opacity: logoSplit,
                transform: `translateX(${((1 - logoSplit) * 28).toFixed(1)}px) scale(${spring({frame: Math.max(0, f - 540), fps, config: {damping: 14, stiffness: 130}}).toFixed(3)})`,
              }}
            >
              <div style={{fontSize: 66, fontWeight: 900, letterSpacing: 6, lineHeight: 0.95}}>
                SDS
              </div>
              <div style={{fontSize: 10, letterSpacing: 3.4, color: '#BAE6FD', marginTop: 6}}>
                SANDYDESIGNSTUDIO
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
