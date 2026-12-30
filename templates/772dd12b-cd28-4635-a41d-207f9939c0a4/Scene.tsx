import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * ATTENTION: Read Caption 👇
 * 720×1280 / 30fps / 363 frames (12.3s)
 *
 * High-contrast monochrome cinematic motion graphics:
 * Act 1 (0..92): Floating dark frosted video cards with rolling view counters (82,107 / 511,986).
 * Act 2 (92..152): Stark white flash — "54million+ Views" with metallic coins dropping into a hand.
 * Act 3 (152..234): Rising dark analytics card ("Money" / "Reach") backed by a surging zigzag trend arrow.
 * Act 4 (234..316): Luminous monochrome clock face looming over shadowed human silhouettes.
 * Act 5 (316..363): Twin glowing arcs framing bold centered manifesto: "CREATE / TO / EARN".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Act transitions
  const act1Op = interpolate(f, [84, 94], [1, 0], CLAMP);
  const act2Op = interpolate(f, [88, 96], [0, 1], CLAMP) * interpolate(f, [146, 156], [1, 0], CLAMP);
  const act3Op = interpolate(f, [148, 158], [0, 1], CLAMP) * interpolate(f, [226, 238], [1, 0], CLAMP);
  const act4Op = interpolate(f, [232, 244], [0, 1], CLAMP) * interpolate(f, [308, 320], [1, 0], CLAMP);
  const act5Op = interpolate(f, [314, 326], [0, 1], CLAMP);

  const viewsHero = Math.round(interpolate(f, [0, 86], [82107, 511986], CLAMP));
  const chartProg = interpolate(f, [156, 224], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const clockZoom = interpolate(f, [236, 314], [0.76, 1.48], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const clockAngle = interpolate(f, [236, 314], [0, 390], CLAMP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050505',
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* ================= ACT 1: FLOATING VIEW CARDS ================= */}
      {act1Op > 0.01 && (
        <AbsoluteFill style={{opacity: act1Op}}>
          {/* Soft monochrome spotlight */}
          <div
            style={{
              position: 'absolute',
              left: 110,
              top: 320,
              width: 500,
              height: 500,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(0,0,0,0) 70%)',
              filter: 'blur(26px)',
            }}
          />

          {/* Big hero counter */}
          <div
            style={{
              position: 'absolute',
              top: 300,
              left: 96,
              color: '#F5F5F5',
              textShadow: '0 0 28px rgba(255,255,255,0.4)',
            }}
          >
            <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -2}}>
              {viewsHero.toLocaleString()}
            </div>
            <div style={{fontSize: 38, color: '#BDBDBD', marginTop: -8}}>Views</div>
          </div>

          {/* Floating frosted 3D video cards */}
          {[
            {x: 68, y: 420, w: 170, h: 250, v: '62,130', speed: 0.9},
            {x: 410, y: 120, w: 165, h: 230, v: '511,986', speed: 1.25},
            {x: 420, y: 455, w: 230, h: 320, v: '511,986', speed: 0.75},
            {x: 92, y: 760, w: 155, h: 215, v: '80,826', speed: 1.1},
            {x: 280, y: 815, w: 225, h: 315, v: '80,826', speed: 0.85},
          ].map((c, idx) => {
            const dy = Math.sin(f * 0.06 * c.speed + idx) * 18 - f * 0.55;
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: c.x,
                  top: c.y + dy,
                  width: c.w,
                  height: c.h,
                  borderRadius: 22,
                  background:
                    'linear-gradient(150deg, rgba(255,255,255,0.22) 0%, rgba(45,45,45,0.52) 55%, rgba(12,12,12,0.85) 100%)',
                  border: '1.5px solid rgba(255,255,255,0.3)',
                  boxShadow: '0 22px 44px rgba(0,0,0,0.8)',
                  padding: 20,
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '58%',
                    borderRadius: 12,
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(20,20,20,0.4) 100%)',
                  }}
                />
                <div>
                  <div style={{fontSize: 24, fontWeight: 700, color: '#F0F0F0'}}>{c.v}</div>
                  <div style={{fontSize: 16, color: '#A3A3A3'}}>Views</div>
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= ACT 2: 54 MILLION+ VIEWS & COINS ================= */}
      {act2Op > 0.01 && (
        <AbsoluteFill style={{backgroundColor: '#F5F5F5', opacity: act2Op}}>
          <div style={{position: 'absolute', top: 300, left: 46}}>
            <div style={{fontSize: 102, fontWeight: 900, color: '#CFCFCF', letterSpacing: -3}}>
              54million+
            </div>
            <div style={{fontSize: 42, fontWeight: 600, color: '#B5B5B5', marginTop: -12}}>
              Views
            </div>
          </div>

          {/* Falling silver/charcoal coins */}
          {[0, 1, 2, 3].map((i) => {
            const p = interpolate(f - 92 - i * 8, [0, 32], [0, 1], {
              ...CLAMP,
              easing: Easing.in(Easing.quad),
            });
            const cy = 220 + p * 540 - i * 44;
            const rx = 68;
            const ry = 22 + Math.abs(Math.sin((f + i * 7) * 0.25)) * 22;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 360 - rx,
                  top: cy,
                  width: rx * 2,
                  height: ry * 2,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2B2B2B 0%, #8A8A8A 48%, #1A1A1A 100%)',
                  boxShadow: '0 14px 24px rgba(0,0,0,0.28)',
                }}
              />
            );
          })}

          {/* Catching hand silhouette */}
          <svg width={720} height={360} viewBox="0 0 720 360" style={{position: 'absolute', bottom: 180}}>
            <path
              d="M -20 220 L 180 175 C 250 155, 320 175, 415 202 L 545 190 C 570 190, 565 215, 520 225 L 390 262 C 300 282, 220 250, 150 266 L -20 296 Z"
              fill="url(#handGrad)"
            />
            <defs>
              <linearGradient id="handGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1A1A1A" />
                <stop offset="60%" stopColor="#5C5C5C" />
                <stop offset="100%" stopColor="#262626" />
              </linearGradient>
            </defs>
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: MONEY / REACH SURGE ================= */}
      {act3Op > 0.01 && (
        <AbsoluteFill style={{backgroundColor: '#F4F4F4', opacity: act3Op}}>
          {/* Surging zigzag black trend line behind card */}
          <svg width={720} height={1280} viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
            <path
              d="M -20 920 L 210 670 L 340 720 L 560 360 L 630 430 L 740 240"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth={18}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={1400}
              strokeDashoffset={1400 * (1 - chartProg)}
            />
          </svg>

          {/* Frosted analytics container */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              top: 430,
              width: 600,
              height: 360,
              borderRadius: 34,
              background: 'linear-gradient(155deg, rgba(25,25,25,0.92) 0%, rgba(70,70,70,0.88) 100%)',
              boxShadow: '0 36px 70px rgba(0,0,0,0.28)',
              padding: 36,
              boxSizing: 'border-box',
              color: '#EAEAEA',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{fontSize: 24, opacity: 0.78}}>Money</div>
            {/* Area ramp inside card */}
            <svg width={528} height={190} viewBox="0 0 528 190">
              <polygon
                points={`20,178 ${(20 + 480 * chartProg).toFixed(1)},${(178 - 148 * chartProg).toFixed(1)} ${(20 + 480 * chartProg).toFixed(1)},178`}
                fill="rgba(255,255,255,0.22)"
              />
              <line
                x1={20}
                y1={178}
                x2={20 + 480 * chartProg}
                y2={178 - 148 * chartProg}
                stroke="#FFFFFF"
                strokeWidth={5}
              />
            </svg>
            <div style={{textAlign: 'center', fontSize: 22, opacity: 0.78}}>Reach</div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 4: LOOMING CLOCK & SILHOUETTES ================= */}
      {act4Op > 0.01 && (
        <AbsoluteFill style={{backgroundColor: '#060606', opacity: act4Op}}>
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 520,
              transform: `translate(-50%, -50%) scale(${clockZoom.toFixed(3)})`,
            }}
          >
            <svg width={440} height={440} viewBox="-220 -220 440 440">
              <defs>
                <radialGradient id="clockGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="72%" stopColor="#C8C8C8" />
                  <stop offset="100%" stopColor="#585858" />
                </radialGradient>
              </defs>
              <circle r={190} fill="url(#clockGlow)" />
              <circle r={178} fill="none" stroke="#181818" strokeWidth={5} />
              {Array.from({length: 12}, (_, i) => {
                const a = (i * 30 * Math.PI) / 180;
                return (
                  <line
                    key={i}
                    x1={Math.cos(a) * 144}
                    y1={Math.sin(a) * 144}
                    x2={Math.cos(a) * 168}
                    y2={Math.sin(a) * 168}
                    stroke="#141414"
                    strokeWidth={i % 3 === 0 ? 7 : 3.5}
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Clock hands */}
              <line
                x1={0}
                y1={0}
                x2={Math.cos(((clockAngle * 0.12 - 90) * Math.PI) / 180) * 96}
                y2={Math.sin(((clockAngle * 0.12 - 90) * Math.PI) / 180) * 96}
                stroke="#111111"
                strokeWidth={10}
                strokeLinecap="round"
              />
              <line
                x1={0}
                y1={0}
                x2={Math.cos(((clockAngle - 90) * Math.PI) / 180) * 144}
                y2={Math.sin(((clockAngle - 90) * Math.PI) / 180) * 144}
                stroke="#111111"
                strokeWidth={6}
                strokeLinecap="round"
              />
              <circle r={10} fill="#111111" />
            </svg>
          </div>

          {/* Crowd silhouettes at bottom */}
          {[
            {x: 195, y: 1090, s: 0.72, op: 0.45},
            {x: 340, y: 1040, s: 0.88, op: 0.62},
            {x: 515, y: 1060, s: 1.08, op: 0.8},
            {x: 425, y: 1185, s: 1.15, op: 0.92},
          ].map((p, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: p.x,
                top: p.y,
                transform: `translate(-50%, -50%) scale(${p.s})`,
                opacity: p.op,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 50% 25%, #A6A6A6 0%, #262626 70%)',
                  margin: '0 auto 10px',
                }}
              />
              <div
                style={{
                  width: 136,
                  height: 150,
                  borderRadius: '68px 68px 10px 10px',
                  background: 'linear-gradient(180deg, #6E6E6E 0%, #141414 80%)',
                }}
              />
            </div>
          ))}
        </AbsoluteFill>
      )}

      {/* ================= ACT 5: CREATE TO EARN ================= */}
      {act5Op > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#050505',
            opacity: act5Op,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Twin flanking monochrome light spheres */}
          <div
            style={{
              position: 'absolute',
              left: -260,
              top: 310,
              width: 440,
              height: 660,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 68%)',
              filter: 'blur(20px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: -260,
              top: 310,
              width: 440,
              height: 660,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 68%)',
              filter: 'blur(20px)',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 44,
              color: '#F5F5F5',
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: 6,
              textShadow: '0 0 24px rgba(255,255,255,0.35)',
            }}
          >
            {['CREATE', 'TO', 'EARN'].map((word, idx) => {
              const wOp = interpolate(f, [320 + idx * 8, 330 + idx * 8], [0, 1], CLAMP);
              return (
                <div
                  key={word}
                  style={{
                    opacity: wOp,
                    transform: `translateY(${((1 - wOp) * 20).toFixed(1)}px)`,
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
