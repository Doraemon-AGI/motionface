import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 黑金突入 · 动态标题模板
 * 1920×1080 / 30fps / 487 frames (16.2s)
 *
 * Tactical dark-obsidian & gold arcade HUD opener (#080807):
 * Top-left pixel hearts & "Part.01", bold warm-white title "重新定义随身影像"
 * underlined by gold telemetry segments & "[ READY TO DROP ]", paired with
 * retro wireframe arcade console cards, blinking "PRESS START", and a precision
 * rotating golden target reticle on the right.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const GOLD = '#DFB343';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Two punchy 243-frame HUD cycles inside 487 frames
  const cf = f % 244;

  const hudIn = interpolate(cf, [6, 36, 212, 236], [0, 1, 1, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const titleSnap = interpolate(cf, [18, 44], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const reticleRot = f * 0.65;
  const blink = Math.floor(f / 12) % 2 === 0 ? 1 : 0.28;

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 46% 48%, #16140D 0%, #0A0A08 58%, #040404 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#F5EFE0',
      }}
    >
      <AbsoluteFill style={{opacity: hudIn}}>
        {/* Gold Wireframe HUD Frame, Console Cards & Rotating Reticle SVG */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          {/* Stepped Tactical Perimeter Lines */}
          <g stroke={GOLD} strokeWidth={2} fill="none" opacity={0.65}>
            <path d="M 110 88 L 1060 88 L 1120 148 L 1460 148 L 1510 198 L 1820 198" />
            <path d="M 110 990 L 820 990 L 860 950 L 1820 950" />
            <path d="M 110 88 L 110 990" opacity={0.35} />
            <path d="M 1820 198 L 1820 950" opacity={0.35} />
          </g>

          {/* Left Retro Arcade Deck Wireframe */}
          <g transform="translate(295, 675)" stroke={GOLD} strokeWidth={2.5} fill="rgba(223, 179, 67, 0.05)">
            <rect x={0} y={0} width={380} height={220} rx={12} />
            <rect x={14} y={14} width={352} height={138} rx={6} fill="rgba(18, 16, 10, 0.8)" />
            {/* Joystick / cartridge badge */}
            <rect x={126} y={-24} width={128} height={28} rx={4} fill="#18150C" />
            <text x={190} y={-5} textAnchor="middle" fill={GOLD} fontFamily={MONO} fontSize={14} fontWeight={700} stroke="none">
              GAME ON
            </text>
            {/* Controls row */}
            <circle cx={68} cy={184} r={16} />
            <circle cx={112} cy={184} r={10} fill={GOLD} stroke="none" />
            <circle cx={274} cy={184} r={12} />
            <circle cx={312} cy={184} r={12} />
            <circle cx={346} cy={184} r={12} />
            {/* Red indicator LED */}
            <circle cx={104} cy={46} r={7} fill="#EF4444" stroke="none" />
          </g>

          {/* Right Handheld Console Wireframe */}
          <g transform="translate(1165, 645)" stroke={GOLD} strokeWidth={2.5} fill="rgba(223, 179, 67, 0.05)">
            <rect x={0} y={0} width={320} height={246} rx={16} />
            <rect x={22} y={24} width={276} height={144} rx={8} fill="#14120B" />
            {/* Mini mountain vector on screen */}
            <polygon points="48,144 106,82 152,144" fill="rgba(223, 179, 67, 0.3)" stroke={GOLD} strokeWidth={1.5} />
            <circle cx={210} cy={72} r={16} fill={GOLD} stroke="none" opacity={0.85} />
            {/* D-pad & A/B buttons */}
            <rect x={44} y={196} width={38} height={12} rx={2} fill={GOLD} stroke="none" />
            <rect x={57} y={183} width={12} height={38} rx={2} fill={GOLD} stroke="none" />
            <circle cx={236} cy={208} r={10} />
            <circle cx={268} cy={196} r={10} fill={GOLD} stroke="none" />
          </g>

          {/* Right Precision Rotating Golden Reticle Target */}
          <g transform="translate(1545, 486)">
            <circle r={206} fill="none" stroke={GOLD} strokeWidth={2.2} opacity={0.78} />
            <circle
              r={164}
              fill="none"
              stroke={GOLD}
              strokeWidth={1.8}
              strokeDasharray="48 22 14 22"
              transform={`rotate(${reticleRot.toFixed(1)})`}
            />
            <polygon
              points="0,-108 98,-36 62,88 -62,88 -98,-36"
              fill="none"
              stroke={GOLD}
              strokeWidth={2.5}
              transform={`rotate(${(-reticleRot * 0.7).toFixed(1)})`}
            />
            <rect
              x={-26}
              y={-26}
              width={52}
              height={52}
              fill={GOLD}
              opacity={0.85}
              transform={`rotate(${(reticleRot * 1.4).toFixed(1)})`}
            />
          </g>
        </svg>

        {/* Top-Left 3 Pixel Hearts & "Part.01" */}
        <div style={{position: 'absolute', left: 152, top: 120}}>
          <div style={{display: 'flex', gap: 12, marginBottom: 14}}>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{fontSize: 30, color: '#EF4444', textShadow: '0 0 12px rgba(239,68,68,0.65)'}}>
                ♥
              </span>
            ))}
          </div>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: GOLD, letterSpacing: 2}}>
            Part.01
          </div>
        </div>

        {/* Main Bold Title Block */}
        <div
          style={{
            position: 'absolute',
            left: 152,
            top: 325,
            opacity: titleSnap,
            transform: `translateX(${((1 - titleSnap) * -60).toFixed(1)}px)`,
          }}
        >
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              letterSpacing: 6,
              color: '#FAF4E6',
              textShadow: '0 0 28px rgba(223, 179, 67, 0.35)',
            }}
          >
            重新定义随身影像
          </div>

          {/* Segmented Golden Gauge Bar */}
          <div style={{display: 'flex', gap: 10, marginTop: 22}}>
            {Array.from({length: 12}, (_, i) => (
              <div
                key={i}
                style={{
                  width: 32,
                  height: 10,
                  borderRadius: 2,
                  backgroundColor: i < 9 ? GOLD : 'rgba(223, 179, 67, 0.25)',
                }}
              />
            ))}
          </div>

          <div
            style={{
              fontFamily: MONO,
              fontSize: 22,
              letterSpacing: 6,
              color: GOLD,
              marginTop: 18,
            }}
          >
            [ READY TO DROP ]
          </div>
        </div>

        {/* Blinking Arcade Prompt "PRESS START" */}
        <div
          style={{
            position: 'absolute',
            left: 785,
            top: 765,
            fontFamily: MONO,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 5,
            color: GOLD,
            opacity: blink,
          }}
        >
          PRESS START
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
