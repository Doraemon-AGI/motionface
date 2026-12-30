import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 参考工程分析 · 文件夹展开
 * 1920×1080 / 60fps / 589 frames (9.82s)
 *
 * Organic moss-emerald silk wave desktop wallpaper (#1D310E -> #3E6316). A cursor
 * double-clicks the sky-blue folder "参考工程分析", springing out three crisp white
 * project files ("学习笔记.md", "结构参数配置.json", "复刻生成脚本.py") along a horizontal row.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

const DOCS = [
  {name: '学习笔记.md', ext: 'md', targetX: 730, startFrame: 96, arcY: -135},
  {name: '结构参数配置.json', ext: 'json', targetX: 1125, startFrame: 162, arcY: 125},
  {name: '复刻生成脚本.py', ext: 'py', targetX: 1520, startFrame: 228, arcY: -115},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Cursor approaches folder (frames 0..48), double-clicks around frames 54..72, fades out
  const curApproach = interpolate(f, [4, 48], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const curX = interpolate(curApproach, [0, 1], [620, 392]);
  const curY = interpolate(curApproach, [0, 1], [760, 568]);
  const curOpacity = 1 - interpolate(f, [102, 128], [0, 1], CLAMP);

  const click1 = interpolate(f, [52, 56, 61], [1, 0.9, 1], CLAMP);
  const click2 = interpolate(f, [65, 69, 75], [1, 0.88, 1], CLAMP);
  const folderBounce = click1 * click2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#192B0B',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Silk moss-green organic wave wallpaper */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="silk-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B2E0D" />
            <stop offset="48%" stopColor="#3B5D1A" />
            <stop offset="100%" stopColor="#152408" />
          </linearGradient>
          <linearGradient id="silk-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4F7724" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#263E10" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#111E06" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#silk-a)" />
        <path
          d={`M -100 280 C 480 ${120 + Math.sin(f * 0.015) * 35}, 1220 490, 2020 180 L 2020 760 C 1380 960, 620 560, -100 840 Z`}
          fill="url(#silk-b)"
        />
        <path
          d={`M -100 660 C 560 440, 1180 ${860 + Math.cos(f * 0.015) * 30}, 2020 590 L 2020 1120 L -100 1120 Z`}
          fill="rgba(16, 28, 7, 0.45)"
        />
      </svg>

      {/* Extracted Project Document Icons */}
      {DOCS.map((doc) => {
        if (f < doc.startFrame) return null;
        const t = interpolate(f, [doc.startFrame, doc.startFrame + 48], [0, 1], {
          ...CLAMP,
          easing: Easing.out(Easing.cubic),
        });
        const sp = spring({
          frame: f - doc.startFrame,
          fps,
          config: {damping: 14, stiffness: 130, mass: 0.8},
        });
        const x = interpolate(t, [0, 1], [335, doc.targetX]);
        // Parabolic arc trajectory while flying out of the folder
        const arc = Math.sin(t * Math.PI) * doc.arcY;
        const y = 445 + arc;
        const sc = 0.45 + 0.55 * Math.min(1.06, sp);

        return (
          <div
            key={doc.name}
            style={{
              position: 'absolute',
              left: x - 110,
              top: y,
              width: 220,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: Math.min(1, t * 2.5),
              transform: `scale(${sc.toFixed(3)})`,
            }}
          >
            <svg width={132} height={162} viewBox="0 0 132 162" style={{filter: 'drop-shadow(0 16px 28px rgba(0,0,0,0.4))'}}>
              <path
                d="M 16 6 H 92 L 120 34 V 150 Q 120 156 114 156 H 16 Q 10 156 10 150 V 12 Q 10 6 16 6 Z"
                fill="#F7FAF6"
              />
              <path d="M 92 6 V 34 H 120 Z" fill="#DCE5D8" />
              <text
                x={65}
                y={104}
                textAnchor="middle"
                fontSize={24}
                fontWeight={700}
                fill="#4E7D28"
                fontFamily="monospace"
              >
                {doc.ext}
              </text>
            </svg>
            <div
              style={{
                marginTop: 14,
                fontSize: 22,
                fontWeight: 600,
                color: '#F2F6EE',
                textShadow: '0 2px 8px rgba(0,0,0,0.75)',
                whiteSpace: 'nowrap',
              }}
            >
              {doc.name}
            </div>
          </div>
        );
      })}

      {/* Source Sky-Blue Folder: 参考工程分析 */}
      <div
        style={{
          position: 'absolute',
          left: 225,
          top: 448,
          width: 220,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${folderBounce.toFixed(4)})`,
        }}
      >
        <svg width={176} height={148} viewBox="0 0 176 148" style={{filter: 'drop-shadow(0 18px 32px rgba(0,0,0,0.42))'}}>
          <defs>
            <linearGradient id="desk-fld" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#69C5FF" />
              <stop offset="100%" stopColor="#2692EC" />
            </linearGradient>
          </defs>
          <path
            d="M 10 22 Q 10 12 20 12 H 64 L 78 26 H 156 Q 166 26 166 36 V 130 Q 166 140 156 140 H 20 Q 10 140 10 130 Z"
            fill="#1D7BCA"
          />
          <rect x={10} y={36} width={156} height={104} rx={12} fill="url(#desk-fld)" />
        </svg>
        <div
          style={{
            marginTop: 14,
            fontSize: 22,
            fontWeight: 600,
            color: '#F2F6EE',
            textShadow: '0 2px 8px rgba(0,0,0,0.75)',
          }}
        >
          参考工程分析
        </div>
      </div>

      {/* Desktop Cursor */}
      {curOpacity > 0.01 && (
        <svg
          width={42}
          height={42}
          viewBox="0 0 44 44"
          style={{
            position: 'absolute',
            left: curX,
            top: curY,
            opacity: curOpacity,
            transform: `scale(${folderBounce.toFixed(3)})`,
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.5))',
          }}
        >
          <path
            d="M 4 3 L 4 33 L 12.5 25.5 L 18.5 38 L 23.5 35.5 L 17.5 23.5 L 28.5 23.5 Z"
            fill="#222222"
            stroke="#FFFFFF"
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};
