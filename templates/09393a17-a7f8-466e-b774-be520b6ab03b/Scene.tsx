import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 上海房价指数：2015-2025十年波动曲线（房价高位横盘的那两年）
 * 1080×1920 / 30fps / 287 frames (9.57s)
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const NUM_FONT = '"DIN Alternate", "Bahnschrift", "Helvetica Neue", Arial, sans-serif';

const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

const PRICE_POINTS: Array<[number, number]> = [
  [200, 682],
  [255, 658],
  [310, 636], // 2021
  [365, 632],
  [420, 638], // 2022
  [475, 629],
  [530, 642], // 2023 end of plateau
  [585, 678],
  [640, 704], // 2024
  [695, 732],
  [750, 764], // 2025
  [805, 756],
  [860, 782], // 2026
];

// Stylized Xuhui District map polygon centered around (540, 1175)
const XUHUI_PATH =
  'M 552 1018 L 584 1038 L 598 1076 L 618 1102 L 606 1146 L 592 1192 L 586 1245 L 558 1286 L 516 1296 L 496 1262 L 486 1214 L 468 1172 L 482 1126 L 512 1084 L 528 1042 Z';

const MAP_PINS: Array<[number, number, number]> = [
  [568, 1085, 112],
  [532, 1124, 134],
  [578, 1148, 154],
  [508, 1176, 174],
  [554, 1196, 194],
  [524, 1236, 214],
  [566, 1248, 232],
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerIn = easeOut(f, 0, 12);
  const lineDraw = easeOut(f, 8, 42);
  const bandIn = easeOut(f, 22, 38);
  const mapIn = easeOut(f, 86, 106);

  const polylineStr = PRICE_POINTS.map(([x, y]) => `${x},${y}`).join(' ');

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
      {/* Header */}
      <div
        style={{
          position: 'absolute',
          top: 265,
          left: 0,
          width: 1080,
          textAlign: 'center',
          opacity: headerIn,
        }}
      >
        <div style={{fontSize: 29, fontWeight: 600, color: '#6E6D68', letterSpacing: 2}}>
          房价与生育
        </div>
        <div style={{marginTop: 18, fontSize: 52, fontWeight: 800, letterSpacing: 1.2}}>
          房价高位横盘的那两年
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          position: 'absolute',
          left: 180,
          top: 440,
          width: 720,
          height: 1.5,
          backgroundColor: '#CCCBC7',
          opacity: headerIn,
        }}
      />

      {/* Chart subtitle */}
      <div
        style={{
          position: 'absolute',
          left: 196,
          top: 486,
          fontSize: 24,
          fontWeight: 600,
          color: '#6A6964',
          opacity: headerIn,
        }}
      >
        上海二手住宅价格指数 &nbsp;·&nbsp; 月度定基
      </div>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* 2021-2023 High-Plateau Golden Shaded Window */}
        {bandIn > 0.01 && (
          <g opacity={bandIn}>
            <rect x={310} y={564} width={220} height={336} fill="rgba(214, 184, 112, 0.28)" />
            <rect
              x={358}
              y={576}
              width={124}
              height={38}
              rx={8}
              fill="rgba(180, 131, 14, 0.16)"
            />
            <text
              x={420}
              y={603}
              textAnchor="middle"
              fontSize={23}
              fontWeight={800}
              fill="#9E7108"
            >
              高位横盘
            </text>
          </g>
        )}

        {/* Chart axis & year labels */}
        <line x1={196} y1={900} x2={884} y2={900} stroke="#4A4944" strokeWidth={2} />
        {[
          [200, '2021'],
          [332, '2022'],
          [464, '2023'],
          [596, '2024'],
          [728, '2025'],
          [860, '2026'],
        ].map(([yx, lbl]) => (
          <text
            key={lbl}
            x={yx}
            y={936}
            textAnchor="middle"
            fontFamily={NUM_FONT}
            fontSize={23}
            fontWeight={600}
            fill="#787772"
          >
            {lbl}
          </text>
        ))}

        {/* Price Index Trajectory */}
        <polyline
          points={polylineStr}
          fill="none"
          stroke="#262521"
          strokeWidth={4.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={920}
          strokeDashoffset={920 * (1 - lineDraw)}
        />

        {/* Xuhui District Map & Sequential Project Pins */}
        {mapIn > 0.01 && (
          <g opacity={mapIn}>
            <path
              d={XUHUI_PATH}
              fill="#E5D4A7"
              stroke="#B4830E"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <text
              x={542}
              y={1338}
              textAnchor="middle"
              fontSize={26}
              fontWeight={800}
              fill="#8C650A"
            >
              徐汇
            </text>

            {MAP_PINS.map(([px, py, startF], idx) => {
              if (f < startF) return null;
              const sp = spring({
                frame: f - startF,
                fps,
                config: {damping: 11, stiffness: 200, mass: 0.6},
              });
              return (
                <g
                  key={idx}
                  transform={`translate(${px} ${py}) scale(${sp.toFixed(3)}) translate(${-px} ${-py})`}
                >
                  <circle cx={px} cy={py} r={14} fill="#B4830E" stroke="#FAF9F5" strokeWidth={3} />
                </g>
              );
            })}
          </g>
        )}
      </svg>

      {/* Source & Signature */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 1388,
          width: 1080,
          textAlign: 'center',
          fontSize: 19,
          color: '#84837E',
        }}
      >
        <div>数据来源：国家统计局 70 个大中城市住宅销售价格指数（环比连乘，定基折算）</div>
        <div style={{marginTop: 5, fontSize: 16}}>
          Source: NBS 70-city secondhand home price index (chained MoM, rebased)
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 52,
          bottom: 120,
          fontSize: 25,
          fontWeight: 600,
          color: '#6E6D68',
          letterSpacing: 1,
        }}
      >
        李昂的理想家
      </div>
    </AbsoluteFill>
  );
};
