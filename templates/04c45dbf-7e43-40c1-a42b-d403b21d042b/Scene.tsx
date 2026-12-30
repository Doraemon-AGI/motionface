import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 原子动态卡点效果-Preview（VIBE MOTION · 116 BPM · STEREO）
 * 1080×1440 / 60fps / 600 frames (10.0s beat-synced kinetic poster)
 *
 * Beat-matched 5-chapter visual showcase:
 * 1 (0..135): Swiss poster "VIBE MOTION · 116 BPM" with spinning red cog + orbital atom ring.
 * 2 (135..265): Liquid chrome torus morphing over a crimson eclipse disc & floating mercury spheres.
 * 3 (265..390): High-velocity red/white/black radial vortex tunnel collapsing inward.
 * 4 (390..485): Explosive red/silver particle nebula swirl.
 * 5 (485..600): Rapid "VIBE / VIBE / VIBE" diagonal strobe & chrome sunburst landing on final poster.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const DISPLAY = '"Impact", "Arial Black", "Inter", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", monospace';

const makeRand = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const NEBULA_PARTICLES = (() => {
  const rand = makeRand(0x04c45dbf);
  return Array.from({length: 420}, (_, i) => ({
    ang: rand() * Math.PI * 2,
    rad: 40 + rand() * 480,
    speed: 0.025 + rand() * 0.05,
    size: 2 + rand() * 5.5,
    isRed: i % 3 !== 0,
  }));
})();

const PosterChrome: React.FC<{dark?: boolean}> = ({dark}) => {
  const fg = dark ? '#111111' : '#141414';
  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 48,
          right: 48,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: MONO,
          fontSize: 20,
          fontWeight: 700,
          color: fg,
        }}
      >
        <span>VIBE MOTION</span>
        <div style={{width: 480, height: 2, backgroundColor: fg, opacity: 0.55}} />
        <span>116 BPM</span>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 42,
          left: 48,
          right: 48,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: MONO,
          fontSize: 20,
          fontWeight: 700,
          color: fg,
        }}
      >
        <span>✽ ✽ ✽</span>
        <div style={{width: 560, height: 2, backgroundColor: fg, opacity: 0.55}} />
        <span>STEREO</span>
      </div>
    </>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  // 116 BPM at 60fps -> ~31 frames per beat
  const beatPulse = Math.pow(Math.max(0, Math.cos(((f % 31) / 31) * Math.PI * 2)), 4);

  // Chapter 1 & Finale Poster Renderer
  if (f < 136 || f >= 555) {
    const isRedBg = f >= 92 && f < 136;
    const isGreyEnd = f >= 555;
    const bg = isRedBg ? '#EB3B18' : isGreyEnd ? '#626262' : '#EFECE4';
    const showMotionWord = f >= 46;
    const cogColor = f >= 92 && f < 136 ? '#F5F3EE' : '#E23314';

    return (
      <AbsoluteFill style={{backgroundColor: bg, overflow: 'hidden', userSelect: 'none'}}>
        <PosterChrome />

        {/* Giant Condensed "VIBE / MOTION" Typography */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: DISPLAY,
            color: '#0D0D0D',
            transform: `scale(${(1 + beatPulse * 0.035).toFixed(4)})`,
          }}
        >
          <div
            style={{
              fontSize: showMotionWord ? 340 : 470,
              fontWeight: 900,
              lineHeight: 0.88,
              letterSpacing: -8,
              transform: 'scaleY(1.26)',
            }}
          >
            VIBE
          </div>
          {showMotionWord && (
            <div
              style={{
                marginTop: 70,
                fontSize: 250,
                fontWeight: 900,
                lineHeight: 0.88,
                letterSpacing: -6,
                transform: 'scaleY(1.28)',
              }}
            >
              MOTION
            </div>
          )}
        </div>

        {/* Center Spinning Red Asterisk Cog + Chrome Orbital Atom Ring */}
        <svg width={1080} height={1440} viewBox="0 0 1080 1440" style={{position: 'absolute', inset: 0}}>
          <g transform={`translate(540 660) rotate(${(f * 2.4).toFixed(1)})`}>
            {Array.from({length: 12}, (_, i) => (
              <rect
                key={i}
                x={-16}
                y={-145}
                width={32}
                height={290}
                rx={4}
                fill={cogColor}
                transform={`rotate(${i * 15})`}
              />
            ))}
            <circle cx={0} cy={0} r={44} fill={bg} />
          </g>
          {/* Tilted metallic orbital ring + electron star */}
          <g transform="translate(540 660) rotate(-18)">
            <ellipse
              cx={0}
              cy={0}
              rx={195}
              ry={64}
              fill="none"
              stroke="#D8DCE2"
              strokeWidth={18}
            />
            <ellipse
              cx={0}
              cy={0}
              rx={195}
              ry={64}
              fill="none"
              stroke="#4B5058"
              strokeWidth={5}
            />
            <circle
              cx={Math.cos(f * 0.14) * 195}
              cy={Math.sin(f * 0.14) * 64}
              r={18}
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth={4}
            />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  // Chapter 2 (136..265): Liquid Chrome Torus over Crimson Eclipse Disc
  if (f < 266) {
    const t = f - 136;
    const pts: string[] = [];
    const ptsHi: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const r =
        310 +
        68 * Math.sin(3 * a + t * 0.09) +
        42 * Math.cos(2 * a - t * 0.07);
      const x = 540 + Math.cos(a + t * 0.02) * r;
      const y = 720 + Math.sin(a + t * 0.02) * r * 1.12;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      ptsHi.push(`${i === 0 ? 'M' : 'L'} ${(x - 10).toFixed(1)} ${(y - 12).toFixed(1)}`);
    }

    return (
      <AbsoluteFill style={{backgroundColor: '#070202', overflow: 'hidden'}}>
        <svg width={1080} height={1440} viewBox="0 0 1080 1440">
          <defs>
            <radialGradient id="red-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF481C" />
              <stop offset="78%" stopColor="#C81E0B" />
              <stop offset="100%" stopColor="#4A0602" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={540} cy={720} r={350 + beatPulse * 24} fill="url(#red-sun)" />

          {/* Liquid Chrome Ribbon */}
          <path d={`${pts.join(' ')} Z`} fill="none" stroke="#2B3038" strokeWidth={112} strokeLinejoin="round" />
          <path d={`${pts.join(' ')} Z`} fill="none" stroke="#AEB8C4" strokeWidth={74} strokeLinejoin="round" />
          <path d={`${pts.join(' ')} Z`} fill="none" stroke="#EB3514" strokeWidth={28} strokeLinejoin="round" opacity={0.55} />
          <path d={`${ptsHi.join(' ')} Z`} fill="none" stroke="#FFFFFF" strokeWidth={20} strokeLinejoin="round" />

          {/* Floating Mercury Droplets */}
          {Array.from({length: 8}, (_, i) => {
            const ang = (i / 8) * Math.PI * 2 + t * 0.025;
            const mx = 540 + Math.cos(ang) * 445;
            const my = 720 + Math.sin(ang) * 510;
            return (
              <g key={i}>
                <circle cx={mx} cy={my} r={24} fill="#8D97A5" />
                <circle cx={mx - 7} cy={my - 7} r={9} fill="#FFFFFF" />
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
    );
  }

  // Chapter 3 (266..390): High-Speed Radial Vortex Tunnel
  if (f < 390) {
    const t = f - 266;
    const collapse = interpolate(f, [345, 388], [0, 1], {
      ...CLAMP,
      easing: Easing.in(Easing.cubic),
    });
    const holeR = 120 + collapse * 340;

    return (
      <AbsoluteFill style={{backgroundColor: '#080303', overflow: 'hidden'}}>
        <svg width={1080} height={1440} viewBox="0 0 1080 1440">
          <g transform={`translate(540 720) rotate(${(t * 4.2).toFixed(1)})`}>
            {Array.from({length: 24}, (_, i) => {
              const a1 = (i * 15 * Math.PI) / 180;
              const a2 = ((i + 0.72) * 15 * Math.PI) / 180;
              const R = 1000;
              const color = i % 3 === 0 ? '#EB3615' : i % 3 === 1 ? '#F2EFE9' : '#242424';
              return (
                <polygon
                  key={i}
                  points={`0,0 ${(Math.cos(a1) * R).toFixed(1)},${(Math.sin(a1) * R).toFixed(1)} ${(Math.cos(a2) * R).toFixed(1)},${(Math.sin(a2) * R).toFixed(1)}`}
                  fill={color}
                  opacity={0.88}
                />
              );
            })}
            {/* Concentric tunnel rings */}
            {[220, 380, 560].map((rr, idx) => (
              <circle
                key={idx}
                cx={0}
                cy={0}
                r={rr * (1 - collapse * 0.45)}
                fill="none"
                stroke="#FF441F"
                strokeWidth={22}
                opacity={0.75}
              />
            ))}
            <circle cx={0} cy={0} r={holeR} fill={collapse > 0.3 ? '#050505' : '#D92A11'} />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  // Chapter 4 (390..486): Crimson & Silver Particle Nebula Swirl
  if (f < 486) {
    const t = f - 390;
    return (
      <AbsoluteFill style={{backgroundColor: '#060304', overflow: 'hidden'}}>
        <svg width={1080} height={1440} viewBox="0 0 1080 1440">
          <circle cx={540} cy={720} r={240} fill="rgba(185, 18, 24, 0.25)" />
          {NEBULA_PARTICLES.map((p, i) => {
            const a = p.ang + t * p.speed;
            const wobble = 1 + 0.28 * Math.sin(3 * a - t * 0.08);
            const r = p.rad * wobble;
            const x = 540 + Math.cos(a) * r;
            const y = 720 + Math.sin(a) * r * 1.15;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={p.size}
                fill={p.isRed ? '#E62429' : '#E2E6EC'}
                opacity={0.82}
              />
            );
          })}
        </svg>
      </AbsoluteFill>
    );
  }

  // Chapter 5A (486..555): Diagonal "VIBE / VIBE / VIBE" & Sunburst Chrome Sphere Strobe
  const isSunburst = f >= 520;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: isSunburst ? '#F4F1EA' : '#EA3815',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {!isSunburst ? (
        <div
          style={{
            position: 'absolute',
            inset: -160,
            transform: 'rotate(-8deg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: DISPLAY,
            fontSize: 280,
            fontWeight: 900,
            lineHeight: 0.92,
          }}
        >
          {['#F7F4EE', '#F7F4EE', '#0E0E0E', '#F7F4EE', '#F7F4EE'].map((c, idx) => (
            <div
              key={idx}
              style={{
                color: c,
                transform: `translateX(${((idx % 2 === 0 ? 1 : -1) * (f - 486) * 4).toFixed(1)}px)`,
              }}
            >
              VIBE
            </div>
          ))}
        </div>
      ) : (
        <svg width={1080} height={1440} viewBox="0 0 1080 1440">
          <g transform={`translate(540 720) rotate(${((f - 520) * 3.5).toFixed(1)})`}>
            {Array.from({length: 12}, (_, i) => {
              const a1 = (i * 30 * Math.PI) / 180;
              const a2 = ((i * 30 + 15) * Math.PI) / 180;
              return (
                <polygon
                  key={i}
                  points={`0,0 ${(Math.cos(a1) * 1000).toFixed(1)},${(Math.sin(a1) * 1000).toFixed(1)} ${(Math.cos(a2) * 1000).toFixed(1)},${(Math.sin(a2) * 1000).toFixed(1)}`}
                  fill="#EB3815"
                />
              );
            })}
            {/* Black gear spikes + Chrome metallic sphere */}
            {Array.from({length: 10}, (_, i) => (
              <rect
                key={i}
                x={-28}
                y={-310}
                width={56}
                height={620}
                fill="#111111"
                transform={`rotate(${i * 18})`}
              />
            ))}
            <circle cx={0} cy={0} r={225} fill="#2A2E35" stroke="#E5E9F0" strokeWidth={18} />
            <ellipse cx={-48} cy={-56} rx={95} ry={58} fill="#FFFFFF" opacity={0.85} transform="rotate(-24 -48 -56)" />
            <circle cx={35} cy={45} r={76} fill="#EB3815" opacity={0.82} />
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};
