import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 8月27日 (2)(1)-15 · SWE Marathon 长链路测试对比
 * 1920×1080 / 30fps / 240 frames (8.0s)
 *
 * Light brushed-silver industrial background (#D2D2D2) with soft defocused mechanical
 * gears on both sides.
 * Act 1 (0..48): Dynamic staggered title "长 链路 测试 / Long link testing".
 * Act 2 (48..240): "SWE Marathon 长链路测试" benchmark scoreboard rolling in Kimi K3 (42.0),
 *   Fable 5 (35.0) — both highlighted with amber blocks — and GPT-5.6Sol (39.0),
 *   accompanied by synchronized white-outlined commentary subtitles.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SERIF_CN = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, serif';
const SANS_FONT = '"Inter", "PingFang SC", "Helvetica Neue", Arial, sans-serif';

const GearDecor: React.FC<{cx: number; cy: number; r: number; rot: number}> = ({cx, cy, r, rot}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${rot})`} opacity={0.46}>
    {Array.from({length: 12}, (_, i) => (
      <rect
        key={i}
        x={-r * 0.14}
        y={-r * 1.18}
        width={r * 0.28}
        height={r * 0.3}
        rx={4}
        fill="#6D6D6D"
        transform={`rotate(${i * 30})`}
      />
    ))}
    <circle cx={0} cy={0} r={r} fill="#8A8A8A" stroke="#5A5A5A" strokeWidth={6} />
    <circle cx={0} cy={0} r={r * 0.56} fill="#B8B8B8" stroke="#666666" strokeWidth={5} />
    <circle cx={0} cy={0} r={r * 0.22} fill="#5C5C5C" />
  </g>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const isBoard = f >= 46;

  // Act 1 kinetic words
  const w1 = spring({frame: f, fps, config: {damping: 12, stiffness: 180}});
  const w2 = spring({frame: Math.max(0, f - 5), fps, config: {damping: 12, stiffness: 180}});
  const w3 = spring({frame: Math.max(0, f - 10), fps, config: {damping: 12, stiffness: 180}});
  const subEn = interpolate(f, [8, 24], [0, 1], CLAMP);

  // Act 2 scoreboard timings
  const bf = Math.max(0, f - 46);
  const headIn = interpolate(bf, [0, 12], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const row1In = interpolate(bf, [10, 22], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const row2In = interpolate(bf, [26, 38], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const row3In = interpolate(bf, [44, 56], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const hiBox = interpolate(bf, [56, 68], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  const s1Val = interpolate(bf, [10, 24], [0, 42.0], CLAMP);
  const s2Val = interpolate(bf, [26, 40], [0, 35.0], CLAMP);
  const s3Val = interpolate(bf, [44, 58], [0, 39.0], CLAMP);

  let subtitle = '';
  if (f >= 4 && f < 45) subtitle = '在这个长链路的测试里面';
  else if (f >= 52 && f < 88) subtitle = 'K3拿了42分';
  else if (f >= 90 && f < 145) subtitle = '比Fable 5的35分高出了7分';
  else if (f >= 146 && f < 168) subtitle = '也就是说';
  else if (f >= 170) subtitle = 'K3虽然不是里面最高的但最稳';

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 45%, #E3E3E3 0%, #CACACA 62%, #B2B2B2 100%)',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Defocused mechanical gears background */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{position: 'absolute', inset: 0, filter: 'blur(9px)'}}
      >
        <GearDecor cx={210} cy={660} r={145} rot={f * 0.4} />
        <GearDecor cx={530} cy={790} r={115} rot={-f * 0.55} />
        <GearDecor cx={1760} cy={520} r={160} rot={-f * 0.35} />
        <GearDecor cx={1360} cy={830} r={120} rot={f * 0.45} />
      </svg>

      {!isBoard ? (
        /* Act 1: "长 链路 测试" kinetic typography */
        <div style={{position: 'absolute', inset: 0}}>
          <div
            style={{
              position: 'absolute',
              left: 330,
              top: 230,
              fontFamily: SERIF_CN,
              fontSize: 280,
              fontWeight: 900,
              color: '#1E1E1E',
              transform: `scale(${w1.toFixed(3)}) rotate(-4deg)`,
            }}
          >
            长
          </div>
          <div
            style={{
              position: 'absolute',
              left: 690,
              top: 345,
              fontFamily: SERIF_CN,
              fontSize: 190,
              fontWeight: 900,
              color: '#2B2B2B',
              transform: `scale(${w2.toFixed(3)})`,
            }}
          >
            链路
          </div>
          <div
            style={{
              position: 'absolute',
              left: 1185,
              top: 315,
              fontFamily: SERIF_CN,
              fontSize: 168,
              fontWeight: 900,
              color: '#3A3A3A',
              transform: `scale(${w3.toFixed(3)}) rotate(3deg)`,
            }}
          >
            测试
          </div>
          <div
            style={{
              position: 'absolute',
              left: 385,
              top: 495,
              fontFamily: 'Georgia, serif',
              fontSize: 78,
              fontWeight: 700,
              color: '#C62828',
              opacity: subEn,
              letterSpacing: 1,
            }}
          >
            Long link testing
          </div>
        </div>
      ) : (
        /* Act 2: SWE Marathon Scoreboard */
        <div
          style={{
            position: 'absolute',
            left: 390,
            top: 215,
            width: 1140,
          }}
        >
          <div
            style={{
              textAlign: 'center',
              fontFamily: SERIF_CN,
              fontSize: 76,
              fontWeight: 700,
              color: '#262626',
              marginBottom: 44,
              opacity: headIn,
              transform: `translateY(${((1 - headIn) * 16).toFixed(1)}px)`,
            }}
          >
            SWE Marathon长链路测试
          </div>

          {[
            {name: 'Kimi K3', val: s1Val, p: row1In, bold: true, highlight: true},
            {name: 'Fable 5', val: s2Val, p: row2In, bold: true, highlight: true},
            {name: 'GPT-5.6Sol', val: s3Val, p: row3In, bold: false, highlight: false},
          ].map((row) => (
            <div
              key={row.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: 118,
                padding: '0 36px',
                opacity: row.p,
                transform: `translateY(${((1 - row.p) * 18).toFixed(1)}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: SANS_FONT,
                  fontSize: 66,
                  fontWeight: row.bold ? 800 : 500,
                  color: '#191919',
                  letterSpacing: -0.5,
                }}
              >
                {row.name}
              </span>

              <div
                style={{
                  position: 'relative',
                  width: 340,
                  height: 102,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {row.highlight && hiBox > 0.01 && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 6,
                      backgroundColor: '#E8B61A',
                      transformOrigin: 'left center',
                      transform: `scaleX(${hiBox.toFixed(3)})`,
                    }}
                  />
                )}
                <span
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    fontFamily: SANS_FONT,
                    fontSize: 68,
                    fontWeight: 800,
                    color: '#151515',
                  }}
                >
                  {row.val.toFixed(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Commentary Subtitle */}
      {subtitle && (
        <div
          style={{
            position: 'absolute',
            bottom: 84,
            left: 0,
            width: 1920,
            textAlign: 'center',
            fontFamily: SANS_FONT,
            fontSize: 48,
            fontWeight: 800,
            color: '#FFFFFF',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.45), 0 0 3px rgba(0, 0, 0, 0.65)',
            letterSpacing: 1.5,
          }}
        >
          {subtitle}
        </div>
      )}
    </AbsoluteFill>
  );
};
