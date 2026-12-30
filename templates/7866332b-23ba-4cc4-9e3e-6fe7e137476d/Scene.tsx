import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * K线展示
 * 1920×1080 / 30fps / 217 frames (7.23s)
 *
 * Dark trading terminal (#0A0E17) displaying Shanghai Composite Index daily candlesticks,
 * MA5/MA10/MA20 moving averages, and bottom volume histogram. Around frame 90 the chart
 * zooms into the right wave, highlights the trailing bearish drop at 3906.2 inside a
 * pulsing crimson callout box, and traces a glowing neon-white resistance curve.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "PingFang SC", "DIN Alternate", monospace';

// 48 deterministic OHLC candlesticks [open, close, low, high, vol]
const CANDLES: Array<[number, number, number, number, number]> = [
  [82, 74, 68, 86, 65], [74, 62, 58, 77, 78], [62, 67, 57, 71, 52], [67, 51, 46, 70, 88],
  [51, 39, 32, 55, 94], [39, 44, 24, 49, 72], [44, 34, 18, 48, 85], [34, 46, 28, 50, 66],
  [46, 38, 22, 50, 60], [38, 49, 34, 54, 68], [49, 57, 45, 62, 74], [57, 52, 46, 60, 54],
  [52, 41, 34, 56, 62], [41, 48, 36, 53, 58], [48, 63, 45, 68, 82], [63, 76, 60, 81, 90],
  [76, 71, 65, 80, 64], [71, 64, 59, 75, 55], [64, 54, 48, 68, 61], [54, 61, 50, 66, 59],
  [61, 55, 48, 65, 52], [55, 66, 52, 71, 67], [66, 60, 55, 70, 49], [60, 69, 57, 74, 64],
  [69, 64, 58, 73, 53], [64, 56, 50, 67, 58], [56, 63, 52, 69, 62], [63, 74, 60, 79, 77],
  [74, 68, 63, 78, 60], [68, 79, 65, 85, 84], [79, 86, 75, 91, 89], [86, 77, 72, 89, 68],
  [77, 82, 73, 86, 61], [82, 75, 69, 85, 57], [75, 79, 71, 84, 54], [79, 72, 66, 82, 59],
  [72, 61, 55, 75, 71], [61, 53, 47, 65, 66], [53, 59, 48, 64, 55], [59, 51, 44, 63, 63],
  [51, 58, 46, 64, 58], [58, 67, 55, 73, 69], [67, 78, 64, 83, 79], [78, 73, 68, 82, 62],
  [73, 81, 70, 86, 73], [81, 69, 64, 84, 68], [69, 63, 58, 73, 64], [63, 35, 29, 66, 96],
];

function movingAvg(window: number): Array<[number, number]> {
  return CANDLES.map((_, idx) => {
    const s = Math.max(0, idx - window + 1);
    const slice = CANDLES.slice(s, idx + 1);
    const avg = slice.reduce((acc, c) => acc + (c[0] + c[1]) * 0.5, 0) / slice.length;
    return [idx, avg];
  });
}

const MA5 = movingAvg(4);
const MA10 = movingAvg(8);
const MA20 = movingAvg(15);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const enterP = interpolate(f, [0, 26], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  // Zoom into the right half (candles 22..47) around frames 88..108
  const zoomP = interpolate(f, [88, 108], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  // Red callout box around final candle (#47) frames 112..126
  const boxIn = interpolate(f, [112, 126], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  // Glowing neon-white trend curve sweep frames 152..204
  const neonDraw = interpolate(f, [152, 184], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const neonFade = 1 - interpolate(f, [196, 210], [0, 1], CLAMP);

  const mapX = (i: number) => {
    const fullX = 76 + i * 37.5;
    const zoomX = 90 + (i - 22) * 67;
    return interpolate(zoomP, [0, 1], [fullX, zoomX]);
  };
  const mapY = (val: number) => {
    const fullY = 740 - val * 6.4;
    const zoomY = 855 - val * 7.8;
    return interpolate(zoomP, [0, 1], [fullY, zoomY]);
  };

  const lineOf = (pts: Array<[number, number]>) =>
    pts
      .map(([idx, v], k) => `${k === 0 ? 'M' : 'L'} ${mapX(idx).toFixed(1)} ${mapY(v).toFixed(1)}`)
      .join(' ');

  const lastX = mapX(47);
  const lastTop = mapY(66);
  const lastBot = mapY(29);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0E17',
        fontFamily: FONT,
        color: '#CBD5E1',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Top Stock Ticker Bar */}
      <div
        style={{
          position: 'absolute',
          top: 26,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 16,
          opacity: 1 - zoomP * 0.85,
        }}
      >
        <div style={{display: 'flex', gap: 22, alignItems: 'center'}}>
          <strong style={{color: '#F1F5F9', fontSize: 18}}>上证指数 (000001.SH)</strong>
          <span style={{color: '#FACC15'}}>MA5: 3964.2</span>
          <span style={{color: '#38BDF8'}}>MA10: 3981.5</span>
          <span style={{color: '#C084FC'}}>MA20: 3995.0</span>
        </div>
        <div style={{color: '#22C58B', fontWeight: 700}}>最新 3906.2 &nbsp; -1.68%</div>
      </div>

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
        <defs>
          <filter id="neon-glow" x="-20%" y="-30%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Horizontal price grid lines */}
        {[25, 45, 65, 85].map((gv) => {
          const gy = mapY(gv);
          const price = (3880 + gv * 2.2).toFixed(1);
          return (
            <g key={gv}>
              <line x1={60} y1={gy} x2={1840} y2={gy} stroke="#172033" strokeWidth={1.2} />
              <text x={1850} y={gy + 5} fontSize={14} fill="#64748B">
                {price}
              </text>
            </g>
          );
        })}

        {/* Candlesticks */}
        {CANDLES.map(([o, c, lo, hi], idx) => {
          const x = mapX(idx);
          if (x < 30 || x > 1860) return null;
          const up = c >= o;
          const color = up ? '#FC5E5B' : '#22C58B';
          const yOpen = mapY(o);
          const yClose = mapY(c);
          const yTop = Math.min(yOpen, yClose);
          const bodyH = Math.max(4, Math.abs(yClose - yOpen)) * enterP;
          const bw = interpolate(zoomP, [0, 1], [20, 36]);

          return (
            <g key={idx}>
              <line
                x1={x}
                y1={mapY(hi)}
                x2={x}
                y2={mapY(lo)}
                stroke={color}
                strokeWidth={2.2}
                opacity={enterP}
              />
              <rect
                x={x - bw * 0.5}
                y={yTop}
                width={bw}
                height={bodyH}
                rx={1.5}
                fill={color}
              />
            </g>
          );
        })}

        {/* Moving averages */}
        <path d={lineOf(MA20)} fill="none" stroke="#A855F7" strokeWidth={2} opacity={0.8} />
        <path d={lineOf(MA10)} fill="none" stroke="#38BDF8" strokeWidth={2} opacity={0.85} />
        <path d={lineOf(MA5)} fill="none" stroke="#FACC15" strokeWidth={2.2} opacity={0.9} />

        {/* Glowing neon highlight sweep across zoomed MA10 curve */}
        {neonDraw > 0.01 && neonFade > 0.01 && (
          <path
            d={lineOf(MA10.slice(22))}
            fill="none"
            stroke="#F8FAFC"
            strokeWidth={8}
            strokeLinecap="round"
            filter="url(#neon-glow)"
            strokeDasharray={2200}
            strokeDashoffset={2200 * (1 - neonDraw)}
            opacity={neonFade}
          />
        )}

        {/* Red double-bordered highlight box around final bearish candle */}
        {boxIn > 0.01 && (
          <g opacity={boxIn}>
            <rect
              x={lastX - 34}
              y={lastTop - 16}
              width={68}
              height={lastBot - lastTop + 36}
              rx={12}
              fill="rgba(252, 94, 91, 0.08)"
              stroke="#FC5E5B"
              strokeWidth={3}
            />
            <rect
              x={lastX - 42}
              y={lastTop - 24}
              width={84}
              height={lastBot - lastTop + 52}
              rx={16}
              fill="none"
              stroke="rgba(252, 94, 91, 0.4)"
              strokeWidth={1.6}
            />
            <line
              x1={lastX - 34}
              y1={mapY(63)}
              x2={1835}
              y2={mapY(63)}
              stroke="#22C58B"
              strokeWidth={1.4}
              strokeDasharray="5 5"
            />
            <text x={1845} y={mapY(63) + 5} fontSize={15} fontWeight={700} fill="#22C58B">
              3928.2
            </text>
            <text x={lastX + 46} y={lastBot + 6} fontSize={15} fontWeight={700} fill="#FC5E5B">
              3906.2
            </text>
          </g>
        )}

        {/* Volume histogram at bottom (fades away during close-up zoom) */}
        {zoomP < 0.98 && (
          <g opacity={1 - zoomP}>
            {CANDLES.map(([o, c, , , vol], idx) => {
              const x = 76 + idx * 37.5;
              const up = c >= o;
              const vh = vol * 1.35 * enterP;
              return (
                <rect
                  key={`v-${idx}`}
                  x={x - 11}
                  y={995 - vh}
                  width={22}
                  height={vh}
                  rx={1.5}
                  fill={up ? '#FC5E5B' : '#22C58B'}
                />
              );
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
