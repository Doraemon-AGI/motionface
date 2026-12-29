import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 产业时间轴：西岸艺术区2019节点
 * 1080×1920 / 30fps / 132 frames (4.4s)
 *
 * 米白纸面上的「临空 vs 西岸」大企业进场时间轴。
 * 开场标题淡入、原西岸副标题淡出；随后 2023「AI 大模型」节点与竖线生长入场；
 * 末段虚线空心圆与「除了动物园，没有空地」蓝字依次浮现。
 * 纯 React + CSS + 内联 SVG，无外部资源。
 */

const W = 1080;
const H = 1920;
const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const easeOutQuad = Easing.out(Easing.quad);

const C = {
  bg: '#f2f0ed',
  ink: '#1c1b18',
  gray: '#6d6c68',
  grayLight: '#989794',
  rule: '#cbcac6',
  line: '#33312e',
  blue: '#3e6b8d',
  blueDeep: '#2e5a73',
  dashed: '#3b4c5b',
  gold: '#b5840f',
};

const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';

type LabelProps = {
  text: string;
  x: number;
  y: number;
  size: number;
  weight?: number;
  color: string;
  align?: 'left' | 'center' | 'right';
  spacing?: number;
  opacity?: number;
  width?: number;
  scaleX?: number;
};

const Label: React.FC<LabelProps> = ({
  text,
  x,
  y,
  size,
  weight = 500,
  color,
  align = 'left',
  spacing = 0,
  opacity = 1,
  width,
  scaleX = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width,
      fontFamily: FONT,
      fontSize: size,
      fontWeight: weight,
      color,
      letterSpacing: spacing,
      lineHeight: 1.25,
      textAlign: align,
      whiteSpace: 'nowrap',
      opacity,
      transform: [
        align === 'center' ? 'translateX(-50%)' : align === 'right' ? 'translateX(-100%)' : '',
        scaleX !== 1 ? `scaleX(${scaleX})` : '',
      ]
        .filter(Boolean)
        .join(' ') || undefined,
      transformOrigin:
        align === 'right' ? 'right center' : align === 'center' ? 'center center' : 'left center',
    }}
  >
    {text}
  </div>
);

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  // 0–6: 标题组淡入；4–9: 原「央视长三角总部」副标题淡出
  const headerOp = interpolate(frame, [0, 6], [0, 1], {...CLAMP, easing: easeOutQuad});
  const oldSubOp = interpolate(frame, [4, 9], [1, 0], {...CLAMP, easing: easeOutQuad});

  // 10–17: 2023「AI 大模型」节点淡入，金色竖线自上而下生长
  const nodeOp = interpolate(frame, [10, 17], [0, 1], {...CLAMP, easing: easeOutQuad});
  const stem2023 = interpolate(frame, [10, 18], [0, 199], {...CLAMP, easing: easeOutQuad});

  // 47–60: 虚线空心圆淡入；60–70: 蓝色批注淡入
  const circleOp = interpolate(frame, [47, 60], [0, 1], {...CLAMP, easing: easeOutQuad});
  const noteOp = interpolate(frame, [60, 70], [0, 1], {...CLAMP, easing: easeOutQuad});

  return (
    <AbsoluteFill style={{backgroundColor: C.bg, overflow: 'hidden', fontFamily: FONT}}>
      {/* 标题区 */}
      <Label
        text="大企业进场时间"
        x={540}
        y={291}
        size={28}
        weight={500}
        color={C.gray}
        align="center"
        spacing={4}
        opacity={headerOp}
      />
      <Label
        text="临空 vs 西岸"
        x={540}
        y={348}
        size={50}
        weight={700}
        color={C.ink}
        align="center"
        opacity={headerOp}
      />
      <div
        style={{
          position: 'absolute',
          left: 200,
          top: 469,
          width: 680,
          height: 2,
          backgroundColor: C.rule,
          opacity: headerOp,
        }}
      />

      {/* 左侧：临空经济园区 */}
      <Label text="临空经济园区 · 长宁" x={200} y={609} size={30} weight={600} color={C.blue} />
      <Label text="总部落成" x={240} y={685} size={24} weight={500} color={C.gray} />
      <Label text="联合利华" x={216} y={716} size={36} weight={700} color={C.ink} />
      <Label text="博世" x={408} y={778} size={26} weight={700} color={C.ink} />

      {/* 右侧：西岸 */}
      <Label
        text="央视长三角总部 · 西岸智塔"
        x={521}
        y={1084}
        size={25}
        weight={500}
        color={C.gray}
        opacity={oldSubOp}
      />
      <Label text="西岸 · 徐汇" x={200} y={1161} size={30} weight={700} color={C.gold} />

      {/* 几何时间轴 */}
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{position: 'absolute', inset: 0, display: 'block'}}
      >
        {/* 水平主轴 */}
        <line x1={209} y1={900} x2={860} y2={900} stroke={C.line} strokeWidth={2} />

        {/* 2006 联合利华 */}
        <line x1={288} y1={770} x2={288} y2={900} stroke={C.blue} strokeWidth={2} />
        <circle cx={288} cy={900} r={12} fill={C.blue} />

        {/* 2011 博世 */}
        <line x1={433} y1={820} x2={433} y2={900} stroke={C.blue} strokeWidth={2} />
        <circle cx={433} cy={900} r={8} fill={C.blue} />

        {/* 2019 西岸 */}
        <line x1={667} y1={900} x2={667} y2={1029} stroke={C.gold} strokeWidth={2} />
        <circle cx={667} cy={900} r={12} fill={C.gold} />

        {/* 2023 AI 大模型 */}
        <g opacity={nodeOp}>
          <line x1={782} y1={900} x2={782} y2={900 + stem2023} stroke={C.gold} strokeWidth={2} />
          <circle cx={782} cy={900} r={12} fill={C.gold} />
        </g>

        {/* 虚线空心圆 + 竖向虚线连接 */}
        <g opacity={circleOp} fill="none" stroke={C.dashed} strokeWidth={2} strokeDasharray="7 7">
          <circle cx={782} cy={771} r={42} />
          <line x1={782} y1={814} x2={782} y2={888} />
        </g>
      </svg>

      {/* 年份与节点文案 */}
      <Label text="2006" x={288} y={920} size={28} weight={600} color={C.blue} align="center" scaleX={0.85} />
      <Label text="2011" x={433} y={927} size={23} weight={600} color={C.blue} align="center" scaleX={0.82} />
      <Label text="2019" x={667} y={848} size={28} weight={700} color={C.gold} align="center" scaleX={0.95} />
      <Label text="西岸" x={631} y={1035} size={36} weight={700} color={C.ink} />

      <div style={{opacity: nodeOp}}>
        <Label text="2023" x={782} y={848} size={28} weight={700} color={C.gold} align="center" scaleX={0.86} />
        <Label text="AI 大模型" x={706} y={1103} size={36} weight={700} color={C.ink} />
        <Label text="模速空间开园" x={712} y={1154} size={24} weight={500} color={C.gray} />
      </div>

      {/* 末段蓝色批注 */}
      <Label
        text="除了动物园，没有空地"
        x={579}
        y={671}
        size={30}
        weight={600}
        color={C.blueDeep}
        opacity={noteOp}
      />

      {/* 资料来源与落款 */}
      <Label
        text="资料来源：临空经济示范区规划、公开报道（澎湃新闻、中新网）整理"
        x={540}
        y={1310}
        size={20.3}
        weight={500}
        color={C.gray}
        align="center"
      />
      <Label
        text="Source: Hongqiao Linkong plan; public reports (The Paper, CNS)"
        x={540}
        y={1340}
        size={20}
        weight={400}
        color={C.grayLight}
        align="center"
      />
      <Label
        text="李昂的理想家"
        x={1030}
        y={1767}
        size={25}
        weight={700}
        color={C.gray}
        align="right"
      />
    </AbsoluteFill>
  );
};
