import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

/**
 * 高考难度版图_无声版 (假如各省面积 = 高考难度 2008–2025)
 * 1080×1920 / 30fps / 1080 frames (36.0s)
 *
 * Dark-mode data visualization dashboard (#111216) spanning 2008 -> 2025:
 * Top cartogram-inspired heatmap of China's provinces glowing brighter terracotta/amber
 * as national Gaokao candidates surge from 10.5M -> 13.35M, paired with synchronized
 * dual racing horizontal bar charts below ("报考人数 TOP 10" & "综合难度指数 TOP 10").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

const CANDIDATES_SERIES = [
  {yr: 2008, total: '1,050 万人报考', note: '历史阶段高峰'},
  {yr: 2009, total: '1,020 万人报考', note: '报考下降 3.8%'},
  {yr: 2012, total: '915 万人报考', note: '阶段性低谷'},
  {yr: 2015, total: '942 万人报考', note: '平稳回升'},
  {yr: 2019, total: '1,031 万人报考', note: '重返千万大关'},
  {yr: 2022, total: '1,193 万人报考', note: '连续四年攀升'},
  {yr: 2024, total: '1,342 万人报考', note: '历史新高'},
  {yr: 2025, total: '1,335 万人报考', note: '高位高位竞争'},
];

const PROVINCES: Array<{name: string; x: number; y: number; w: number; h: number; base: number; peak: number}> = [
  {name: '新疆', x: 165, y: 240, w: 190, h: 150, base: 0.25, peak: 0.45},
  {name: '内蒙古', x: 430, y: 205, w: 220, h: 95, base: 0.3, peak: 0.5},
  {name: '黑龙江', x: 695, y: 120, w: 120, h: 105, base: 0.28, peak: 0.42},
  {name: '甘肃', x: 355, y: 315, w: 120, h: 95, base: 0.38, peak: 0.62},
  {name: '西藏', x: 185, y: 400, w: 195, h: 120, base: 0.18, peak: 0.3},
  {name: '青海', x: 320, y: 395, w: 130, h: 85, base: 0.22, peak: 0.38},
  {name: '陕西', x: 475, y: 365, w: 85, h: 100, base: 0.48, peak: 0.72},
  {name: '山西', x: 560, y: 310, w: 72, h: 96, base: 0.55, peak: 0.78},
  {name: '河北', x: 622, y: 292, w: 90, h: 104, base: 0.68, peak: 0.96},
  {name: '山东', x: 698, y: 345, w: 112, h: 88, base: 0.74, peak: 0.98},
  {name: '河南', x: 585, y: 405, w: 120, h: 106, base: 0.85, peak: 1.0},
  {name: '江苏', x: 726, y: 425, w: 98, h: 84, base: 0.62, peak: 0.82},
  {name: '安徽', x: 665, y: 465, w: 88, h: 86, base: 0.6, peak: 0.86},
  {name: '四川', x: 415, y: 490, w: 128, h: 112, base: 0.64, peak: 0.9},
  {name: '湖北', x: 565, y: 500, w: 104, h: 78, base: 0.54, peak: 0.78},
  {name: '湖南', x: 562, y: 575, w: 98, h: 90, base: 0.58, peak: 0.84},
  {name: '江西', x: 662, y: 558, w: 86, h: 92, base: 0.55, peak: 0.8},
  {name: '浙江', x: 750, y: 508, w: 84, h: 86, base: 0.52, peak: 0.74},
  {name: '广东', x: 610, y: 665, w: 128, h: 84, base: 0.68, peak: 0.94},
  {name: '广西', x: 510, y: 665, w: 102, h: 82, base: 0.48, peak: 0.75},
  {name: '云南', x: 395, y: 610, w: 110, h: 108, base: 0.42, peak: 0.66},
];

const POP_TOP10 = [
  {name: '河南', v08: 98, v25: 136},
  {name: '山东', v08: 78, v25: 101},
  {name: '河北', v08: 57, v25: 92},
  {name: '四川', v08: 51, v25: 83},
  {name: '广东', v08: 61, v25: 78},
  {name: '湖南', v08: 54, v25: 73},
  {name: '安徽', v08: 61, v25: 68},
  {name: '广西', v08: 31, v25: 66},
  {name: '江西', v08: 38, v25: 64},
  {name: '贵州', v08: 25, v25: 56},
];

const DIFF_TOP10 = [
  {name: '河南', v08: 74, v25: 98},
  {name: '河北', v08: 68, v25: 94},
  {name: '山东', v08: 70, v25: 92},
  {name: '广东', v08: 60, v25: 88},
  {name: '四川', v08: 62, v25: 86},
  {name: '安徽', v08: 64, v25: 84},
  {name: '湖南', v08: 58, v25: 82},
  {name: '江西', v08: 56, v25: 80},
  {name: '山西', v08: 55, v25: 78},
  {name: '广西', v08: 50, v25: 76},
];

const heatColor = (v: number) => {
  const k = Math.max(0, Math.min(1, v));
  const r = Math.round(74 + k * 158);
  const g = Math.round(70 + k * 82 - (k > 0.7 ? (k - 0.7) * 140 : 0));
  const b = Math.round(64 + (1 - k) * 32);
  return `rgb(${r}, ${g}, ${b})`;
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Timeline progress 0..1 from 2008 to 2025
  const prog = interpolate(f, [20, 990], [0, 1], CLAMP);
  const year = Math.round(2008 + prog * 17);
  const stageIdx = Math.min(
    CANDIDATES_SERIES.length - 1,
    Math.floor(prog * CANDIDATES_SERIES.length),
  );
  const info = CANDIDATES_SERIES[stageIdx];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#111216',
        fontFamily: FONT,
        color: '#E5E7EB',
        padding: '62px 54px',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Header */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14}}>
        <div>
          <div style={{fontSize: 44, fontWeight: 900, letterSpacing: 1, color: '#F9FAFB'}}>
            假如各省面积 = 高考难度
          </div>
          <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 900, color: '#E8A560', marginTop: 6}}>
            {year}
          </div>
        </div>
        <div style={{textAlign: 'right'}}>
          <div style={{fontSize: 24, fontWeight: 800, color: '#FDBA74'}}>{info.total}</div>
          <div style={{fontSize: 18, color: '#9CA3AF', marginTop: 4}}>{info.note}</div>
        </div>
      </div>

      {/* Cartogram Heatmap Container */}
      <div
        style={{
          height: 820,
          position: 'relative',
          borderBottom: '1.5px solid #27272A',
          marginBottom: 34,
        }}
      >
        <svg width={972} height={810} viewBox="0 0 972 810">
          {PROVINCES.map((p) => {
            const val = interpolate(prog, [0, 1], [p.base, p.peak]);
            const scale = 0.88 + val * 0.24;
            return (
              <g key={p.name} transform={`translate(${p.x + p.w / 2}, ${p.y + p.h / 2}) scale(${scale.toFixed(3)})`}>
                <rect
                  x={-p.w / 2}
                  y={-p.h / 2}
                  width={p.w}
                  height={p.h}
                  rx={14}
                  fill={heatColor(val)}
                  stroke="#18181B"
                  strokeWidth={3}
                  opacity={0.92}
                />
                <text
                  x={0}
                  y={5}
                  textAnchor="middle"
                  fill="#FFF7ED"
                  fontSize={18}
                  fontWeight={800}
                >
                  {p.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Bottom-left Year Watermark & Heat Legend */}
        <div style={{position: 'absolute', left: 14, bottom: 26, display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: '#71717A'}}>{year}</div>
          <div
            style={{
              width: 240,
              height: 12,
              borderRadius: 6,
              background: 'linear-gradient(90deg, #52525B 0%, #94A3B8 35%, #E8A560 72%, #DC5A38 100%)',
            }}
          />
          <span style={{fontSize: 16, color: '#9CA3AF'}}>低 → 极高难度</span>
        </div>
      </div>

      {/* Dual Racing Bar Charts */}
      <div style={{display: 'flex', gap: 42}}>
        {/* Left: 报考人数 TOP 10 */}
        <div style={{flex: 1}}>
          <div style={{fontSize: 22, fontWeight: 800, color: '#E2E8F0', marginBottom: 22}}>
            报考人数 TOP 10（万人）
          </div>
          {POP_TOP10.map((row, idx) => {
            const val = interpolate(prog, [0, 1], [row.v08, row.v25]);
            const pct = (val / 145) * 100;
            return (
              <div key={row.name} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18}}>
                <span style={{width: 56, fontSize: 18, fontWeight: 700, color: '#D4D4D8'}}>{row.name}</span>
                <div style={{flex: 1, height: 26, backgroundColor: '#1E2028', borderRadius: 5, overflow: 'hidden'}}>
                  <div
                    style={{
                      width: `${pct.toFixed(1)}%`,
                      height: '100%',
                      background:
                        idx < 3
                          ? 'linear-gradient(90deg, #D97736 0%, #F59E0B 100%)'
                          : 'linear-gradient(90deg, #476C8A 0%, #7BA7C2 100%)',
                      borderRadius: 5,
                    }}
                  />
                </div>
                <span style={{width: 48, textAlign: 'right', fontFamily: MONO, fontSize: 17, color: '#A1A1AA'}}>
                  {Math.round(val)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right: 综合难度指数 TOP 10 */}
        <div style={{flex: 1}}>
          <div style={{fontSize: 22, fontWeight: 800, color: '#E2E8F0', marginBottom: 22}}>
            综合难度指数 TOP 10
          </div>
          {DIFF_TOP10.map((row, idx) => {
            const val = interpolate(prog, [0, 1], [row.v08, row.v25]);
            const pct = (val / 105) * 100;
            return (
              <div key={row.name} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18}}>
                <span style={{width: 56, fontSize: 18, fontWeight: 700, color: '#D4D4D8'}}>{row.name}</span>
                <div style={{flex: 1, height: 26, backgroundColor: '#1E2028', borderRadius: 5, overflow: 'hidden'}}>
                  <div
                    style={{
                      width: `${pct.toFixed(1)}%`,
                      height: '100%',
                      background:
                        idx < 3
                          ? 'linear-gradient(90deg, #C84B31 0%, #EF6C45 100%)'
                          : 'linear-gradient(90deg, #7C5B42 0%, #C78C56 100%)',
                      borderRadius: 5,
                    }}
                  />
                </div>
                <span style={{width: 48, textAlign: 'right', fontFamily: MONO, fontSize: 17, color: '#A1A1AA'}}>
                  {Math.round(val)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Note */}
      <div style={{position: 'absolute', left: 54, bottom: 44, fontSize: 15, color: '#52525B'}}>
        数据口径：2008–2025 历年公开报考人数与录取竞争比综合可视化研究
      </div>
    </AbsoluteFill>
  );
};
