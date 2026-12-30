import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * 炫酷HUD扫描背景
 * 1920×1080 / 30fps / 180 frames (6.0s loop)
 */

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const W = 1920;
  const H = 1080;

  // Vertical scan band sweeping left -> right seamlessly across 180 frames
  const scanX = -220 + ((f % 180) / 180) * (W + 440);
  const rotOuter = (f * 0.6) % 360;
  const rotInner = -(f * 0.95) % 360;
  const rotMid = (f * 0.35) % 360;

  const RX = 1505;
  const RY = 496;

  // Top & bottom ruler ticks
  const hTicks = Array.from({length: 97}, (_, i) => 72 + i * 18.5);
  const vTicks = Array.from({length: 49}, (_, i) => 96 + i * 18.5);

  return (
    <AbsoluteFill style={{backgroundColor: '#06070B', overflow: 'hidden'}}>
      {/* Subtle radial glow around right HUD reticle */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle 460px at 78.4% 46%, rgba(26, 28, 40, 0.55) 0%, rgba(10, 11, 17, 0.2) 60%, rgba(6, 7, 11, 0) 100%)',
        }}
      />

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{display: 'block'}}>
        <defs>
          <linearGradient id="hud-scan-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#262938" stopOpacity="0" />
            <stop offset="50%" stopColor="#262938" stopOpacity="0.34" />
            <stop offset="96%" stopColor="#464A60" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#656A84" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Sweeping vertical HUD scan band */}
        <rect x={scanX - 130} y={70} width={135} height={940} fill="url(#hud-scan-beam)" />
        <line
          x1={scanX + 4}
          y1={70}
          x2={scanX + 4}
          y2={1010}
          stroke="#3E4254"
          strokeWidth={1}
          opacity={0.45}
        />

        {/* Four corner L-brackets (outer & inner) */}
        <g fill="none" stroke="#6E707A" strokeWidth={1.6}>
          <polyline points="72,190 72,72 242,72" />
          <polyline points="1678,72 1848,72 1848,190" />
          <polyline points="72,890 72,1008 242,1008" />
          <polyline points="1678,1008 1848,1008 1848,890" />
        </g>
        <g fill="none" stroke="#393B44" strokeWidth={1.2}>
          <polyline points="94,142 94,94 162,94" />
          <polyline points="1758,94 1826,94 1826,142" />
          <polyline points="94,938 94,986 162,986" />
          <polyline points="1758,986 1826,986 1826,938" />
        </g>

        {/* Perimeter precision ruler ticks */}
        <g stroke="#34363F">
          {hTicks.map((tx, idx) => {
            const major = idx % 8 === 0;
            return (
              <React.Fragment key={`ht-${idx}`}>
                <line
                  x1={tx}
                  y1={84}
                  x2={tx}
                  y2={major ? 97 : 90}
                  strokeWidth={major ? 1.4 : 0.9}
                  opacity={major ? 0.85 : 0.45}
                />
                <line
                  x1={tx}
                  y1={996}
                  x2={tx}
                  y2={major ? 983 : 990}
                  strokeWidth={major ? 1.4 : 0.9}
                  opacity={major ? 0.85 : 0.45}
                />
              </React.Fragment>
            );
          })}
          {vTicks.map((ty, idx) => {
            const major = idx % 6 === 0;
            return (
              <React.Fragment key={`vt-${idx}`}>
                <line
                  x1={84}
                  y1={ty}
                  x2={major ? 96 : 90}
                  y2={ty}
                  strokeWidth={major ? 1.4 : 0.9}
                  opacity={major ? 0.8 : 0.4}
                />
                <line
                  x1={1836}
                  y1={ty}
                  x2={major ? 1824 : 1830}
                  y2={ty}
                  strokeWidth={major ? 1.4 : 0.9}
                  opacity={major ? 0.8 : 0.4}
                />
              </React.Fragment>
            );
          })}
        </g>

        {/* Bottom-left telemetry lines + animated spectrum analyzer bars */}
        <g>
          <polyline
            points="120,786 286,786 312,812 560,812"
            fill="none"
            stroke="#3E414C"
            strokeWidth={1.3}
          />
          <line x1={120} y1={798} x2={272} y2={798} stroke="#2E313A" strokeWidth={1.2} />
          <line x1={120} y1={840} x2={212} y2={840} stroke="#363943" strokeWidth={1.2} />
          <line x1={120} y1={858} x2={256} y2={858} stroke="#363943" strokeWidth={1.2} />

          {Array.from({length: 17}, (_, i) => {
            const bx = 122 + i * 16;
            const wave =
              0.5 +
              0.5 * Math.sin(f * 0.14 + i * 0.62) * Math.cos(f * 0.07 - i * 0.31);
            const envelope = 0.35 + 0.65 * Math.sin((i / 16) * Math.PI);
            const bh = Math.max(4, Math.round(28 * wave * envelope));
            return (
              <line
                key={i}
                x1={bx}
                y1={920}
                x2={bx}
                y2={920 - bh}
                stroke="#6D707B"
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* Right circular radar / HUD reticle */}
        <g transform={`translate(${RX} ${RY})`}>
          {/* Cardinal axis crosshairs */}
          <line x1={-266} y1={0} x2={-246} y2={0} stroke="#4C4F5B" strokeWidth={1.4} />
          <line x1={246} y1={0} x2={266} y2={0} stroke="#4C4F5B" strokeWidth={1.4} />
          <line x1={0} y1={-266} x2={0} y2={-246} stroke="#4C4F5B" strokeWidth={1.4} />
          <line x1={0} y1={246} x2={0} y2={266} stroke="#4C4F5B" strokeWidth={1.4} />

          {/* Center fine plus sign */}
          <line x1={-22} y1={0} x2={22} y2={0} stroke="#2B3A3B" strokeWidth={1.4} />
          <line x1={0} y1={-22} x2={0} y2={22} stroke="#2B3A3B" strokeWidth={1.4} />

          {/* Outer static circle + radial ticks */}
          <circle cx={0} cy={0} r={246} fill="none" stroke="#23252E" strokeWidth={1.1} />
          <g transform={`rotate(${rotMid.toFixed(2)})`}>
            {Array.from({length: 72}, (_, i) => {
              const a = (i * 5 * Math.PI) / 180;
              const major = i % 3 === 0;
              const r1 = 232;
              const r2 = major ? 241 : 236;
              return (
                <line
                  key={i}
                  x1={Math.cos(a) * r1}
                  y1={Math.sin(a) * r1}
                  x2={Math.cos(a) * r2}
                  y2={Math.sin(a) * r2}
                  stroke="#494C58"
                  strokeWidth={major ? 1.3 : 0.8}
                  opacity={major ? 0.75 : 0.4}
                />
              );
            })}
          </g>

          {/* Rotating bright arc ring */}
          <g transform={`rotate(${rotOuter.toFixed(2)})`}>
            <circle
              cx={0}
              cy={0}
              r={222}
              fill="none"
              stroke="#272A34"
              strokeWidth={1.2}
            />
            <circle
              cx={0}
              cy={0}
              r={222}
              fill="none"
              stroke="#7A7D88"
              strokeWidth={2.2}
              strokeDasharray="195 310 110 780"
              strokeLinecap="round"
            />
            <circle cx={-222} cy={0} r={2.8} fill="#8C909C" />
          </g>

          {/* Counter-rotating inner dashed technical rings */}
          <g transform={`rotate(${rotInner.toFixed(2)})`}>
            <circle
              cx={0}
              cy={0}
              r={182}
              fill="none"
              stroke="#3C3F4B"
              strokeWidth={1.3}
              strokeDasharray="68 95 34 120"
            />
            <circle
              cx={0}
              cy={0}
              r={154}
              fill="none"
              stroke="#2E313B"
              strokeWidth={1.1}
              strokeDasharray="2 10"
            />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
