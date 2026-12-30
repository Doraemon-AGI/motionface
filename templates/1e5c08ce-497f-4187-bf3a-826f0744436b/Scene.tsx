import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 徐汇vs长宁户籍/常住人口对比：红色禁止符动效
 * 1080×1920 / 30fps / 165 frames (5.5s)
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif';
const NUM_FONT = '"DIN Alternate", "Bahnschrift", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif';

const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerIn = easeOut(f, 0, 8);
  const cnHeaderIn = easeOut(f, 2, 10);
  const xhHeaderIn = easeOut(f, 7, 15);

  // Changning bars (2021: 69.57 -> 205px, 2025: 68.70 -> 202px)
  const cnBar1 = easeOut(f, 10, 18);
  const cnBar2 = easeOut(f, 14, 22);
  const cnPctIn = easeOut(f, 23, 30);
  const cnPctVal = interpolate(f, [23, 33], [0, 1.3], {
    ...CLAMP,
    easing: Easing.out(Easing.quad),
  });

  // Xuhui bars (2021: 111.48 -> 328px, 2025: 110.12 -> 324px)
  const xhBar1 = easeOut(f, 73, 82);
  const xhBar2 = easeOut(f, 78, 88);
  const xhPctIn = easeOut(f, 84, 91);
  const xhPctVal = interpolate(f, [84, 106], [0, 1.2], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  // Center "≈" symbol (frames 133..140)
  const approxIn = easeOut(f, 133, 140);

  // Red prohibition sign stamp (frames 141..151)
  const stampSpring = spring({
    frame: Math.max(0, f - 141),
    fps,
    config: {damping: 14, stiffness: 190, mass: 0.7},
  });
  const banOpacity = interpolate(f, [141, 145], [0, 0.48], CLAMP);
  const banScale = interpolate(stampSpring, [0, 1], [1.16, 1]);

  const BASE_Y = 1059;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F2F0ED',
        color: '#1C1B18',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Top title block */}
      <div
        style={{
          position: 'absolute',
          top: 292,
          left: 0,
          width: 1080,
          textAlign: 'center',
          opacity: headerIn,
          transform: `translateY(${((1 - headerIn) * 10).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: '#555450',
            letterSpacing: 3,
            marginBottom: 20,
          }}
        >
          排除法 ①
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: '#191815',
            letterSpacing: 1,
          }}
        >
          长宁的常住人口在流失？
        </div>
      </div>

      {/* Divider line y=469 */}
      <div
        style={{
          position: 'absolute',
          left: 198,
          top: 469,
          width: 684,
          height: 1.5,
          backgroundColor: '#CCCBC7',
          opacity: headerIn,
        }}
      />

      {/* District headers */}
      <div
        style={{
          position: 'absolute',
          left: 200,
          top: 524,
          width: 200,
          textAlign: 'center',
          opacity: cnHeaderIn,
        }}
      >
        <div style={{fontSize: 54, fontWeight: 800, color: '#3C6D8A', letterSpacing: 2}}>
          长宁
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 27,
            fontWeight: 600,
            color: '#9C9B96',
            fontFamily: NUM_FONT,
            letterSpacing: 0.8,
          }}
        >
          310105
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 680,
          top: 524,
          width: 200,
          textAlign: 'center',
          opacity: xhHeaderIn,
        }}
      >
        <div style={{fontSize: 54, fontWeight: 800, color: '#B4830E', letterSpacing: 2}}>
          徐汇
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 27,
            fontWeight: 600,
            color: '#9C9B96',
            fontFamily: NUM_FONT,
            letterSpacing: 0.8,
          }}
        >
          310104
        </div>
        <div
          style={{
            marginTop: 30,
            fontSize: 26,
            fontWeight: 500,
            color: '#7B7A75',
            textAlign: 'right',
            paddingRight: 2,
          }}
        >
          单位：万人
        </div>
      </div>

      {/* Bar chart SVG + Prohibition overlay */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0}}
      >
        {/* Changning 2021 (69.57) */}
        {cnBar1 > 0.001 && (
          <g>
            <rect
              x={202}
              y={BASE_Y - 205 * cnBar1}
              width={88}
              height={205 * cnBar1}
              fill="#B6C7D1"
            />
            <text
              x={246}
              y={BASE_Y - 205 * cnBar1 - 14}
              textAnchor="middle"
              fontSize={31}
              fontWeight={700}
              fontFamily={NUM_FONT}
              fill="#1E1D1A"
              opacity={cnBar1}
            >
              69.57
            </text>
            <text
              x={246}
              y={BASE_Y + 38}
              textAnchor="middle"
              fontSize={27}
              fontWeight={600}
              fontFamily={NUM_FONT}
              fill="#6E6D68"
              opacity={cnBar1}
            >
              2021
            </text>
          </g>
        )}

        {/* Changning 2025 (68.70) */}
        {cnBar2 > 0.001 && (
          <g>
            <rect
              x={310}
              y={BASE_Y - 202 * cnBar2}
              width={88}
              height={202 * cnBar2}
              fill="#3C6D8A"
            />
            <text
              x={354}
              y={BASE_Y - 202 * cnBar2 - 14}
              textAnchor="middle"
              fontSize={31}
              fontWeight={700}
              fontFamily={NUM_FONT}
              fill="#1E1D1A"
              opacity={cnBar2}
            >
              68.70
            </text>
            <text
              x={354}
              y={BASE_Y + 38}
              textAnchor="middle"
              fontSize={27}
              fontWeight={600}
              fontFamily={NUM_FONT}
              fill="#6E6D68"
              opacity={cnBar2}
            >
              2025
            </text>
          </g>
        )}

        {/* Xuhui 2021 (111.48) */}
        {xhBar1 > 0.001 && (
          <g>
            <rect
              x={682}
              y={BASE_Y - 328 * xhBar1}
              width={88}
              height={328 * xhBar1}
              fill="#DFCDA4"
            />
            <text
              x={726}
              y={BASE_Y - 328 * xhBar1 - 14}
              textAnchor="middle"
              fontSize={31}
              fontWeight={700}
              fontFamily={NUM_FONT}
              fill="#1E1D1A"
              opacity={xhBar1}
            >
              111.48
            </text>
            <text
              x={726}
              y={BASE_Y + 38}
              textAnchor="middle"
              fontSize={27}
              fontWeight={600}
              fontFamily={NUM_FONT}
              fill="#6E6D68"
              opacity={xhBar1}
            >
              2021
            </text>
          </g>
        )}

        {/* Xuhui 2025 (110.12) */}
        {xhBar2 > 0.001 && (
          <g>
            <rect
              x={790}
              y={BASE_Y - 324 * xhBar2}
              width={88}
              height={324 * xhBar2}
              fill="#B4830E"
            />
            <text
              x={834}
              y={BASE_Y - 324 * xhBar2 - 14}
              textAnchor="middle"
              fontSize={31}
              fontWeight={700}
              fontFamily={NUM_FONT}
              fill="#1E1D1A"
              opacity={xhBar2}
            >
              110.12
            </text>
            <text
              x={834}
              y={BASE_Y + 38}
              textAnchor="middle"
              fontSize={27}
              fontWeight={600}
              fontFamily={NUM_FONT}
              fill="#6E6D68"
              opacity={xhBar2}
            >
              2025
            </text>
          </g>
        )}

        {/* Horizontal chart axis */}
        <line
          x1={202}
          y1={BASE_Y}
          x2={878}
          y2={BASE_Y}
          stroke="#2E2D29"
          strokeWidth={2.4}
          opacity={headerIn}
        />

        {/* Red prohibition circle-backslash overlay */}
        {f >= 141 && (
          <g
            opacity={banOpacity}
            transform={`translate(540 900) scale(${banScale.toFixed(4)}) translate(-540 -900)`}
          >
            <circle
              cx={540}
              cy={900}
              r={297}
              fill="none"
              stroke="#CC2233"
              strokeWidth={46}
            />
            <line
              x1={328}
              y1={722}
              x2={752}
              y2={1078}
              stroke="#CC2233"
              strokeWidth={46}
            />
          </g>
        )}
      </svg>

      {/* Center approximately-equal mark */}
      {approxIn > 0.001 && (
        <div
          style={{
            position: 'absolute',
            left: 490,
            top: 1046,
            width: 100,
            textAlign: 'center',
            fontSize: 58,
            fontWeight: 700,
            color: '#6D6C67',
            opacity: approxIn,
            transform: `scale(${(0.85 + 0.15 * approxIn).toFixed(3)})`,
          }}
        >
          ≈
        </div>
      )}

      {/* Percentage summary blocks */}
      {cnPctIn > 0.001 && (
        <div
          style={{
            position: 'absolute',
            left: 190,
            top: 1126,
            width: 220,
            textAlign: 'center',
            opacity: cnPctIn,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: '#3C6D8A',
              fontFamily: NUM_FONT,
              letterSpacing: -0.5,
            }}
          >
            −{cnPctVal.toFixed(1)}%
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 27,
              fontWeight: 600,
              color: '#575651',
            }}
          >
            常住人口 21→25
          </div>
        </div>
      )}

      {xhPctIn > 0.001 && (
        <div
          style={{
            position: 'absolute',
            left: 670,
            top: 1126,
            width: 220,
            textAlign: 'center',
            opacity: xhPctIn,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: '#B4830E',
              fontFamily: NUM_FONT,
              letterSpacing: -0.5,
            }}
          >
            −{xhPctVal.toFixed(1)}%
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 27,
              fontWeight: 600,
              color: '#575651',
            }}
          >
            常住人口 21→25
          </div>
        </div>
      )}

      {/* Bilingual source caption */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 1310,
          width: 1080,
          textAlign: 'center',
          opacity: headerIn,
        }}
      >
        <div style={{fontSize: 22, color: '#787772', marginBottom: 6}}>
          数据来源：上海统计年鉴、区统计公报 · 年末常住人口
        </div>
        <div style={{fontSize: 19, color: '#8C8B86', letterSpacing: 0.2}}>
          Source: Shanghai Statistical Yearbook · year-end resident population
        </div>
      </div>

      {/* Author signature */}
      <div
        style={{
          position: 'absolute',
          right: 52,
          bottom: 120,
          fontSize: 25,
          fontWeight: 600,
          color: '#6E6D68',
          letterSpacing: 1,
          opacity: headerIn,
        }}
      >
        李昂的理想家
      </div>
    </AbsoluteFill>
  );
};
