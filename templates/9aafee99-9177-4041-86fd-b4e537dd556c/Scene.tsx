import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 太阳下班 (The Sun Clocking Off)
 * 2880×3840 / 30fps / 840 frames (28.0s)
 *
 * Whimsical poetic sunset animation over a shimmering twilight sea:
 * A tiny airplane flies in leaving a white contrail, halts directly over the resting
 * sunset sun, and lowers a long swing seat. The smiling sun sits on the swing dangling
 * its tiny legs as the plane lifts it upward and diagonally out of the sky to "clock off",
 * turning the warm tangerine horizon gently into a serene starlit midnight ocean.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const STARS = Array.from({length: 68}, (_, i) => ({
  x: ((i * 197 + 43) % 940) + 30,
  y: ((i * 131 + 29) % 860) + 40,
  r: 1.2 + (i % 3) * 0.9,
  phase: i * 0.7,
}));

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Coordinate space: 1000 x 1333 (scales cleanly to 2880 x 3840)
  // Timeline across 840 frames:
  // 0..140: Plane flies from x=-60 to x=500 at y=280
  // 140..255: Swing ropes drop from plane (y=280) down to sun resting at (500, 965)
  // 255..470: Plane lifts sun slowly up to y=785 while sun smiles & swings legs
  // 470..680: Plane accelerates diagonally up-right carrying sun off-screen (x=500->1220, y=280->80)
  // 620..840: Warm orange sunset fades smoothly into starry midnight sky

  const planeX =
    f < 140
      ? interpolate(f, [0, 140], [-60, 500], {...CLAMP, easing: Easing.out(Easing.cubic)})
      : f < 470
        ? 500
        : interpolate(f, [470, 680], [500, 1260], {...CLAMP, easing: Easing.in(Easing.cubic)});

  const planeY =
    f < 470
      ? 280
      : interpolate(f, [470, 680], [280, 90], {...CLAMP, easing: Easing.in(Easing.quad)});

  const ropeLen = interpolate(f, [145, 255], [0, 710], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const liftOffset = interpolate(f, [270, 445], [0, -175], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const sunX = f < 470 ? 500 : planeX;
  const sunY =
    f < 270
      ? 968
      : f < 470
        ? 968 + liftOffset
        : 968 + liftOffset + (planeY - 280);

  const swingDeg =
    f >= 260
      ? Math.sin((f - 260) * 0.08) * (f > 470 ? 11 : 4.5)
      : 0;

  const faceOp = interpolate(f, [245, 275], [0, 1], CLAMP);
  const nightMix = interpolate(f, [560, 780], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const legKick = Math.sin(f * 0.25) * 6;

  return (
    <AbsoluteFill style={{backgroundColor: '#0E1624', overflow: 'hidden'}}>
      {/* Sunset Orange Sky Layer (fades out into nightMix) */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #F0921F 0%, #EC9D3C 42%, #B97D6E 68%, #6B5D74 75%, #2D4058 100%)',
          opacity: 1 - nightMix,
        }}
      />

      {/* Starry Night Sky Layer (fades in as sun clocks off) */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #0D1422 0%, #152136 52%, #1A2840 75%, #0F1A2C 100%)',
          opacity: nightMix,
        }}
      />

      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 1333"
        preserveAspectRatio="xMidYMid meet"
        style={{position: 'absolute', inset: 0}}
      >
        <defs>
          <radialGradient id="happySun" cx="42%" cy="38%" r="62%">
            <stop offset="0%" stopColor="#FFE97D" />
            <stop offset="55%" stopColor="#FFBC36" />
            <stop offset="100%" stopColor="#F5821F" />
          </radialGradient>
        </defs>

        {/* Night Stars appearing after sunset */}
        {nightMix > 0.05 &&
          STARS.map((st, i) => (
            <circle
              key={i}
              cx={st.x}
              cy={st.y}
              r={st.r}
              fill="#F8FAFC"
              opacity={nightMix * (0.35 + Math.sin(f * 0.1 + st.phase) * 0.45)}
            />
          ))}

        {/* Ocean Horizon Plane */}
        <rect
          x={0}
          y={1000}
          width={1000}
          height={333}
          fill={nightMix > 0.6 ? '#142238' : '#4C5B73'}
          opacity={0.72}
        />

        {/* Shimmering Golden Water Reflections */}
        {1 - nightMix > 0.02 &&
          Array.from({length: 14}, (_, i) => {
            const ry = 1018 + i * 21;
            const rw = Math.max(40, 260 - i * 12) * (1 - nightMix);
            const drift = Math.sin(f * 0.08 + i * 0.9) * 26;
            return (
              <ellipse
                key={i}
                cx={500 + drift}
                cy={ry}
                rx={rw}
                ry={3.8}
                fill="#FFD275"
                opacity={(0.52 - i * 0.028) * (1 - nightMix)}
              />
            );
          })}

        {/* Airplane Contrail */}
        <line
          x1={f < 470 ? -40 : 500}
          y1={f < 470 ? 280 : 280}
          x2={planeX - 18}
          y2={planeY}
          stroke="rgba(255, 245, 224, 0.45)"
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Swing Ropes & Seat + Cute Sun Riding Swing */}
        <g transform={`rotate(${swingDeg.toFixed(2)} ${planeX} ${planeY})`}>
          {ropeLen > 4 && (
            <>
              <line
                x1={planeX - 6}
                y1={planeY + 6}
                x2={planeX - 68}
                y2={Math.min(sunY + 46, planeY + ropeLen)}
                stroke="#E5E7EB"
                strokeWidth={3.2}
              />
              <line
                x1={planeX + 6}
                y1={planeY + 6}
                x2={planeX + 68}
                y2={Math.min(sunY + 46, planeY + ropeLen)}
                stroke="#E5E7EB"
                strokeWidth={3.2}
              />
              {/* Wooden Swing Seat Board */}
              <rect
                x={planeX - 86}
                y={Math.min(sunY + 42, planeY + ropeLen) - 6}
                width={172}
                height={14}
                rx={5}
                fill="#D6D3CD"
                stroke="#78716C"
                strokeWidth={2}
              />
            </>
          )}

          {/* Adorable Sun Character */}
          <g transform={`translate(${sunX.toFixed(1)}, ${sunY.toFixed(1)})`}>
            {/* Dangling cute legs when lifted */}
            {f >= 270 && (
              <g stroke="#292524" strokeWidth={5} strokeLinecap="round">
                <line x1={-16} y1={44} x2={-20} y2={68 + legKick} />
                <line x1={16} y1={44} x2={20} y2={68 - legKick} />
              </g>
            )}
            <circle r={48} fill="url(#happySun)" />
            {/* Cute eyes & tiny smile */}
            {faceOp > 0.02 && (
              <g opacity={faceOp}>
                <circle cx={-15} cy={-4} r={4.5} fill="#292524" />
                <circle cx={15} cy={-4} r={4.5} fill="#292524" />
                <path
                  d="M -9 10 Q 0 18 9 10"
                  fill="none"
                  stroke="#292524"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
                {/* Tiny hands holding ropes */}
                <circle cx={-52} cy={12} r={5} fill="#292524" />
                <circle cx={52} cy={12} r={5} fill="#292524" />
              </g>
            )}
          </g>
        </g>

        {/* Minimalist Tiny Airplane */}
        <g transform={`translate(${planeX.toFixed(1)}, ${planeY.toFixed(1)}) rotate(${f > 470 ? -12 : 0})`}>
          <path d="M -24 0 L 22 0 L 14 -6 L -10 -6 Z" fill="#334155" />
          <polygon points="-22,0 -28,-12 -14,-4" fill="#475569" />
          <polygon points="-2,0 10,8 -8,4" fill="#64748B" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
