import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 黄铜表 · 动态标题模板
 * 1920×1080 / 30fps / 479 frames (16.0s)
 *
 * Steampunk warm-brass pressure gauge title template (#3C2B1B backdrop):
 * Oversized antique brass dial with 0-25-50-75-100 calibrations and sweeping needle,
 * three interlocking copper gears spinning in sync, riveted brass piping feeding a
 * framed side viewport, and bold gold chapter title "Part.02 / 满格压力 / AT FULL SCALE".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const Gear: React.FC<{cx: number; cy: number; r: number; teeth: number; rot: number; fill: string}> = ({
  cx,
  cy,
  r,
  teeth,
  rot,
  fill,
}) => {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth;
    const rad = i % 2 === 0 ? r + 9 : r - 4;
    pts.push(`${(Math.cos(a) * rad).toFixed(1)},${(Math.sin(a) * rad).toFixed(1)}`);
  }
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rot.toFixed(1)})`}>
      <polygon points={pts.join(' ')} fill={fill} stroke="#2A1A0E" strokeWidth={3} />
      <circle r={r * 0.56} fill="#3B2716" stroke="#2A1A0E" strokeWidth={3} />
      <circle r={r * 0.22} fill={fill} />
    </g>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two clean 240-frame showcase loops inside 479 frames
  const cycleF = f % 240;
  const uiIn = interpolate(cycleF, [6, 36], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const needleProg = interpolate(cycleF, [24, 155, 200, 232], [0, 0.96, 1.0, 0.08], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  // Sweep from -135 deg (0) to +135 deg (100)
  const needleDeg = -135 + needleProg * 270;
  const titleIn = interpolate(cycleF, [58, 92], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const subIn = interpolate(cycleF, [82, 114], [0, 1], CLAMP);

  const gearAngle = f * 1.35;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 38% 48%, #4F3A24 0%, #3A2A1A 55%, #261B11 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#E8BD67',
      }}
    >
      {/* Subtle architectural steampunk grid lines */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        {/* Faint background decorative gears */}
        <g opacity={0.14}>
          <Gear cx={140} cy={170} r={115} teeth={16} rot={gearAngle * 0.35} fill="#A67638" />
          <Gear cx={160} cy={890} r={140} teeth={18} rot={-gearAngle * 0.25} fill="#A67638" />
          <Gear cx={1780} cy={190} r={120} teeth={16} rot={-gearAngle * 0.3} fill="#A67638" />
        </g>

        {/* Interlocking Copper Gear Train top-right of Gauge */}
        <g opacity={uiIn}>
          <Gear cx={890} cy={165} r={82} teeth={14} rot={gearAngle} fill="#B85A26" />
          <Gear cx={1030} cy={210} r={62} teeth={11} rot={-gearAngle * 1.27 + 12} fill="#C96A2E" />
          <Gear cx={1135} cy={130} r={42} teeth={9} rot={gearAngle * 1.56} fill="#A94F1E" />
        </g>

        {/* Riveted Brass Pipes connecting gauge to right frame */}
        <g opacity={uiIn}>
          <path
            d="M 960 510 L 1120 510 L 1120 690 L 1220 690"
            fill="none"
            stroke="#A88A56"
            strokeWidth={14}
            strokeLinejoin="round"
          />
          <path
            d="M 960 510 L 1120 510 L 1120 690 L 1220 690"
            fill="none"
            stroke="#DFC286"
            strokeWidth={4}
            strokeLinejoin="round"
            opacity={0.7}
          />
        </g>

        {/* Main Hero Brass Pressure Gauge */}
        <g transform="translate(590, 505)">
          <defs>
            <radialGradient id="dialFace" cx="46%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#E4BA6C" />
              <stop offset="68%" stopColor="#C89342" />
              <stop offset="100%" stopColor="#8E5F24" />
            </radialGradient>
            <linearGradient id="brassRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFB668" />
              <stop offset="50%" stopColor="#7C5626" />
              <stop offset="100%" stopColor="#C79647" />
            </linearGradient>
          </defs>

          {/* Outer Bezel */}
          <circle r={396} fill="url(#brassRim)" stroke="#23170D" strokeWidth={8} />
          <circle r={358} fill="url(#dialFace)" stroke="#4E3418" strokeWidth={6} />
          <circle r={332} fill="none" stroke="#5A3C1C" strokeWidth={2} strokeDasharray="5 7" opacity={0.7} />

          {/* Dark Bronze Inner Sector Arc */}
          <path
            d="M -178 -118 A 214 214 0 0 1 178 -118 L 118 -78 A 142 142 0 0 0 -118 -78 Z"
            fill="#3B2915"
            stroke="#24180B"
            strokeWidth={4}
          />

          {/* Calibration Ticks */}
          {Array.from({length: 41}, (_, i) => {
            const deg = -135 + (i * 270) / 40;
            const rad = ((deg - 90) * Math.PI) / 180;
            const major = i % 10 === 0;
            const mid = i % 5 === 0;
            const r1 = major ? 268 : mid ? 284 : 296;
            const r2 = 318;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * r1}
                y1={Math.sin(rad) * r1}
                x2={Math.cos(rad) * r2}
                y2={Math.sin(rad) * r2}
                stroke={major ? '#26170A' : '#533517'}
                strokeWidth={major ? 5 : 2.2}
                strokeLinecap="round"
              />
            );
          })}

          {/* Dial Numbers: 0, 25, 50, 75, 100 */}
          {[
            {txt: '0', x: -195, y: 205},
            {txt: '25', x: -245, y: -62},
            {txt: '50', x: 0, y: -232},
            {txt: '75', x: 245, y: -62},
            {txt: '100', x: 195, y: 205},
          ].map((n) => (
            <text
              key={n.txt}
              x={n.x}
              y={n.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#2B1B0D"
              fontFamily={MONO}
              fontSize={28}
              fontWeight={800}
            >
              {n.txt}
            </text>
          ))}

          {/* Bottom engraving */}
          <text
            x={0}
            y={252}
            textAnchor="middle"
            fill="#5D3E1C"
            fontFamily={MONO}
            fontSize={16}
            letterSpacing={4}
          >
            EMPTY REST
          </text>

          {/* Sweeping Pressure Needle */}
          <g transform={`rotate(${needleDeg.toFixed(2)})`}>
            <polygon points="-10,58 10,58 3,-266 -3,-266" fill="#23160B" />
            <circle r={34} fill="#342212" stroke="#D8A756" strokeWidth={5} />
            <circle r={12} fill="#E4BA6C" />
          </g>
        </g>

        {/* Bottom Brass Nameplate */}
        <g opacity={uiIn}>
          <rect x={165} y={962} width={860} height={44} rx={8} fill="#7B623C" stroke="#291B0E" strokeWidth={4} />
          <text x={200} y={991} fill="#EBD095" fontFamily={MONO} fontSize={18} letterSpacing={5}>
            BRASS PORT · GEAR TRAIN
          </text>
        </g>
      </svg>

      {/* Right Side Title Area */}
      <div
        style={{
          position: 'absolute',
          left: 1215,
          top: 255,
          opacity: titleIn,
          transform: `translateX(${((1 - titleIn) * 42).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 22,
            letterSpacing: 3,
            color: '#B58446',
            marginBottom: 14,
          }}
        >
          Part.02
        </div>
        <div
          style={{
            fontSize: 108,
            fontWeight: 900,
            color: '#EAC16A',
            letterSpacing: 8,
            textShadow: '0 8px 26px rgba(0, 0, 0, 0.55)',
            lineHeight: 1.05,
          }}
        >
          满格压力
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 24,
            letterSpacing: 6,
            color: '#C79B58',
            marginTop: 22,
            opacity: subIn,
          }}
        >
          AT FULL SCALE
        </div>
      </div>

      {/* Right Bottom Riveted Brass Display Box */}
      <div
        style={{
          position: 'absolute',
          left: 1215,
          top: 528,
          width: 560,
          height: 452,
          borderRadius: 34,
          backgroundColor: '#3B2B1C',
          border: '12px solid #8A6F46',
          boxShadow: 'inset 0 12px 34px rgba(0,0,0,0.55), 0 18px 42px rgba(0,0,0,0.45)',
          opacity: uiIn,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 4, color: '#9E7D4E'}}>
          LIVE PRESSURE
        </div>
        <div style={{fontFamily: MONO, fontSize: 112, fontWeight: 800, color: '#EAC16A'}}>
          {Math.round(needleProg * 100)}%
        </div>
        <div style={{width: 340, height: 12, borderRadius: 6, backgroundColor: '#241910', overflow: 'hidden'}}>
          <div style={{width: `${(needleProg * 100).toFixed(1)}%`, height: '100%', backgroundColor: '#DF9B3A'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
