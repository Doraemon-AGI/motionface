import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BASE_VEC, DROP_PATH, QUILL_PATH, TEXT_PATH, TIP_TRACK} from './paths';

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const kf = (f: number, inp: number[], out: number[]) => interpolate(f, inp, out, CLAMP);

export const Scene: React.FC = () => {
  const rawFrame = useCurrentFrame();
  const f = Math.max(0, Math.min(100, rawFrame));

  const [tipX, tipY] = TIP_TRACK[f] ?? [0, 0];

  // Quill scale & rotation relative to high-res reference quill (origin at nib)
  const qScale = kf(
    f,
    [0, 1, 54, 57, 60, 66, 72, 75, 78, 81, 84, 88],
    [0.745, 0.745, 0.745, 1.04, 1.161, 1.161, 1.08, 1.0, 0.80, 0.42, 0.22, 0.08],
  );
  const qRot = kf(
    f,
    [0, 54, 58, 60, 66, 75, 81, 86],
    [-3.6, -3.6, -0.4, 0.9, 0.9, 0.0, 6.5, 14.0],
  );
  const qOpacity =
    f === 0
      ? 0
      : f <= 3
        ? kf(f, [0, 1, 2, 3], [0, 0.42, 0.85, 1])
        : f >= 82
          ? kf(f, [82, 87], [1, 0])
          : 1;

  // Compute exact nib position from the measured unoccluded feather tip
  const rad = (qRot * Math.PI) / 180;
  const vx = (BASE_VEC[0] * Math.cos(rad) - BASE_VEC[1] * Math.sin(rad)) * qScale;
  const vy = (BASE_VEC[0] * Math.sin(rad) + BASE_VEC[1] * Math.cos(rad)) * qScale;
  const nibX = tipX - vx;
  const nibY = tipY - vy;

  // Progressive calligraphy reveal synchronized with nib progression, then bilateral wipe-out
  const revealRight =
    f < 5
      ? 395
      : f <= 53
        ? kf(
            f,
            [5, 8, 12, 15, 19, 24, 28, 33, 38, 42, 46, 50, 53],
            [495, 690, 745, 810, 860, 915, 1045, 1085, 1145, 1215, 1305, 1415, 1460],
          )
        : kf(f, [66, 71, 75], [1460, 1260, 985]);

  const revealLeft = f <= 66 ? 395 : kf(f, [66, 70, 74, 76], [395, 610, 900, 985]);
  const textOpacity = f < 5 ? 0 : f <= 67 ? 1 : kf(f, [67, 75, 76], [1, 0.35, 0]);
  const clipW = Math.max(0, revealRight - revealLeft);

  // Closing ink-ring droplet morphing in at the center (frames 82..100)
  const dropOpacity = kf(f, [81, 86, 100], [0, 1, 1]);
  const dropScale = kf(f, [81, 86, 92, 96, 100], [1.45, 1.18, 1.06, 1.0, 1.0]);
  const dropRot = kf(f, [81, 90, 96], [12, 3, 0]);

  return (
    <AbsoluteFill style={{backgroundColor: '#FFFFFD'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
        <defs>
          <linearGradient id="lex-feather-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity={f > 66 ? 0.3 : 1} />
            <stop offset="8%" stopColor="white" stopOpacity="1" />
            <stop offset="92%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0.15" />
          </linearGradient>
          <mask id="lex-reveal-mask">
            <rect
              x={revealLeft}
              y={430}
              width={clipW}
              height={430}
              fill="url(#lex-feather-fade)"
            />
          </mask>
        </defs>

        {textOpacity > 0.005 && clipW > 1 && (
          <g mask="url(#lex-reveal-mask)" opacity={textOpacity}>
            <path d={TEXT_PATH} fill="#18130E" fillRule="evenodd" />
          </g>
        )}

        {qOpacity > 0.005 && tipX > 0 && (
          <g
            transform={`translate(${nibX.toFixed(1)} ${nibY.toFixed(1)}) rotate(${qRot.toFixed(2)}) scale(${qScale.toFixed(4)})`}
            opacity={qOpacity}
          >
            <path d={QUILL_PATH} fill="#18130E" fillRule="evenodd" />
          </g>
        )}

        {dropOpacity > 0.005 && (
          <g
            transform={`translate(960 470) rotate(${dropRot.toFixed(2)}) scale(${dropScale.toFixed(3)})`}
            opacity={dropOpacity}
          >
            <path d={DROP_PATH} fill="#18130E" fillRule="evenodd" />
          </g>
        )}

        {/* Subtle bottom-right skip pill present in the reference */}
        <g transform="translate(1758 1004)">
          <rect
            x={0}
            y={0}
            width={62}
            height={30}
            rx={15}
            fill="#FFFFFD"
            stroke="#ECEAE4"
            strokeWidth={1.2}
          />
          <text
            x={31}
            y={20}
            textAnchor="middle"
            fontSize={14}
            fill="#5C5852"
            fontFamily='"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif'
          >
            跳过
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
