import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 徐汇滨江西岸艺术区：地图溶解特效
 * 1080×1920 / 30fps / 200 frames (6.67s)
 *
 * Aerial S-curve map of the Huangpu River at Xuhui West Bund ("西岸 · 现代艺术区 / 今天")
 * that dissolves organically around frames 126..148 via an SVG fractal-noise threshold
 * mask into the monochrome 1979 historical aerial survey revealing "龙华机场" runway
 * and "旧工业遗产 → 现代码头".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';

const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

const MapBase: React.FC<{era: 'today' | '1979'}> = ({era}) => {
  const isOld = era === '1979';
  const landColor = isOld ? '#6B6B6B' : '#73765C';
  const riverColor = isOld ? '#383838' : '#465F48';
  const roadColor = isOld ? '#8E8E8E' : '#8F8D77';
  const parkColor = isOld ? '#555555' : '#4D6B3C';

  // S-bend Huangpu River path winding vertically through 1080x1920
  const riverPath =
    'M 620 -40 C 380 280, 410 580, 560 880 C 710 1180, 680 1520, 430 1960';

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{display: 'block'}}>
      <rect width={1080} height={1920} fill={landColor} />

      {/* Urban parcel & neighborhood block grid on both banks */}
      <g stroke={roadColor} strokeWidth={2.5} fill="none" opacity={0.72}>
        {Array.from({length: 24}, (_, i) => (
          <path
            key={`h-${i}`}
            d={`M -20 ${80 + i * 82} Q 540 ${60 + i * 82 + (i % 3) * 18} 1100 ${95 + i * 82}`}
          />
        ))}
        {Array.from({length: 14}, (_, i) => (
          <path
            key={`v-${i}`}
            d={`M ${50 + i * 78} -20 Q ${75 + i * 78} 960 ${40 + i * 78} 1940`}
          />
        ))}
      </g>

      {/* Urban building blocks & riverside parks */}
      {Array.from({length: 68}, (_, i) => {
        const bx = ((i * 173) % 980) + 20;
        const by = ((i * 257) % 1820) + 30;
        const bw = 34 + (i % 5) * 18;
        const bh = 24 + (i % 4) * 16;
        const rot = ((i * 19) % 36) - 18;
        const fill =
          i % 4 === 0
            ? parkColor
            : isOld
              ? i % 2 === 0
                ? '#7D7D7D'
                : '#525252'
              : i % 2 === 0
                ? '#968F7B'
                : '#61644F';
        return (
          <rect
            key={i}
            x={bx}
            y={by}
            width={bw}
            height={bh}
            rx={2}
            fill={fill}
            opacity={0.78}
            transform={`rotate(${rot} ${bx} ${by})`}
          />
        );
      })}

      {/* Era-specific West Bund landmark: Modern Art District vs 1979 Longhua Airport Runway */}
      {isOld ? (
        <g>
          {/* Prominent 1979 Longhua Airport concrete runway strip */}
          <g transform="rotate(-7 345 1040)">
            <rect
              x={316}
              y={710}
              width={56}
              height={680}
              fill="#C6C6C6"
              stroke="#484848"
              strokeWidth={3}
            />
            <line
              x1={344}
              y1={730}
              x2={344}
              y2={1370}
              stroke="#686868"
              strokeWidth={2}
              strokeDasharray="16 14"
            />
            {/* Taxiways */}
            <path d="M 275 820 H 316 M 275 1040 H 316 M 275 1260 H 316" stroke="#AFAFAF" strokeWidth={12} />
            <rect x={258} y={790} width={22} height={510} fill="#A5A5A5" />
          </g>
        </g>
      ) : (
        /* Modern West Bund riverside green promenade & museum roofs */
        <g>
          <path
            d="M 480 420 C 420 680, 520 980, 550 1360"
            fill="none"
            stroke="#567C46"
            strokeWidth={46}
            opacity={0.75}
          />
          {[
            [385, 760, 48, 34],
            [408, 880, 54, 38],
            [435, 1020, 62, 42],
            [448, 1170, 50, 36],
          ].map(([mx, my, mw, mh], idx) => (
            <rect
              key={idx}
              x={mx}
              y={my}
              width={mw}
              height={mh}
              rx={4}
              fill="#D8D2C5"
              stroke="#7A7668"
              strokeWidth={2}
            />
          ))}
        </g>
      )}

      {/* S-bend Huangpu River channel + shoreline embankment */}
      <path d={riverPath} fill="none" stroke={isOld ? '#8A8A8A' : '#95947E'} strokeWidth={228} />
      <path d={riverPath} fill="none" stroke={riverColor} strokeWidth={214} />

      {/* Tiny river barges */}
      {[
        [458, 460, -14],
        [528, 820, 22],
        [632, 1180, 8],
        [575, 1560, -20],
      ].map(([sx, sy, sr], idx) => (
        <rect
          key={idx}
          x={sx}
          y={sy}
          width={8}
          height={26}
          rx={3}
          fill={isOld ? '#CFCFCF' : '#D9DDD2'}
          transform={`rotate(${sr} ${sx} ${sy})`}
        />
      ))}
    </svg>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const headerIn = easeOut(f, 8, 20);
  const subIn = easeOut(f, 22, 34);

  // Organic fractal dissolve from Today -> 1979 across frames 125..148
  const dissolve = interpolate(f, [125, 148], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  // ColorMatrix alpha intercept sweeping from -1.2 (all black/hidden) to +1.2 (all white/revealed)
  const intercept = -1.2 + dissolve * 2.4;

  const runwayLabelIn = easeOut(f, 140, 152);
  const heritageNoteIn = easeOut(f, 158, 172);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#3A3E36',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Layer 1: Modern color satellite map */}
      <AbsoluteFill>
        <MapBase era="today" />
      </AbsoluteFill>

      {/* Layer 2: 1979 monochrome aerial map revealed via organic noise dissolve mask */}
      {dissolve > 0.005 && (
        <AbsoluteFill>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <defs>
              <filter id="map-dissolve-noise" x="0" y="0" width="100%" height="100%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.012"
                  numOctaves={4}
                  seed={1979}
                  result="noise"
                />
                <feColorMatrix
                  in="noise"
                  type="matrix"
                  values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.6 0 0 0 ${intercept.toFixed(3)}`}
                />
              </filter>
              <mask id="dissolve-mask">
                <rect width={1080} height={1920} fill="white" filter="url(#map-dissolve-noise)" />
              </mask>
            </defs>
            <g mask="url(#dissolve-mask)">
              <MapBase era="1979" />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* Subtle cinematic vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 90% 85% at 50% 50%, transparent 55%, rgba(12, 14, 12, 0.42) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top-left Title: 西岸 */}
      <div
        style={{
          position: 'absolute',
          left: 118,
          top: 300,
          opacity: headerIn,
          transform: `translateY(${((1 - headerIn) * 12).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: '#E5A922',
            letterSpacing: 3,
            textShadow: '0 4px 16px rgba(0,0,0,0.55)',
          }}
        >
          西岸
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 30,
            fontWeight: 600,
            color: '#F5F5F2',
            letterSpacing: 1.5,
            textShadow: '0 2px 10px rgba(0,0,0,0.65)',
            opacity: subIn * (1 - dissolve),
          }}
        >
          现代艺术区
        </div>
      </div>

      {/* Top-right Era Indicator: 今天 -> 1979 年 */}
      <div
        style={{
          position: 'absolute',
          right: 118,
          top: 320,
          fontSize: 38,
          fontWeight: 700,
          color: '#F7F7F5',
          letterSpacing: 1.5,
          textShadow: '0 3px 14px rgba(0,0,0,0.65)',
          opacity: headerIn,
        }}
      >
        {dissolve < 0.5 ? '今天' : '1979 年'}
      </div>

      {/* 1979 Longhua Airport Callout */}
      {runwayLabelIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 220,
            top: 905,
            padding: '8px 20px',
            borderRadius: 8,
            backgroundColor: 'rgba(24, 24, 24, 0.72)',
            border: '1.5px solid rgba(255,255,255,0.65)',
            color: '#FFFFFF',
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: 2,
            opacity: runwayLabelIn,
            transform: `translateY(${((1 - runwayLabelIn) * 10).toFixed(1)}px)`,
          }}
        >
          龙华机场
        </div>
      )}

      {/* Bottom-right Transition Takeaway: 旧工业遗产 → 现代码头 */}
      {heritageNoteIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            right: 108,
            top: 1380,
            padding: '10px 22px',
            borderRadius: 8,
            backgroundColor: 'rgba(20, 20, 20, 0.68)',
            color: '#F2F2EE',
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: 1.2,
            opacity: heritageNoteIn,
          }}
        >
          旧工业遗产 → 现代码头
        </div>
      )}

      {/* Bottom Map Attribution */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 390,
          width: 1080,
          textAlign: 'center',
          fontSize: 20,
          color: 'rgba(236, 236, 232, 0.78)',
          textShadow: '0 2px 8px rgba(0,0,0,0.7)',
          letterSpacing: 0.8,
        }}
      >
        影像对照：天地图现代卫星影像 vs 1979 年历史航拍底图
      </div>
    </AbsoluteFill>
  );
};
