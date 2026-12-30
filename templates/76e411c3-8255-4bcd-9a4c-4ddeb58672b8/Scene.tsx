import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 半调套印 · 动态标题模板
 * 1920×1080 / 30fps / 488 frames (16.3s)
 *
 * Risograph / letterpress newsprint sheet (#EFECE1):
 * Top red issue tag "Part.01" & print spec "VOL.01 · 85 LPI · SHEET 04" above a crisp
 * editorial hairline. Bold headline "半调套印版" snaps into registration from offset
 * crimson & cobalt ink plates, accompanied by editorial body rules, black stamp
 * "PRESS HALFTONE", CMYK calibration dots, and a rotating multi-ring halftone rosette.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const PAPER = '#EFECE1';
const INK = '#232322';
const RED = '#D9533D';
const BLUE = '#3B64B6';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two crisp 244-frame risograph print cycles inside 488 frames
  const cf = f % 244;

  // Chromatic misregistration converges to 0
  const regShift = interpolate(cf, [10, 48], [26, 0], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const titleOp = interpolate(cf, [8, 24, 214, 236], [0, 1, 1, 0], CLAMP);
  const metaIn = interpolate(cf, [32, 66, 212, 234], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const rosetteIn = interpolate(cf, [52, 92, 210, 232], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const rosetteRot = f * 0.45;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER,
        overflow: 'hidden',
        fontFamily: FONT,
        color: INK,
      }}
    >
      {/* Top Editorial Header Bar */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          right: 118,
          top: 76,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 24,
          borderBottom: `2.5px solid ${INK}`,
        }}
      >
        <div
          style={{
            backgroundColor: RED,
            color: '#FFFDF7',
            padding: '7px 22px',
            fontFamily: MONO,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 2,
          }}
        >
          Part.01
        </div>
        <div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 4, color: '#7D786B'}}>
          VOL.01 · 85 LPI · SHEET 04
        </div>
      </div>

      {/* Main Title with Risograph Red/Blue Registration Snap */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          top: 256,
          opacity: titleOp,
        }}
      >
        {/* Red ink plate */}
        {regShift > 0.4 && (
          <div
            style={{
              position: 'absolute',
              left: regShift,
              top: -regShift * 0.45,
              fontSize: 132,
              fontWeight: 900,
              letterSpacing: 8,
              color: RED,
              opacity: 0.72,
              mixBlendMode: 'multiply',
              whiteSpace: 'nowrap',
            }}
          >
            半调套印版
          </div>
        )}
        {/* Cobalt blue ink plate */}
        {regShift > 0.4 && (
          <div
            style={{
              position: 'absolute',
              left: -regShift,
              top: regShift * 0.45,
              fontSize: 132,
              fontWeight: 900,
              letterSpacing: 8,
              color: BLUE,
              opacity: 0.72,
              mixBlendMode: 'multiply',
              whiteSpace: 'nowrap',
            }}
          >
            半调套印版
          </div>
        )}
        {/* Primary Black Key Plate */}
        <div
          style={{
            position: 'relative',
            fontSize: 132,
            fontWeight: 900,
            letterSpacing: 8,
            color: INK,
            whiteSpace: 'nowrap',
          }}
        >
          半调套印版
        </div>
      </div>

      {/* Editorial Body Copy Placeholder Rules */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          top: 472,
          width: 820,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          opacity: metaIn,
        }}
      >
        <div style={{height: 4, width: '100%', backgroundColor: '#CCC6B5'}} />
        <div style={{height: 4, width: '92%', backgroundColor: '#CCC6B5'}} />
        <div style={{height: 4, width: '76%', backgroundColor: '#CCC6B5'}} />
      </div>

      {/* Black Stamp "PRESS HALFTONE" */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          top: 678,
          backgroundColor: INK,
          color: PAPER,
          padding: '12px 30px',
          fontFamily: MONO,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 5,
          opacity: metaIn,
          transform: `translateY(${((1 - metaIn) * 18).toFixed(1)}px)`,
        }}
      >
        PRESS HALFTONE
      </div>

      {/* Bottom-Left CMYK Ink Calibration Dot Matrix */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          top: 792,
          display: 'grid',
          gridTemplateColumns: 'repeat(18, 28px)',
          rowGap: 20,
          opacity: metaIn,
        }}
      >
        {Array.from({length: 54}, (_, i) => {
          const colors = [RED, BLUE, INK, '#D8A24A', '#A8A295'];
          const col = colors[(i * 7 + Math.floor(i / 18)) % colors.length];
          const sz = (i % 5 === 0 ? 11 : i % 3 === 0 ? 7 : 4);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: sz, height: sz, borderRadius: '50%', backgroundColor: col}} />
            </div>
          );
        })}
      </div>

      {/* Bottom-Right Dashed Plate Box & Concentric Halftone Rosette */}
      <div
        style={{
          position: 'absolute',
          right: 118,
          bottom: 72,
          width: 615,
          height: 550,
          borderTop: `2.5px dashed ${BLUE}`,
          borderLeft: `2.5px dashed ${BLUE}`,
          opacity: rosetteIn,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 12,
            top: -34,
            fontFamily: MONO,
            fontSize: 15,
            letterSpacing: 3,
            color: '#6C685E',
          }}
        >
          KO PLATE · CMYK ROSETTE
        </div>

        <svg
          width={480}
          height={480}
          viewBox="-240 -240 480 480"
          style={{
            transform: `scale(${(0.76 + rosetteIn * 0.24).toFixed(3)}) rotate(${rosetteRot.toFixed(1)}deg)`,
          }}
        >
          {/* Central black key dot */}
          <circle r={24} fill={INK} />

          {/* 5 Concentric Halftone Dot Rings */}
          {[
            {r: 56, count: 12, dot: 10, col: INK},
            {r: 96, count: 18, dot: 11, col: RED},
            {r: 138, count: 24, dot: 11.5, col: BLUE},
            {r: 180, count: 30, dot: 10, col: RED},
            {r: 218, count: 36, dot: 8, col: BLUE},
          ].map((ring, ri) => (
            <g key={ri}>
              {Array.from({length: ring.count}, (_, j) => {
                const a = ((j / ring.count) * Math.PI * 2) + ri * 0.14;
                return (
                  <circle
                    key={j}
                    cx={Math.cos(a) * ring.r}
                    cy={Math.sin(a) * ring.r}
                    r={ring.dot}
                    fill={ring.col}
                    opacity={0.84}
                  />
                );
              })}
            </g>
          ))}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
