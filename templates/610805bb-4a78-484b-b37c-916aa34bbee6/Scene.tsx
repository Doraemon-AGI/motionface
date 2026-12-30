import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Primium Recharge Overlay
 * 720×720 / 60fps / 900 frames (15.0s)
 *
 * High-craft tactile dark-glass squircle battery widget ("Recharge.") on pure white:
 * smoothly animates charge levels from critical red (16%) -> full neon lime-green (100%)
 * -> warm amber drain (48%) -> pulsing low red (18%), complete with organic curved fluid
 * meniscus edge, dynamic ambient bloom matching charge color, and 0 / 50 / 100 scale ticks.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "SF Pro Display", "Helvetica Neue", Arial, sans-serif';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mixColor = (c1: [number, number, number], c2: [number, number, number], t: number) => {
  const k = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(lerp(c1[0], c2[0], k))}, ${Math.round(lerp(c1[1], c2[1], k))}, ${Math.round(lerp(c1[2], c2[2], k))})`;
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Charge trajectory across 900 frames (0..100%)
  const level = interpolate(
    f,
    [0, 60, 180, 420, 560, 680, 820, 900],
    [16, 18, 98, 100, 46, 18, 16, 18],
    {...CLAMP, easing: Easing.inOut(Easing.cubic)},
  );

  // Dynamic color interpolation: red -> amber -> lime green
  const RED: [number, number, number] = [245, 42, 24];
  const AMBER: [number, number, number] = [244, 152, 34];
  const GREEN: [number, number, number] = [78, 242, 32];
  const YELLOW: [number, number, number] = [212, 250, 42];

  const mainCol =
    level < 50
      ? mixColor(RED, AMBER, (level - 16) / 34)
      : mixColor(AMBER, GREEN, (level - 50) / 50);

  const edgeCol =
    level < 50
      ? mixColor([255, 110, 62], [255, 200, 94], (level - 16) / 34)
      : mixColor(YELLOW, [186, 255, 92], (level - 50) / 50);

  const pulse = 0.88 + Math.sin(f * 0.14) * 0.12;
  const trackW = 408;
  const fillW = Math.max(66, (trackW * level) / 100);
  const waveShift = Math.sin(f * 0.18) * 6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
      }}
    >
      {/* Dynamic Colored Ambient Shadow under Widget */}
      <div
        style={{
          position: 'absolute',
          width: 470,
          height: 470,
          borderRadius: 126,
          backgroundColor: mainCol,
          filter: 'blur(52px)',
          opacity: 0.42 * pulse,
          transform: 'translateY(18px)',
        }}
      />

      {/* Main Dark Glass Squircle Body */}
      <div
        style={{
          width: 492,
          height: 492,
          borderRadius: 124,
          background:
            'linear-gradient(180deg, #353537 0%, #242426 55%, #1A1A1C 100%)',
          border: '10px solid #1E1E20',
          boxShadow:
            '0 28px 65px rgba(0, 0, 0, 0.34), inset 0 4px 10px rgba(255, 255, 255, 0.14)',
          boxSizing: 'border-box',
          padding: '62px 34px 48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Inner colored rim glow at bottom */}
        <div
          style={{
            position: 'absolute',
            left: 30,
            right: 30,
            bottom: -30,
            height: 180,
            borderRadius: '50%',
            backgroundColor: mainCol,
            filter: 'blur(46px)',
            opacity: 0.42 * pulse,
          }}
        />

        {/* Header Title */}
        <div
          style={{
            textAlign: 'center',
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: -1.5,
            color: '#F8F9FA',
            position: 'relative',
            zIndex: 2,
          }}
        >
          Recharge.
        </div>

        {/* Scale Ruler 0 - 50 - 100 */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            marginTop: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0 26px',
              marginBottom: 14,
              fontSize: 28,
              fontWeight: 600,
              color: '#6C6C72',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span>0</span>
            <span>50</span>
            <span>100</span>
          </div>

          {/* Recessed Glass Capsule Well */}
          <div
            style={{
              width: trackW,
              height: 162,
              margin: '0 auto',
              borderRadius: 81,
              background:
                'linear-gradient(180deg, #171719 0%, #2C292A 65%, #3A3434 100%)',
              boxShadow:
                'inset 0 12px 26px rgba(0, 0, 0, 0.72), 0 2px 0 rgba(255, 255, 255, 0.14)',
              border: '3px solid rgba(255, 255, 255, 0.14)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Glowing Fluid Charge Fill */}
            <svg width={trackW} height={162} style={{position: 'absolute', inset: 0}}>
              <defs>
                <linearGradient id="chargeFill" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={mainCol} />
                  <stop offset="76%" stopColor={mainCol} />
                  <stop offset="100%" stopColor={edgeCol} />
                </linearGradient>
                <filter id="fluidGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                d={`M 0 0 L ${fillW - 14} 0 Q ${fillW + 18 + waveShift} 81 ${fillW - 14} 162 L 0 162 Z`}
                fill="url(#chargeFill)"
                filter="url(#fluidGlow)"
              />
              {/* Bright fluid meniscus highlight */}
              <path
                d={`M ${fillW - 18} 8 Q ${fillW + 14 + waveShift} 81 ${fillW - 18} 154`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={5}
                opacity={0.45}
              />
            </svg>

            {/* Top specular glass gloss */}
            <div
              style={{
                position: 'absolute',
                left: 26,
                right: 26,
                top: 10,
                height: 36,
                borderRadius: 20,
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
