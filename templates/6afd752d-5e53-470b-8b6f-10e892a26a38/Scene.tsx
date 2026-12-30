import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 东安一村→安澜上海：携程总部的迁移故事（动迁是结果，不是原因）
 * 1080×1920 / 30fps / 173 frames (5.77s)
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", -apple-system, sans-serif';

const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

const arcPath = (cx: number, cy: number, r: number, startDeg: number, endDeg: number) => {
  const s = (startDeg * Math.PI) / 180;
  const e = (endDeg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(s);
  const y1 = cy + r * Math.sin(s);
  const x2 = cx + r * Math.cos(e);
  const y2 = cy + r * Math.sin(e);
  return {
    d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    endX: x2,
    endY: y2,
    tangentDeg: endDeg + 90,
  };
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Bottom golden callout box "东安一村 → 安澜上海" enters frames 7..16
  const boxIn = easeOut(f, 7, 16);

  // Central golden downward arrow "产业 -> 动迁" grows frames 73..88
  const arrowGrow = easeOut(f, 73, 88);
  const resultIn = easeOut(f, 73, 81);

  // Subtle golden pulse around frame 142..158 observed in reference
  const pulse = interpolate(f, [142, 150, 159], [0, 1, 0], CLAMP);
  const goldColor = pulse > 0.01 ? '#C78F06' : '#B4830E';

  const CX = 540;
  const CY = 880;
  const R = 240;

  // Four clockwise cycle arcs around (540, 880) connecting the 4 pills
  const arcs = [
    arcPath(CX, CY, R, -64, -22), // 产业 -> 税收
    arcPath(CX, CY, R, 22, 64),   // 税收 -> 动迁
    arcPath(CX, CY, R, 116, 158), // 动迁 -> 人口
    arcPath(CX, CY, R, 202, 244), // 人口 -> 产业
  ];

  const arrowStartY = 692;
  const arrowEndY = 1044;
  const curArrowY = arrowStartY + (arrowEndY - arrowStartY) * arrowGrow;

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
      {/* Top title */}
      <div
        style={{
          position: 'absolute',
          top: 292,
          left: 0,
          width: 1080,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: '#6A6964',
            letterSpacing: 2,
            marginBottom: 20,
          }}
        >
          回到开头
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: '#1A1916',
            letterSpacing: 1,
          }}
        >
          动迁是结果，不是原因
        </div>
      </div>

      {/* Horizontal divider y=469 */}
      <div
        style={{
          position: 'absolute',
          left: 198,
          top: 469,
          width: 684,
          height: 1.5,
          backgroundColor: '#CCCBC7',
        }}
      />

      {/* Diagram SVG: cycle arcs, central arrow, connector */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0}}
      >
        {/* Clockwise grey cycle arcs */}
        {arcs.map((a, idx) => (
          <g key={idx}>
            <path
              d={a.d}
              fill="none"
              stroke="#8B8A85"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            <polygon
              points="0,0 -15,-8 -15,8"
              fill="#8B8A85"
              transform={`translate(${a.endX.toFixed(1)} ${a.endY.toFixed(1)}) rotate(${a.tangentDeg.toFixed(1)})`}
            />
          </g>
        ))}

        {/* Golden downward direct causal arrow: 产业 -> 动迁 */}
        {arrowGrow > 0.005 && (
          <g>
            <line
              x1={CX}
              y1={arrowStartY}
              x2={CX}
              y2={curArrowY}
              stroke={goldColor}
              strokeWidth={7.5 + pulse * 1.2}
              strokeLinecap="round"
            />
            <polygon
              points={`${CX},${curArrowY + 24} ${CX - 16},${curArrowY - 4} ${CX + 16},${curArrowY - 4}`}
              fill={goldColor}
              opacity={Math.min(1, arrowGrow * 3)}
            />
          </g>
        )}

        {/* Short vertical golden stem under 动迁 */}
        {boxIn > 0.005 && (
          <line
            x1={CX}
            y1={1168}
            x2={CX}
            y2={1168 + 48 * boxIn}
            stroke="#B4830E"
            strokeWidth={3.2}
            opacity={boxIn}
          />
        )}
      </svg>

      {/* 4 Cycle Pills */}
      {/* Top: 产业 */}
      <div
        style={{
          position: 'absolute',
          left: 443,
          top: 594,
          width: 194,
          height: 92,
          borderRadius: 46,
          backgroundColor: '#2B2A27',
          color: '#F7F6F3',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        产业
      </div>

      {/* Bottom: 动迁 */}
      <div
        style={{
          position: 'absolute',
          left: 443,
          top: 1074,
          width: 194,
          height: 92,
          borderRadius: 46,
          backgroundColor: '#2B2A27',
          color: '#F7F6F3',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        动迁
      </div>

      {/* Left: 人口 */}
      <div
        style={{
          position: 'absolute',
          left: 203,
          top: 834,
          width: 194,
          height: 92,
          borderRadius: 46,
          border: '3px solid #85847F',
          boxSizing: 'border-box',
          color: '#6E6D68',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 38,
          fontWeight: 600,
          letterSpacing: 2,
        }}
      >
        人口
      </div>

      {/* Right: 税收 */}
      <div
        style={{
          position: 'absolute',
          left: 683,
          top: 834,
          width: 194,
          height: 92,
          borderRadius: 46,
          border: '3px solid #85847F',
          boxSizing: 'border-box',
          color: '#6E6D68',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 38,
          fontWeight: 600,
          letterSpacing: 2,
        }}
      >
        税收
      </div>

      {/* Center-right "结果" annotation */}
      {resultIn > 0.005 && (
        <div
          style={{
            position: 'absolute',
            left: 562,
            top: 856,
            fontSize: 34,
            fontWeight: 700,
            color: goldColor,
            letterSpacing: 1,
            opacity: resultIn,
            transform: `translateY(${((1 - resultIn) * 8).toFixed(1)}px)`,
          }}
        >
          结果
        </div>
      )}

      {/* Bottom golden card: 东安一村 → 安澜上海 */}
      {boxIn > 0.005 && (
        <div
          style={{
            position: 'absolute',
            left: 248,
            top: 1218,
            width: 584,
            height: 96,
            borderRadius: 16,
            backgroundColor: '#FAF9F7',
            border: '3px solid #B4830E',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#B4830E',
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: 1.5,
            opacity: boxIn,
            transform: `translateY(${((1 - boxIn) * 12).toFixed(1)}px)`,
          }}
        >
          东安一村 → 安澜上海
        </div>
      )}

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
        }}
      >
        李昂的理想家
      </div>
    </AbsoluteFill>
  );
};
