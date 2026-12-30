import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 旅游照片轮播
 * 1920×1080 / 60fps / 492 frames (8.2s)
 *
 * Editorial web gallery inside a desktop browser frame: Polaroid travel prints hang
 * with wooden clips along a gently sagging catenary clothesline across a warm cream
 * canvas (#EDEBE5), gliding smoothly through chapters ("First Bend", "Yellow Crane",
 * "Spring in Reverse", "Narcissus", "Toward the Snow").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const PHOTOS = [
  {title: 'First Bend', sky: '#B8D0E0', sea: '#6B8EA8', hill: '#4E6B66', sun: '#F7E7CE'},
  {title: 'Yellow Crane', sky: '#D9E8EE', sea: '#7FA98F', hill: '#355E4B', sun: '#FFF3B0'},
  {title: 'Spring in Reverse', sky: '#D6D4D0', sea: '#585B56', hill: '#2C2E2B', sun: '#EFECE6'},
  {title: 'Blossom Lake', sky: '#A8D0E6', sea: '#5BC0BE', hill: '#F78888', sun: '#FFE5EC'},
  {title: 'Stillwater', sky: '#DDD9C7', sea: '#6A7152', hill: '#3A402A', sun: '#F4F1DE'},
  {title: 'Narcissus', sky: '#F3B3A6', sea: '#758EB7', hill: '#4A4063', sun: '#FFE5D9'},
  {title: 'Toward the Snow', sky: '#CBD5E1', sea: '#94A3B8', hill: '#334155', sun: '#F8FAFC'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Carousel steps forward at frames 90..138, 195..248, then reverses slightly at 405..455
  const step1 = interpolate(f, [86, 138], [0, 1.15], {...CLAMP, easing: Easing.inOut(Easing.cubic)});
  const step2 = interpolate(f, [192, 246], [0, 2.05], {...CLAMP, easing: Easing.inOut(Easing.cubic)});
  const step3 = interpolate(f, [404, 456], [0, -1.55], {...CLAMP, easing: Easing.inOut(Easing.cubic)});
  const scrollIdx = step1 + step2 + step3;

  const activeIdx = Math.max(0, Math.min(PHOTOS.length - 1, Math.round(scrollIdx + 1)));
  const activePhoto = PHOTOS[activeIdx];

  // Catenary rope y(x) across 0..1920
  const ropeY = (x: number) => {
    const u = (x - 960) / 960; // -1 .. 1
    return 338 - 68 * u * u - u * 18;
  };

  return (
    <AbsoluteFill style={{backgroundColor: '#EDEBE5', overflow: 'hidden', userSelect: 'none'}}>
      {/* Top macOS Menu Bar + Dark Browser Chrome */}
      <div
        style={{
          height: 24,
          background: 'linear-gradient(90deg, #247BA0, #2A6F97)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          color: '#FFFFFF',
          fontSize: 12,
          fontFamily: '-apple-system, sans-serif',
        }}
      >
        <span> &nbsp; Safari &nbsp; File &nbsp; Edit &nbsp; View</span>
        <span>Tue 9:41 AM</span>
      </div>
      <div
        style={{
          height: 46,
          backgroundColor: '#202124',
          display: 'flex',
          alignItems: 'center',
          padding: '0 18px',
          gap: 14,
        }}
      >
        <div style={{display: 'flex', gap: 7}}>
          <span style={{width: 11, height: 11, borderRadius: 6, backgroundColor: '#FF5F56'}} />
          <span style={{width: 11, height: 11, borderRadius: 6, backgroundColor: '#FFBD2E'}} />
          <span style={{width: 11, height: 11, borderRadius: 6, backgroundColor: '#27C93F'}} />
        </div>
        <div
          style={{
            flex: 1,
            maxWidth: 680,
            margin: '0 auto',
            height: 28,
            borderRadius: 14,
            backgroundColor: '#303134',
            color: '#BDC1C6',
            fontSize: 12.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'sans-serif',
          }}
        >
          wanderlust-archive.studio / journal-2026
        </div>
      </div>

      {/* Hanging Clothesline Curve */}
      <svg width={1920} height={1010} viewBox="0 0 1920 1010" style={{position: 'absolute', top: 70, left: 0}}>
        <path
          d={`M -20 ${ropeY(-20).toFixed(1)} Q 960 ${(ropeY(960) + 52).toFixed(1)} 1940 ${ropeY(1940).toFixed(1)}`}
          fill="none"
          stroke="#B5B0A4"
          strokeWidth={2}
        />
      </svg>

      {/* Polaroid Prints Hanging Along the Rope */}
      {PHOTOS.map((ph, idx) => {
        const rel = idx - scrollIdx;
        const cx = 630 + rel * 425;
        if (cx < -320 || cx > 2240) return null;
        const cy = ropeY(cx) + 70;

        // Subtle pendulum swing triggered by scroll velocity
        const vel =
          (f >= 86 && f <= 142 ? -1 : 0) +
          (f >= 192 && f <= 250 ? -1.2 : 0) +
          (f >= 404 && f <= 460 ? 1.1 : 0);
        const swing = vel * 3.8 * Math.sin(f * 0.14 + idx) + ((idx % 3) - 1) * 1.4;

        return (
          <div
            key={ph.title}
            style={{
              position: 'absolute',
              left: cx - 175,
              top: cy,
              width: 350,
              height: 430,
              backgroundColor: '#FAF9F5',
              borderRadius: 3,
              padding: '18px 18px 58px',
              boxSizing: 'border-box',
              boxShadow: '0 22px 42px rgba(45, 42, 36, 0.15)',
              transformOrigin: '175px -6px',
              transform: `rotate(${swing.toFixed(2)}deg)`,
            }}
          >
            {/* Wooden clothespin at top center */}
            <div
              style={{
                position: 'absolute',
                left: 167,
                top: -18,
                width: 16,
                height: 34,
                borderRadius: 3,
                background: 'linear-gradient(180deg, #D9B37C, #B78A52)',
                boxShadow: '0 3px 6px rgba(0,0,0,0.22)',
              }}
            />

            {/* Illustrated Scenic Landscape Photo */}
            <svg width={314} height={348} viewBox="0 0 314 348" style={{display: 'block'}}>
              <rect width={314} height={348} fill={ph.sky} />
              <circle cx={225} cy={88} r={36} fill={ph.sun} opacity={0.85} />
              <path d="M 0 215 Q 95 148 195 198 T 314 182 V 348 H 0 Z" fill={ph.hill} />
              <rect x={0} y={238} width={314} height={110} fill={ph.sea} opacity={0.88} />
              {/* Ripples */}
              <line x1={48} y1={274} x2={164} y2={274} stroke="rgba(255,255,255,0.4)" strokeWidth={2} />
              <line x1={122} y1={304} x2={258} y2={304} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
            </svg>

            <div
              style={{
                marginTop: 18,
                textAlign: 'center',
                fontFamily: 'Georgia, serif',
                fontSize: 15,
                color: '#4A4740',
              }}
            >
              {ph.title}
            </div>
          </div>
        );
      })}

      {/* Editorial Footer Caption & Controls */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 68,
          bottom: 42,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 34,
              fontWeight: 600,
              color: '#1E1D1A',
            }}
          >
            {activePhoto.title}
          </div>
          <div style={{marginTop: 6, fontSize: 13.5, color: '#858178', fontFamily: 'sans-serif'}}>
            Field Notes · 35mm Analog Contact Series — 0{activeIdx + 1} / 0{PHOTOS.length}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 12,
            fontFamily: 'sans-serif',
            fontSize: 13,
            color: '#5C5952',
          }}
        >
          <span style={{padding: '7px 14px', borderRadius: 16, border: '1px solid #D1CEC5'}}>
            ← Prev
          </span>
          <span style={{padding: '7px 14px', borderRadius: 16, border: '1px solid #D1CEC5'}}>
            Next →
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
