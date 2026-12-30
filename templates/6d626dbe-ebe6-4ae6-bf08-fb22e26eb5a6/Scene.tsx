import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Money Typography · Remotion 复刻
 * 720×1280 / 30fps / 150 frames (5.0s)
 *
 * Act I (frames 0..61): "You're Making 1 MILLION dollar" with two angled $100 stacks
 * and subtle architectural construction lines on warm grid paper.
 * Act II (frames 62..149): "True Value Always SHINE" with a glowing vintage kerosene
 * lantern on the left, monochrome botanical silhouettes, and sweeping geometric arcs.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const kf = (f: number, inp: number[], out: number[]) => interpolate(f, inp, out, CLAMP);
const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

const FONT = '"Helvetica Neue", "Inter", Arial, sans-serif';

const CashBundle: React.FC<{flip?: boolean}> = ({flip}) => (
  <div
    style={{
      width: 390,
      height: 205,
      position: 'relative',
      transform: flip ? 'scaleX(-1)' : undefined,
      filter: 'drop-shadow(0 18px 22px rgba(42, 46, 36, 0.34))',
    }}
  >
    {/* Stacked bill edge thickness */}
    {Array.from({length: 7}, (_, i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: (7 - i) * 1.8,
          top: (7 - i) * 2.2,
          width: 372,
          height: 186,
          borderRadius: 6,
          backgroundColor: i % 2 === 0 ? '#878b78' : '#6d7261',
          border: '1px solid rgba(52,56,45,0.45)',
        }}
      />
    ))}

    {/* Top $100 bill face */}
    <svg
      width={372}
      height={186}
      viewBox="0 0 372 186"
      style={{position: 'absolute', left: 0, top: 0, borderRadius: 6, overflow: 'hidden'}}
    >
      <defs>
        <linearGradient id="bill-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d7dacb" />
          <stop offset="50%" stopColor="#c4c9b4" />
          <stop offset="100%" stopColor="#adb39c" />
        </linearGradient>
        <pattern id="guilloche" width="8" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M 0 4 Q 2 0 4 4 T 8 4"
            fill="none"
            stroke="#59624c"
            strokeWidth="0.6"
            opacity="0.35"
          />
        </pattern>
      </defs>

      <rect width={372} height={186} rx={6} fill="url(#bill-paper)" />
      <rect width={372} height={186} fill="url(#guilloche)" />

      {/* Ornate engraved border */}
      <rect
        x={10}
        y={10}
        width={352}
        height={166}
        rx={4}
        fill="none"
        stroke="#48513d"
        strokeWidth={4.5}
      />
      <rect
        x={16}
        y={16}
        width={340}
        height={154}
        rx={2}
        fill="none"
        stroke="#5d6650"
        strokeWidth={1.4}
        strokeDasharray="4 2"
      />

      {/* Corner 100 numerals */}
      <text
        x={24}
        y={42}
        fill="#3c4433"
        fontSize={24}
        fontWeight={800}
        fontFamily="Georgia, serif"
        letterSpacing={-1}
      >
        100
      </text>
      <text
        x={28}
        y={162}
        fill="#3c4433"
        fontSize={26}
        fontWeight={900}
        fontFamily="Georgia, serif"
      >
        100
      </text>
      <text
        x={285}
        y={162}
        fill="#3c4433"
        fontSize={28}
        fontWeight={900}
        fontFamily="Georgia, serif"
      >
        100
      </text>

      {/* Serial number & Treasury seal */}
      <text
        x={32}
        y={68}
        fill="#495641"
        fontSize={11}
        fontWeight={700}
        fontFamily="monospace"
        letterSpacing={1}
      >
        AB 10872496 B
      </text>
      <text x={34} y={82} fill="#495641" fontSize={11} fontWeight={700} fontFamily="monospace">
        B2
      </text>

      <circle cx={96} cy={112} r={19} fill="none" stroke="#3f4a37" strokeWidth={2.5} />
      <circle
        cx={96}
        cy={112}
        r={14}
        fill="#4a5640"
        opacity={0.75}
        stroke="#353e2e"
        strokeWidth={1.5}
      />
      <path d="M 88 112 L 104 112 M 96 104 L 96 120" stroke="#cfd4c0" strokeWidth={1.5} />
      <rect x={44} y={138} width={88} height={3} fill="#4e5743" opacity={0.7} />
      <rect x={52} y={145} width={72} height={2.5} fill="#4e5743" opacity={0.55} />

      {/* Engraved oval portrait */}
      <ellipse
        cx={202}
        cy={95}
        rx={56}
        ry={68}
        fill="#b8bda9"
        stroke="#464f3c"
        strokeWidth={3}
      />
      {/* Stylized engraved bust silhouette + shading */}
      <ellipse cx={204} cy={82} rx={26} ry={32} fill="#6e7562" />
      <ellipse cx={208} cy={80} rx={20} ry={25} fill="#9ca28e" />
      <circle cx={201} cy={76} r={3} fill="#3f4636" />
      <circle cx={214} cy={76} r={2.8} fill="#3f4636" />
      <path d="M 206 78 L 208 88 L 203 89" fill="none" stroke="#4c5341" strokeWidth={1.8} />
      <path d="M 199 95 Q 207 99 214 95" fill="none" stroke="#474e3d" strokeWidth={1.8} />
      <path d="M 160 152 Q 202 114 246 152 Z" fill="#4f5744" />
    </svg>

    {/* Crisp white paper currency strap */}
    <div
      style={{
        position: 'absolute',
        left: 224,
        top: -3,
        width: 82,
        height: 196,
        borderRadius: 3,
        background: 'linear-gradient(90deg, #f3f4ef 0%, #ffffff 45%, #e5e7e0 100%)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.16), inset 0 0 0 1px rgba(255,255,255,0.8)',
      }}
    />
  </div>
);

const BotanicalBranch: React.FC<{
  style?: React.CSSProperties;
  swayDeg: number;
  flip?: boolean;
}> = ({style, swayDeg, flip}) => {
  const leaves: Array<[number, number, number, number]> = [
    [55, 165, -40, 1.0],
    [82, 138, 25, 0.92],
    [115, 120, -55, 1.05],
    [142, 132, 38, 0.88],
    [175, 98, -32, 1.1],
    [205, 108, 44, 0.95],
    [238, 78, -48, 1.0],
    [268, 86, 30, 0.9],
    [298, 56, -25, 0.85],
    [136, 168, 65, 0.95],
    [168, 184, 15, 0.85],
    [196, 155, -20, 0.82],
    [235, 136, 58, 0.96],
    [268, 152, 12, 0.88],
    [92, 92, -72, 0.9],
    [122, 68, -18, 0.86],
    [156, 54, -60, 0.92],
  ];
  return (
    <svg
      width={360}
      height={260}
      viewBox="0 0 360 260"
      style={{
        position: 'absolute',
        filter: 'drop-shadow(6px 10px 8px rgba(35, 38, 32, 0.28))',
        transform: `${flip ? 'scale(-1, -1) ' : ''}rotate(${swayDeg.toFixed(2)}deg)`,
        ...style,
      }}
    >
      <g fill="none" stroke="#2f322d" strokeLinecap="round">
        <path d="M 10 205 Q 115 140 325 46" strokeWidth={3.6} />
        <path d="M 118 145 Q 185 162 285 152" strokeWidth={2.4} />
        <path d="M 86 160 Q 118 92 172 44" strokeWidth={2.2} />
        <path d="M 196 105 Q 245 128 295 118" strokeWidth={2} />
      </g>
      {leaves.map(([lx, ly, rot, sc], idx) => (
        <g key={idx} transform={`translate(${lx} ${ly}) rotate(${rot}) scale(${sc})`}>
          <path
            d="M 0 0 C 10 -14, 26 -14, 36 0 C 26 14, 10 14, 0 0 Z"
            fill={idx % 3 === 0 ? '#232621' : idx % 2 === 0 ? '#353832' : '#454942'}
          />
          <line x1={2} y1={0} x2={30} y2={0} stroke="#696d64" strokeWidth={0.8} opacity={0.5} />
        </g>
      ))}
    </svg>
  );
};

const VintageLantern: React.FC<{glowRgb: [number, number, number]; sway: number}> = ({
  glowRgb,
  sway,
}) => {
  const [r, g, b] = glowRgb;
  const glowStrength = Math.max(0, Math.min(1, (r - 100) / 115));

  return (
    <div
      style={{
        position: 'absolute',
        left: -135,
        top: 22,
        width: 420,
        height: 1020,
        transformOrigin: '210px 20px',
        transform: `rotate(${sway.toFixed(2)}deg)`,
        filter: 'drop-shadow(12px 18px 22px rgba(25, 28, 22, 0.32))',
      }}
    >
      <svg width={420} height={1020} viewBox="0 0 420 1020">
        <defs>
          <linearGradient id="metal-dark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e2124" />
            <stop offset="38%" stopColor="#5a6066" />
            <stop offset="68%" stopColor="#2a2e32" />
            <stop offset="100%" stopColor="#17191c" />
          </linearGradient>
          <radialGradient id="glass-flame" cx="46%" cy="52%" r="54%">
            <stop
              offset="0%"
              stopColor={`rgb(${Math.min(255, r + 35)}, ${Math.min(255, g + 35)}, ${Math.min(255, b + 35)})`}
            />
            <stop offset="52%" stopColor={`rgb(${r}, ${g}, ${b})`} />
            <stop offset="86%" stopColor="rgb(68, 74, 46)" />
            <stop offset="100%" stopColor="rgb(34, 38, 32)" />
          </radialGradient>
        </defs>

        {/* Curved wire bail handle */}
        <path
          d="M 45 450 C -20 90, 395 -40, 390 190 C 388 265, 344 330, 342 385"
          fill="none"
          stroke="#5f6468"
          strokeWidth={5.5}
          strokeLinecap="round"
        />
        <circle cx={342} cy={394} r={8} fill="none" stroke="#45494d" strokeWidth={4} />

        {/* Side air tubes */}
        <path
          d="M 295 450 C 362 520, 366 720, 290 835 L 336 915"
          fill="none"
          stroke="url(#metal-dark)"
          strokeWidth={18}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Top chimney dome & brim */}
        <ellipse cx={165} cy={365} rx={78} ry={26} fill="url(#metal-dark)" />
        <rect x={87} y={365} width={156} height={54} rx={10} fill="url(#metal-dark)" />
        {[110, 134, 158, 182, 206].map((hx) => (
          <circle key={hx} cx={hx} cy={388} r={5} fill="#141618" />
        ))}
        <path
          d="M 38 446 Q 165 398 312 456 Q 165 480 38 446 Z"
          fill="url(#metal-dark)"
          stroke="#1c1e20"
          strokeWidth={2}
        />

        {/* Glowing glass globe */}
        <path
          d="M 68 456 C 36 565, 42 715, 86 798 L 246 798 C 296 715, 304 565, 264 456 Z"
          fill="url(#glass-flame)"
          stroke="#3b4036"
          strokeWidth={3}
        />
        {/* Specular glass reflection */}
        <path
          d="M 218 474 C 248 560, 248 690, 214 776"
          fill="none"
          stroke={`rgba(255, 255, 240, ${(0.22 + 0.25 * glowStrength).toFixed(2)})`}
          strokeWidth={14}
          strokeLinecap="round"
        />

        {/* Wire guard ribs */}
        <path
          d="M 168 452 L 154 810 M 78 458 L 76 802 M 256 458 L 242 802"
          fill="none"
          stroke="#2c3033"
          strokeWidth={4.5}
        />
        {[535, 625, 715].map((wy, idx) => (
          <path
            key={wy}
            d={`M ${48 + idx * 4} ${wy} Q 172 ${wy + 26} ${304 - idx * 6} ${wy - 8}`}
            fill="none"
            stroke="#2c3033"
            strokeWidth={5.5}
          />
        ))}

        {/* Base fuel fount & bottom ring */}
        <rect x={68} y={796} width={196} height={44} rx={12} fill="url(#metal-dark)" />
        <ellipse cx={166} cy={876} rx={122} ry={42} fill="url(#metal-dark)" />
        <path
          d="M 26 942 Q 176 972 342 918"
          fill="none"
          stroke="#464b4f"
          strokeWidth={11}
          strokeLinecap="round"
        />
        <line x1={154} y1={812} x2={148} y2={966} stroke="#363a3e" strokeWidth={6} />
      </svg>
    </div>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const isAct2 = f >= 62;

  // Act I animations (frames 0..61)
  const youIn = easeOut(f, 1, 8);
  const makingIn = easeOut(f, 8, 16);
  const milIn = easeOut(f, 16, 27);
  const dollarIn = easeOut(f, 29, 39);

  const topCashShift = interpolate(f, [0, 26, 61], [58, 8, -10], CLAMP);
  const botCashShift = interpolate(f, [0, 26, 61], [-58, -6, 12], CLAMP);
  const lineDrift = interpolate(f, [0, 61], [0, 22], CLAMP);

  // Act II animations (frames 62..149)
  const af = Math.max(0, f - 62);
  const trueIn = easeOut(af, 2, 9);
  const valIn = easeOut(af, 10, 17);
  const alwIn = easeOut(af, 17, 24);
  const shineIn = easeOut(af, 21, 33);

  const glowR = Math.round(kf(f, [62, 74, 92, 114, 132, 149], [105, 169, 204, 210, 176, 150]));
  const glowG = Math.round(kf(f, [62, 74, 92, 114, 132, 149], [108, 176, 208, 215, 179, 149]));
  const glowB = Math.round(kf(f, [62, 74, 92, 114, 132, 149], [57, 85, 117, 133, 128, 104]));
  const sway = Math.sin(af * 0.08) * 1.1;

  // Sweeping background architectural grey bands in Act II
  const band1Progress = easeOut(af, 26, 56);
  const band2Progress = easeOut(af, 40, 74);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#E4E6DB',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Subtle square graph paper texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(90, 94, 82, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(90, 94, 82, 0.055) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
        }}
      />

      {!isAct2 ? (
        <>
          {/* Act I geometric construction lines */}
          <svg
            width={720}
            height={1280}
            viewBox="0 0 720 1280"
            style={{position: 'absolute', inset: 0}}
          >
            <line
              x1={528 - lineDrift * 0.5}
              y1={-40}
              x2={212 - lineDrift * 0.5}
              y2={1320}
              stroke="rgba(104, 108, 98, 0.42)"
              strokeWidth={2}
            />
            <line
              x1={-40}
              y1={496 + lineDrift * 0.4}
              x2={760}
              y2={212 + lineDrift * 0.4}
              stroke="rgba(104, 108, 98, 0.36)"
              strokeWidth={2}
            />
            <line
              x1={110}
              y1={1010 - lineDrift * 0.3}
              x2={760}
              y2={615 - lineDrift * 0.3}
              stroke="rgba(104, 108, 98, 0.38)"
              strokeWidth={2}
            />
          </svg>

          {/* Top-right angled $100 bundle */}
          <div
            style={{
              position: 'absolute',
              left: 448 + topCashShift,
              top: 170 - topCashShift * 0.6,
              transform: 'rotate(-36deg)',
            }}
          >
            <CashBundle />
          </div>

          {/* Bottom-left angled $100 bundle */}
          <div
            style={{
              position: 'absolute',
              left: -56 + botCashShift,
              top: 842 - botCashShift * 0.5,
              transform: 'rotate(-38deg)',
            }}
          >
            <CashBundle flip />
          </div>

          {/* Center kinetic typography */}
          <div
            style={{
              position: 'absolute',
              left: 160,
              top: 554,
              width: 460,
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 12,
                fontSize: 43,
                fontWeight: 500,
                color: '#4B4E47',
                letterSpacing: -0.6,
                lineHeight: 1.15,
              }}
            >
              <span
                style={{
                  opacity: youIn,
                  transform: `translateY(${((1 - youIn) * 12).toFixed(1)}px)`,
                }}
              >
                You&apos;re
              </span>
              <span
                style={{
                  opacity: makingIn,
                  transform: `translateY(${((1 - makingIn) * 12).toFixed(1)}px)`,
                }}
              >
                Making
              </span>
            </div>

            <div
              style={{
                marginTop: 4,
                fontSize: 88,
                fontWeight: 800,
                color: `rgba(79, 82, 75, ${(0.25 + 0.75 * milIn).toFixed(3)})`,
                letterSpacing: -1.8,
                lineHeight: 1.04,
                transform: `translateY(${((1 - milIn) * 14).toFixed(1)}px)`,
              }}
            >
              1 MILLION
            </div>

            <div
              style={{
                marginTop: 6,
                textAlign: 'right',
                paddingRight: 20,
                fontSize: 54,
                fontWeight: 400,
                color: '#6E7168',
                letterSpacing: -0.8,
                opacity: dollarIn,
                transform: `translateY(${((1 - dollarIn) * 10).toFixed(1)}px)`,
              }}
            >
              dollar
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Act II sweeping architectural grey bands */}
          <svg
            width={720}
            height={1280}
            viewBox="0 0 720 1280"
            style={{position: 'absolute', inset: 0}}
          >
            {/* Subtle top-right vertical bar */}
            <rect
              x={624}
              y={-20}
              width={56}
              height={340}
              fill="rgba(128, 132, 122, 0.22)"
              transform="rotate(4 650 150)"
            />
            {band1Progress > 0.01 && (
              <path
                d="M 150 790 Q 440 960 760 1125"
                fill="none"
                stroke="rgba(116, 120, 110, 0.28)"
                strokeWidth={38}
                strokeDasharray={800}
                strokeDashoffset={800 * (1 - band1Progress)}
              />
            )}
            {band2Progress > 0.01 && (
              <path
                d="M 555 620 Q 495 940 340 1260"
                fill="none"
                stroke="rgba(116, 120, 110, 0.25)"
                strokeWidth={34}
                strokeDasharray={760}
                strokeDashoffset={760 * (1 - band2Progress)}
              />
            )}
          </svg>

          {/* Botanical silhouettes top-right & bottom-left */}
          <BotanicalBranch style={{right: -32, top: 8}} swayDeg={sway * 0.9} />
          <BotanicalBranch style={{left: -38, bottom: -18}} swayDeg={-sway * 0.8} flip />

          {/* Left vintage lantern with breathing warm glow */}
          <VintageLantern glowRgb={[glowR, glowG, glowB]} sway={sway * 0.35} />

          {/* Right-center "True Value Always SHINE" typography */}
          <div
            style={{
              position: 'absolute',
              left: 290,
              top: 576,
              width: 400,
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 10,
                fontSize: 40,
                fontWeight: 500,
                color: '#4F524A',
                letterSpacing: -0.6,
                lineHeight: 1.15,
              }}
            >
              <span
                style={{
                  opacity: trueIn,
                  transform: `translateY(${((1 - trueIn) * 10).toFixed(1)}px)`,
                }}
              >
                True
              </span>
              <span
                style={{
                  opacity: valIn,
                  transform: `translateY(${((1 - valIn) * 10).toFixed(1)}px)`,
                }}
              >
                Value
              </span>
              <span
                style={{
                  opacity: alwIn,
                  transform: `translateY(${((1 - alwIn) * 10).toFixed(1)}px)`,
                }}
              >
                Always
              </span>
            </div>

            <div
              style={{
                marginTop: 2,
                fontSize: 108,
                fontWeight: 800,
                color: '#54574F',
                letterSpacing: -2,
                lineHeight: 0.98,
                textShadow: '0 4px 10px rgba(60, 62, 54, 0.14)',
                opacity: shineIn,
                transform: `translateY(${((1 - shineIn) * 14).toFixed(1)}px) scale(${(0.96 + 0.04 * shineIn).toFixed(3)})`,
                transformOrigin: 'left center',
              }}
            >
              SHINE
            </div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
