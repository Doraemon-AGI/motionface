import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Discipline · 自律与时间
 * 720×1280 / 30fps / 983 frames (32.8s)
 *
 * Minimalist frosted cobalt-blue vertical visual essay:
 * 1 (0..135): "Extreme discipline" + rising line graph & rolling metric "40.256".
 * 2 (135..260): Flipping dark wall calendar counting years 2019 -> 2026.
 * 3 (260..390): Stacking sleek black cards "Same Habits" blurring past in rhythm.
 * 4 (390..565): Giant deep-blue fountain pen nib drops a single droplet onto a dark globe,
 *   triggering a luminous flash and revealing "Everything Changes".
 * 5 (565..705): Stepped rising equity line ("Withdrawn").
 * 6 (705..845): 3D perspective task checklist ("Task 1..4") -> centered calm word "entire".
 * 7 (845..983): Bold cobalt finale "Share / this post" with glowing blue avatar.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const b =
    f < 140
      ? 0
      : f < 268
        ? 1
        : f < 395
          ? 2
          : f < 568
            ? 3
            : f < 702
              ? 4
              : f < 800
                ? 5
                : f < 872
                  ? 6
                  : 7;

  const metricVal = interpolate(f, [0, 130], [12.408, 40.256], CLAMP);
  const yearVal = Math.min(2026, Math.floor(interpolate(f, [145, 255], [2019, 2026.9], CLAMP)));

  // Ink drop physics in beat 3 (395..568)
  const dropY = interpolate(f, [405, 488], [520, 742], {
    ...CLAMP,
    easing: Easing.in(Easing.quad),
  });
  const impact = f >= 488;
  const changesIn = interpolate(f, [492, 530], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  const stepLineP = interpolate(f, [575, 690], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 46% 36%, #E3ECFC 0%, #B8CFF7 46%, #6F99E6 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#0F1F44',
      }}
    >
      {/* ================= 0: EXTREME DISCIPLINE + 40.256 ================= */}
      {b === 0 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', top: 280, right: 56, fontSize: 36, fontWeight: 800}}>
            Extreme discipline
          </div>
          <svg width={720} height={1280} style={{position: 'absolute', inset: 0}}>
            <line x1={-20} y1={720} x2={345} y2={425} stroke="#1B3C82" strokeWidth={6} />
            <circle cx={345} cy={425} r={14} fill="#142C66" />
            <path
              d="M -20 710 Q 90 660, 180 715 T 380 695 T 580 720 T 740 690"
              fill="none"
              stroke="rgba(255,255,255,0.72)"
              strokeWidth={4}
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              left: 30,
              bottom: 68,
              fontFamily: MONO,
              fontSize: 92,
              fontWeight: 600,
              color: 'rgba(255,255,255,0.65)',
              letterSpacing: -2,
            }}
          >
            {metricVal.toFixed(3)}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 1: FLIPPING CALENDAR 2019 -> 2026 ================= */}
      {b === 1 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              width: 390,
              height: 410,
              borderRadius: 28,
              backgroundColor: '#0A1024',
              boxShadow: '0 34px 72px rgba(15, 31, 68, 0.42)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              transform: `rotate(${Math.sin(f * 0.25) * 2.5}deg)`,
            }}
          >
            <div style={{height: 112, backgroundColor: '#DDE7FA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: '#1E3A8A'}}>
              Calendar
            </div>
            <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 108, fontWeight: 900, color: '#FFFFFF', letterSpacing: -2}}>
              {yearVal}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 2: SAME HABITS STACK ================= */}
      {b === 2 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 36}}>
          {['Same Habits', 'Every Single Day', 'No Excuses'].map((txt, idx) => {
            const xOff = Math.sin((f - 268) * 0.14 + idx * 1.4) * 32;
            return (
              <div
                key={txt}
                style={{
                  width: 470,
                  height: 126,
                  borderRadius: 20,
                  background: 'linear-gradient(135deg, #090E1C 0%, #1F2E52 100%)',
                  color: '#FFFFFF',
                  fontSize: 34,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 24px 48px rgba(15, 31, 68, 0.34)',
                  transform: `translateX(${xOff.toFixed(1)}px) rotate(${idx === 1 ? -3 : -5}deg)`,
                  filter: idx === 1 ? 'blur(1px)' : undefined,
                }}
              >
                {txt}
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= 3: FOUNTAIN PEN NIB & INK DROP — EVERYTHING CHANGES ================= */}
      {b === 3 && (
        <AbsoluteFill>
          {/* Giant Deep-Blue Fountain Pen Nib descending from top */}
          <svg width={720} height={1280} viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
            <defs>
              <linearGradient id="nibGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0A1738" />
                <stop offset="48%" stopColor="#3B6AD4" />
                <stop offset="100%" stopColor="#071026" />
              </linearGradient>
            </defs>
            <path d="M 225 -20 L 495 -20 L 455 340 L 360 560 L 265 340 Z" fill="url(#nibGrad)" />
            <line x1={360} y1={140} x2={360} y2={560} stroke="#CBD5E1" strokeWidth={4} />
            <circle cx={360} cy={320} r={14} fill="#071026" />

            {/* Dark Planet Sphere at Bottom */}
            <circle cx={360} cy={1260} r={540} fill="#07122B" />

            {/* Falling Ink Drop -> Luminous Impact Pearl */}
            <circle
              cx={360}
              cy={impact ? 720 : dropY}
              r={impact ? 24 : 16}
              fill={impact ? '#E0F2FE' : '#0E245C'}
              style={{filter: impact ? 'drop-shadow(0 0 36px #FFFFFF)' : undefined}}
            />
          </svg>

          {impact && (
            <div
              style={{
                position: 'absolute',
                bottom: 210,
                width: '100%',
                textAlign: 'center',
                opacity: changesIn,
              }}
            >
              <div style={{fontSize: 34, fontWeight: 700, color: '#64748B'}}>Everything</div>
              <div style={{fontSize: 108, fontWeight: 900, color: '#1E293B', letterSpacing: -3, marginTop: -8}}>
                Changes
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= 4: STEPPED RISING EQUITY CURVE ("Withdrawn") ================= */}
      {b === 4 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 410, top: 480, fontSize: 22, fontWeight: 700, color: '#334155'}}>
            Withdrawn
          </div>
          <svg width={720} height={1280} viewBox="0 0 720 1280">
            <path
              d="M -10 1090 L 120 960 L 180 990 L 290 820 L 345 855 L 485 690 L 540 720 L 730 480"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={1300}
              strokeDashoffset={1300 * (1 - stepLineP)}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= 5: 3D PERSPECTIVE TASK LIST ================= */}
      {b === 5 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              width: 580,
              padding: 46,
              borderRadius: 30,
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              transform: 'perspective(680px) rotateX(24deg) rotateZ(-8deg)',
              display: 'flex',
              flexDirection: 'column',
              gap: 36,
              color: '#FFFFFF',
              fontSize: 56,
              fontWeight: 900,
              textShadow: '0 6px 20px rgba(30, 58, 138, 0.25)',
            }}
          >
            <div>☐ Task 1</div>
            <div>☐ Task 2</div>
            <div>☐ Task 3</div>
            <div>☐ Task 4</div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 6: CALM "entire" ================= */}
      {b === 6 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 40, fontWeight: 800, color: '#0F1F44'}}>entire</div>
        </AbsoluteFill>
      )}

      {/* ================= 7: SHARE THIS POST ================= */}
      {b === 7 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 52, top: 375}}>
            <div style={{fontSize: 196, fontWeight: 900, letterSpacing: -8, color: '#193C94', lineHeight: 0.88}}>
              Share
            </div>
            <div style={{fontSize: 72, fontStyle: 'italic', fontWeight: 500, color: '#254AA5', marginTop: 12, marginLeft: 8}}>
              this post
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: 40,
              bottom: 110,
              width: 240,
              height: 360,
              borderRadius: '120px 120px 16px 16px',
              background: 'linear-gradient(180deg, #4B80DB 0%, rgba(160,192,248,0.08) 100%)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
