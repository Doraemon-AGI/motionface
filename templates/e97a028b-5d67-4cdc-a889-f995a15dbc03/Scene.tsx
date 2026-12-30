import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * faker-five-star-intro
 * 1920×1080 / 60fps / 300 frames (5.0s)
 *
 * Act 1 (0..84): Five glowing white stars drop onto a dark crimson metallic wing podium.
 * Act 2 (84..196): Neon magenta-violet-cyan cyber grid arena; stars form an arch beneath
 *   a blazing energy core connected by laser beams, culminating in a bright flash.
 * Act 3 (196..300): Crisp pastel lavender tech grid with bold 3D extruded "FAKER" logo
 *   and five-star crown emblem underneath.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Arial Black", "Impact", "Inter", "Helvetica Neue", sans-serif';

const starPoints = (cx: number, cy: number, rOut: number, rIn: number): string => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? rOut : rIn;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Flash transition peaking at frame 198
  const flash = interpolate(f, [186, 198, 214], [0, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.quad),
  });

  const isAct3 = f >= 199;
  const cyberAlpha = interpolate(f, [84, 118], [0, 1], CLAMP);

  // Star arch interpolation from horizontal row (Act 1) to curved arch (Act 2) and converging into core
  const archMorph = interpolate(f, [82, 108], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const converge = interpolate(f, [166, 196], [0, 1], {
    ...CLAMP,
    easing: Easing.in(Easing.cubic),
  });

  const coreX = 960;
  const coreY = interpolate(f, [104, 165, 196], [320, 345, 520], CLAMP);
  const coreAlpha = interpolate(f, [102, 122], [0, 1], CLAMP);
  const coreRadius = interpolate(f, [102, 155, 184, 198], [8, 26, 48, 420], CLAMP);

  // Act 3 FAKER logo spring entrance
  const logoSp = spring({
    frame: Math.max(0, f - 200),
    fps,
    config: {damping: 12, stiffness: 185, mass: 0.72},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#090205', overflow: 'hidden', userSelect: 'none'}}>
      {!isAct3 ? (
        <>
          {/* Act 1 Dark Crimson Metallic Wing Podium */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{position: 'absolute', inset: 0, opacity: 1 - cyberAlpha * 0.88}}
          >
            <defs>
              <linearGradient id="t1-crimson" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8A0E2E" />
                <stop offset="50%" stopColor="#4F0619" />
                <stop offset="100%" stopColor="#1B0208" />
              </linearGradient>
            </defs>
            {/* Top metallic bar */}
            <polygon points="120,490 1680,490 1740,545 180,545" fill="url(#t1-crimson)" />
            {/* Slatted T1 wing ribs */}
            {[0, 1, 2, 3, 4].map((rib) => (
              <polygon
                key={rib}
                points={`${340 + rib * 55},${585 + rib * 74} ${1160 - rib * 25},${585 + rib * 74} ${1120 - rib * 25},${632 + rib * 74} ${395 + rib * 55},${632 + rib * 74}`}
                fill="url(#t1-crimson)"
                opacity={0.95 - rib * 0.12}
              />
            ))}
            <polygon points="1180,545 1690,545 1440,1040 1020,1040" fill="url(#t1-crimson)" opacity={0.82} />
          </svg>

          {/* Act 2 Neon Magenta-Violet-Cyan Cyber Grid Arena */}
          {cyberAlpha > 0.01 && (
            <div style={{position: 'absolute', inset: 0, opacity: cyberAlpha}}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle 760px at 50% 56%, #FF1E9A 0%, #9E2AD6 42%, #396EE5 78%, #2CC9E8 100%)',
                }}
              />
              {/* Fine HUD grid */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              {/* Perspective floor rays & HUD panels + crowd silhouettes */}
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
                {[-720, -420, -180, 0, 180, 420, 720].map((dx, i) => (
                  <line
                    key={i}
                    x1={960}
                    y1={560}
                    x2={960 + dx * 1.6}
                    y2={1080}
                    stroke="rgba(255,255,255,0.25)"
                    strokeWidth={1.6}
                  />
                ))}
                {/* Floating translucent HUD frames */}
                {[
                  [130, 80, 290, 150],
                  [1480, 110, 270, 140],
                  [220, 310, 210, 120],
                  [1490, 330, 230, 130],
                ].map(([rx, ry, rw, rh], idx) => (
                  <rect
                    key={idx}
                    x={rx}
                    y={ry}
                    width={rw}
                    height={rh}
                    rx={6}
                    fill="rgba(255,255,255,0.08)"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth={1.5}
                  />
                ))}
                {/* Left & right cheering audience silhouettes */}
                {Array.from({length: 7}, (_, i) => {
                  const lx = 68 + i * 54;
                  const rx = 1480 + i * 54;
                  return (
                    <g key={i} fill="rgba(220, 238, 255, 0.42)">
                      <circle cx={lx} cy={860} r={16} />
                      <rect x={lx - 18} y={882} width={36} height={110} rx={12} />
                      <circle cx={rx} cy={790} r={15} />
                      <rect x={rx - 17} y={810} width={34} height={100} rx={12} />
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* Five Championship Stars + Laser Connections + Core Orb */}
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
            <defs>
              <filter id="star-bloom" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="8" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="core-orb">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#FFD6F6" />
                <stop offset="100%" stopColor="#FF36B5" stopOpacity="0" />
              </radialGradient>
            </defs>

            {Array.from({length: 5}, (_, i) => {
              const dropStart = 4 + i * 7;
              const dropP = interpolate(f, [dropStart, dropStart + 16], [0, 1], {
                ...CLAMP,
                easing: Easing.out(Easing.back(1.3)),
              });
              if (dropP <= 0.01) return null;

              const rowX = 520 + i * 220;
              const rowY = 502;
              const archX = 560 + i * 200;
              const archY = 665 - Math.sin(((i + 0.5) / 5) * Math.PI) * 145;

              const sx0 = interpolate(dropP, [0, 1], [rowX - 180, rowX]);
              const sy0 = interpolate(dropP, [0, 1], [-80, rowY]);

              const midX = interpolate(archMorph, [0, 1], [sx0, archX]);
              const midY = interpolate(archMorph, [0, 1], [sy0, archY]);

              const sx = interpolate(converge, [0, 1], [midX, coreX]);
              const sy = interpolate(converge, [0, 1], [midY, coreY]);
              const starScale = (1 - converge * 0.65) * (0.7 + 0.3 * dropP);

              return (
                <g key={i}>
                  {coreAlpha > 0.05 && (
                    <line
                      x1={coreX}
                      y1={coreY}
                      x2={sx}
                      y2={sy}
                      stroke="#FFD2F5"
                      strokeWidth={2.4}
                      opacity={coreAlpha * 0.72}
                    />
                  )}
                  <g
                    transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${starScale.toFixed(3)}) translate(${-sx.toFixed(1)} ${-sy.toFixed(1)})`}
                    filter="url(#star-bloom)"
                  >
                    <polygon points={starPoints(sx, sy, 42, 18)} fill="#FF3A9E" opacity={0.55} />
                    <polygon points={starPoints(sx, sy, 36, 15)} fill="#FFFFFF" />
                  </g>
                </g>
              );
            })}

            {coreAlpha > 0.01 && (
              <circle
                cx={coreX}
                cy={coreY}
                r={coreRadius * 1.9}
                fill="url(#core-orb)"
                opacity={coreAlpha}
              />
            )}
          </svg>
        </>
      ) : (
        /* Act 3: Clean Pastel Lavender Tech Grid + Bold 3D Extruded "FAKER" */
        <AbsoluteFill style={{backgroundColor: '#E5E8F6'}}>
          {/* Lavender blueprint grid & subtle UI panels */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(to right, rgba(132, 140, 198, 0.22) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(132, 140, 198, 0.22) 1.5px, transparent 1.5px)',
              backgroundSize: '80px 80px',
            }}
          />
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
            {[
              [80, 740, 320, 260],
              [1510, 720, 330, 280],
              [120, 80, 280, 180],
              [1520, 90, 280, 180],
            ].map(([bx, by, bw, bh], idx) => (
              <rect
                key={idx}
                x={bx}
                y={by}
                width={bw}
                height={bh}
                rx={14}
                fill="rgba(186, 194, 236, 0.28)"
                stroke="rgba(140, 150, 212, 0.4)"
                strokeWidth={2}
              />
            ))}
          </svg>

          {/* Center 3D Extruded "FAKER" Title + 5-star badge */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${interpolate(logoSp, [0, 1], [0.55, 1]).toFixed(4)})`,
            }}
          >
            <div style={{position: 'relative', fontFamily: FONT}}>
              {/* 3D purple/magenta extruded block shadow */}
              {[14, 11, 8, 5, 2].map((off) => (
                <div
                  key={off}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: off,
                    fontSize: 215,
                    fontWeight: 900,
                    letterSpacing: 6,
                    color: off > 8 ? '#6E3BC9' : '#C93BB8',
                    WebkitTextStroke: '18px #7B38C8',
                    whiteSpace: 'nowrap',
                  }}
                >
                  FAKER
                </div>
              ))}
              {/* Crisp white face */}
              <div
                style={{
                  position: 'relative',
                  fontSize: 215,
                  fontWeight: 900,
                  letterSpacing: 6,
                  color: '#FFFFFF',
                  WebkitTextStroke: '7px #9E38C8',
                  whiteSpace: 'nowrap',
                }}
              >
                FAKER
              </div>
            </div>

            {/* Bottom horizontal rule + 5-star emblem */}
            <div
              style={{
                marginTop: 22,
                width: 960,
                height: 3,
                backgroundColor: 'rgba(130, 112, 196, 0.45)',
              }}
            />
            <svg width={240} height={46} viewBox="0 0 240 46" style={{marginTop: 14}}>
              {[44, 82, 120, 158, 196].map((sx, idx) => (
                <polygon
                  key={idx}
                  points={starPoints(sx, 22, idx === 2 ? 16 : 11, idx === 2 ? 7 : 5)}
                  fill={idx === 2 ? '#FFFFFF' : 'rgba(255,255,255,0.75)'}
                  stroke="#7D5CC6"
                  strokeWidth={2.5}
                />
              ))}
            </svg>
          </div>
        </AbsoluteFill>
      )}

      {/* White-magenta energy flash overlay */}
      {flash > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#FFF5FD',
            opacity: flash,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
