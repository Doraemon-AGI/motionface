import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Focus · Kinetic Typography | Remotion 复刻
 * 702×494 / 30fps / 540 frames (18.0s)
 *
 * Crisp Swiss-Korean kinetic typography reel on off-white (#F3F4F6):
 * 1 (0..108): Floating blue macOS folders & notification photo tiles framing selected "focus".
 * 2 (108..210): Falling blue folders cascade behind bouncing glossy black 3D letter orbs & "흐릿한".
 * 3 (210..278): Magnifying loupe scans bold "focus", smashing abruptly into pitch-black "?".
 * 4 (278..395): Giant playful black letters "B A B Y" tumble and collide across white canvas.
 * 5 (395..540): Punchy clean cuts: "Any" -> "focus: kinetic typography by noel" -> rotating 3D cube credit.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';

const BlueFolder: React.FC<{x: number; y: number; w: number; h: number; opacity?: number}> = ({
  x,
  y,
  w,
  h,
  opacity = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      opacity,
      transform: 'translate(-50%, -50%)',
    }}
  >
    <div
      style={{
        width: w * 0.42,
        height: h * 0.18,
        borderRadius: '6px 6px 0 0',
        backgroundColor: '#5CC3F8',
      }}
    />
    <div
      style={{
        width: w,
        height: h * 0.84,
        borderRadius: '0 8px 8px 8px',
        background: 'linear-gradient(180deg, #6FD0FF 0%, #38A8F0 100%)',
        boxShadow: '0 6px 14px rgba(56, 168, 240, 0.25)',
      }}
    />
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Segment switches across 540 frames
  const s1 = f < 105;
  const s2 = f >= 105 && f < 210;
  const s3 = f >= 210 && f < 268;
  const s4 = f >= 268 && f < 318; // pitch-black "?"
  const s5 = f >= 318 && f < 400; // tumbling BABY
  const s6 = f >= 400 && f < 448; // "Any"
  const s7 = f >= 448 && f < 498; // "focus:"
  const s8 = f >= 498;            // 3D cube credit

  return (
    <AbsoluteFill
      style={{
        backgroundColor: s4 ? '#000000' : '#F3F4F6',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#111111',
      }}
    >
      {/* ================= 1: FLOATING FOLDERS & SELECTED "focus" ================= */}
      {s1 && (
        <AbsoluteFill>
          {[
            {x: 225, y: 112, w: 92, h: 72},
            {x: 96, y: 248, w: 72, h: 56},
            {x: 564, y: 266, w: 80, h: 62},
            {x: 230, y: 364, w: 78, h: 60},
            {x: 615, y: 138, w: 58, h: 46},
          ].map((fl, i) => (
            <BlueFolder
              key={i}
              x={fl.x + Math.sin(f * 0.08 + i) * 8}
              y={fl.y + Math.cos(f * 0.07 + i) * 6}
              w={fl.w}
              h={fl.h}
            />
          ))}

          {/* Photo cards with dark badge counters */}
          {[
            {x: 158, y: 150, count: 31, bg: '#2B2127'},
            {x: 530, y: 145, count: 2, bg: '#24273A'},
            {x: 120, y: 382, count: 12, bg: '#4E3940'},
            {x: 472, y: 388, count: 38, bg: '#323438'},
          ].map((p, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: p.x,
                top: p.y + Math.sin(f * 0.09 + i * 2) * 5,
                width: 68,
                height: 68,
                borderRadius: 6,
                background: `linear-gradient(135deg, ${p.bg} 0%, #7C7382 100%)`,
                transform: 'translate(-50%, -50%)',
                boxShadow: '0 8px 18px rgba(0,0,0,0.18)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  right: -10,
                  top: -10,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: '#18181B',
                  color: '#FFFFFF',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {p.count}
              </div>
            </div>
          ))}

          {/* Highlighted Blue Selection Box "focus" */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '48%',
              transform: `translate(-50%, -50%) scale(${spring({frame: f, fps, config: {damping: 12, stiffness: 160}}).toFixed(3)})`,
              backgroundColor: '#7ECAF8',
              padding: '2px 14px 6px',
              borderRadius: 4,
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: -2,
            }}
          >
            focus
            {/* Blue selection handles */}
            <div style={{position: 'absolute', left: -4, top: -4, width: 8, height: 8, borderRadius: '50%', backgroundColor: '#0284C7'}} />
            <div style={{position: 'absolute', right: -4, bottom: -4, width: 8, height: 8, borderRadius: '50%', backgroundColor: '#0284C7'}} />
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 2: FOLDER CASCADE & 3D BLACK LETTER ORBS ================= */}
      {s2 && (
        <AbsoluteFill>
          {/* Falling Folders */}
          {Array.from({length: 12}, (_, i) => {
            const fy = (((f - 105) * (4.2 + (i % 3) * 1.4) + i * 75) % 620) - 60;
            const fx = 68 + ((i * 119) % 580);
            return <BlueFolder key={i} x={fx} y={fy} w={62 + (i % 3) * 26} h={48 + (i % 3) * 20} opacity={0.9} />;
          })}

          {/* Glossy Black 3D Letter Orbs Cluster (first half) or 흐릿한 Pill (second half) */}
          {f < 162 ? (
            <div style={{position: 'absolute', inset: 0}}>
              {[
                {ch: 'T', x: 342, y: 176},
                {ch: 'A', x: 298, y: 214},
                {ch: 'U', x: 344, y: 222},
                {ch: 'W', x: 382, y: 236},
                {ch: 'B', x: 288, y: 268},
                {ch: 'E', x: 336, y: 274},
                {ch: 'U', x: 460, y: 194},
              ].map((orb, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: orb.x + Math.sin(f * 0.18 + i) * 6,
                    top: orb.y + Math.cos(f * 0.16 + i) * 6,
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'radial-gradient(circle at 35% 30%, #52525B 0%, #111113 65%, #000000 100%)',
                    color: '#FFFFFF',
                    fontSize: 18,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
                  }}
                >
                  {orb.ch}
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                padding: '12px 28px',
                borderRadius: 14,
                backgroundColor: 'rgba(255, 255, 255, 0.88)',
                border: '1.5px solid #D4D4D8',
                fontSize: 22,
                fontWeight: 700,
                boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
              }}
            >
              흐릿한
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= 3: MAGNIFYING LOUPE OVER "focus" ================= */}
      {s3 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 78, fontWeight: 900, letterSpacing: -3}}>focus</div>
          {/* Sweeping vector magnifying glass */}
          <svg
            width={160}
            height={160}
            viewBox="0 0 160 160"
            style={{
              position: 'absolute',
              left: interpolate(f, [210, 265], [190, 410], CLAMP),
              top: 158,
            }}
          >
            <circle cx={68} cy={68} r={44} fill="rgba(255,255,255,0.45)" stroke="#111" strokeWidth={5} />
            <line x1={100} y1={100} x2={140} y2={140} stroke="#111" strokeWidth={10} strokeLinecap="round" />
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= 4: PITCH BLACK "?" ================= */}
      {s4 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 48, fontWeight: 900, color: '#FFFFFF'}}>?</div>
        </AbsoluteFill>
      )}

      {/* ================= 5: TUMBLING "B A B Y" ================= */}
      {s5 && (
        <AbsoluteFill>
          {[
            {ch: 'B', x: 118, y: 205, rot: -38, delay: 0},
            {ch: 'A', x: 356, y: 318, rot: 14, delay: 8},
            {ch: 'B', x: 455, y: 148, rot: -22, delay: 14},
            {ch: 'Y', x: 642, y: 268, rot: 32, delay: 20},
          ].map((l, i) => {
            const sp = spring({frame: Math.max(0, f - 318 - l.delay), fps, config: {damping: 10, stiffness: 150}});
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: l.x,
                  top: l.y - (1 - sp) * 260,
                  fontSize: 210,
                  fontWeight: 900,
                  lineHeight: 0.85,
                  transform: `translate(-50%, -50%) rotate(${(l.rot + (1 - sp) * 45).toFixed(1)}deg)`,
                }}
              >
                {l.ch}
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= 6: "Any" ================= */}
      {s6 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: -2,
              transform: `scale(${spring({frame: f - 400, fps, config: {damping: 12, stiffness: 180}}).toFixed(3)})`,
            }}
          >
            Any
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 7: "focus: kinetic typography by noel" ================= */}
      {s7 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6}}>
          <div style={{fontSize: 60, fontWeight: 900, letterSpacing: -2}}>focus:</div>
          <div style={{fontSize: 12, fontWeight: 700, color: '#52525B', letterSpacing: 0.6}}>
            kinetic typography by noel
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 8: 3D CUBE CREDIT ================= */}
      {s8 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 22}}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #FFFFFF 0%, #D4D4D8 100%)',
              boxShadow: '0 14px 28px rgba(0,0,0,0.16)',
              transform: `rotate(${((f - 498) * 3.5).toFixed(1)}deg)`,
            }}
          />
          <div style={{fontSize: 15, fontWeight: 800, color: '#18181B'}}>
            3D assets from polyhaven &amp; me
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
