import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 上海入园数据：浦西七区每万人入园数对比
 * 1080×1920 / 30fps / 220 frames (7.33s)
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const NUM_FONT = '"DIN Alternate", "Bahnschrift", "Helvetica Neue", Arial, sans-serif';

const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

const DISTRICTS = [
  {name: '徐汇', val: '56.9', h: 330, color: '#B4830E', drop: '+9.2%', dropY: 672, pos: true},
  {name: '静安', val: '48.9', h: 284, color: '#C8C4BA', drop: '-37.7%', dropY: 758, pos: false},
  {name: '杨浦', val: '47.9', h: 278, color: '#C8C4BA', drop: '-28.0%', dropY: 734, pos: false},
  {name: '黄浦', val: '48.1', h: 279, color: '#C8C4BA', drop: '-34.0%', dropY: 750, pos: false},
  {name: '普陀', val: '47.4', h: 275, color: '#C8C4BA', drop: '-36.4%', dropY: 756, pos: false},
  {name: '长宁', val: '36.3', h: 211, color: '#3C6D8A', drop: '-36.7%', dropY: 757, pos: false},
  {name: '虹口', val: '35.4*', h: 205, color: '#A9BAC5', drop: '-38.7%', dropY: 762, pos: false},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const headerIn = easeOut(f, 0, 10);
  const leadBadgeIn = easeOut(f, 82, 94);
  const trendIn = easeOut(f, 128, 152);
  const boxIn = easeOut(f, 168, 182);

  const BASE_Y = 1218;
  const colX = (i: number) => 165 + i * 116;

  const linePts = DISTRICTS.map((d, i) => `${colX(i) + 33},${d.dropY}`).join(' ');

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
      {/* Title Block */}
      <div
        style={{
          position: 'absolute',
          top: 256,
          left: 0,
          width: 1080,
          textAlign: 'center',
          opacity: headerIn,
        }}
      >
        <div style={{fontSize: 28, fontWeight: 600, color: '#6E6D68', letterSpacing: 2}}>
          2025 学年 · 浦西七区
        </div>
        <div style={{marginTop: 18, fontSize: 52, fontWeight: 800, letterSpacing: 1.2}}>
          每万常住人口入园数
        </div>
      </div>

      {/* Divider & Legend */}
      <div
        style={{
          position: 'absolute',
          left: 158,
          top: 432,
          width: 764,
          height: 1.5,
          backgroundColor: '#CCCBC7',
          opacity: headerIn,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 162,
          top: 472,
          right: 162,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 24,
          fontWeight: 600,
          color: '#5C5B56',
          opacity: headerIn,
        }}
      >
        <span>■ 每万人入园数（人）</span>
        {trendIn > 0.01 && (
          <span style={{color: '#C83E4D', opacity: trendIn}}>
            —o— 入园 vs 2021 峰值 (降)
          </span>
        )}
      </div>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* 7 District Bars */}
        {DISTRICTS.map((d, i) => {
          const grow = easeOut(f, 10 + i * 5, 24 + i * 5);
          if (grow <= 0.001) return null;
          const x = colX(i);
          const bh = d.h * grow;
          return (
            <g key={d.name}>
              <rect x={x} y={BASE_Y - bh} width={66} height={bh} fill={d.color} />
              <text
                x={x + 33}
                y={BASE_Y - bh - 12}
                textAnchor="middle"
                fontFamily={NUM_FONT}
                fontSize={25}
                fontWeight={700}
                fill={i === 0 ? '#B4830E' : i === 5 ? '#3C6D8A' : '#3E3D38'}
                opacity={grow}
              >
                {d.val}
              </text>
              <text
                x={x + 33}
                y={BASE_Y + 42}
                textAnchor="middle"
                fontSize={27}
                fontWeight={700}
                fill={i === 0 ? '#B4830E' : i === 5 ? '#3C6D8A' : '#2E2D29'}
                opacity={grow}
              >
                {d.name}
              </text>
            </g>
          );
        })}

        {/* Chart baseline */}
        <line x1={155} y1={BASE_Y} x2={935} y2={BASE_Y} stroke="#2E2D29" strokeWidth={2.2} />

        {/* "断层领先" badge above Xuhui */}
        {leadBadgeIn > 0.01 && (
          <g opacity={leadBadgeIn}>
            <text
              x={colX(0) + 33}
              y={816}
              textAnchor="middle"
              fontSize={23}
              fontWeight={800}
              fill="#B4830E"
            >
              断层领先
            </text>
          </g>
        )}

        {/* 2021 Peak comparison trend line */}
        {trendIn > 0.01 && (
          <g opacity={trendIn}>
            {/* Golden halo highlight on Xuhui +9.2% counter-trend growth */}
            <circle
              cx={colX(0) + 33}
              cy={DISTRICTS[0].dropY}
              r={34}
              fill="rgba(218, 174, 52, 0.22)"
              stroke="#B4830E"
              strokeWidth={2}
              strokeDasharray="4 4"
            />
            <text
              x={colX(0) + 92}
              y={DISTRICTS[0].dropY - 8}
              fontSize={21}
              fontWeight={700}
              fill="#B4830E"
            >
              逆势增长
            </text>
            <polyline
              points={linePts}
              fill="none"
              stroke="#D14352"
              strokeWidth={3}
              strokeDasharray={900}
              strokeDashoffset={900 * (1 - trendIn)}
            />
            {DISTRICTS.map((d, i) => (
              <g key={`pt-${d.name}`}>
                <circle
                  cx={colX(i) + 33}
                  cy={d.dropY}
                  r={5.5}
                  fill="#FAF9F6"
                  stroke={d.pos ? '#B4830E' : '#D14352'}
                  strokeWidth={3}
                />
                <text
                  x={colX(i) + 33}
                  y={d.pos ? d.dropY - 14 : d.dropY + 26}
                  textAnchor="middle"
                  fontFamily={NUM_FONT}
                  fontSize={20}
                  fontWeight={700}
                  fill={d.pos ? '#B4830E' : '#D14352'}
                >
                  {d.drop}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Pink highlight frame around Changning & Hongkou */}
        {boxIn > 0.01 && (
          <g opacity={boxIn}>
            <rect
              x={colX(5) - 18}
              y={665}
              width={218}
              height={612}
              rx={10}
              fill="none"
              stroke="#D14352"
              strokeWidth={2.6}
            />
            <text
              x={colX(5) + 91}
              y={1314}
              textAnchor="middle"
              fontSize={24}
              fontWeight={800}
              fill="#C83647"
            >
              高老龄 · 低出生 · 长宁 虹口
            </text>
          </g>
        )}
      </svg>

      {/* Source & Signature */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 1385,
          width: 1080,
          textAlign: 'center',
          fontSize: 19,
          color: '#84837E',
        }}
      >
        <div>数据来源：上海各区教育局学前教育统计公报 · 2025 学年入园人数与年末常住人口</div>
        <div style={{marginTop: 5, fontSize: 16}}>
          Source: Shanghai District Education Bureaus · preschool enrollment per 10k residents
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
