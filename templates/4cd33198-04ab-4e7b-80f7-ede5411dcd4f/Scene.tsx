import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

/**
 * "Motion Design. Idol. Package animation for Power couple pack."
 * 720×1280 / 30fps / 78 frames (2.6s)
 *
 * A shower of printed paper cards tumbles through a deep burgundy → coral
 * light field. One card rises from the foreground into focus, revealing the
 * Russian prompt, then tilts away and defocuses as it drifts upward.
 * All visuals are pure React + CSS + inline SVG.
 */

const kf = (f: number, input: number[], output: number[]) =>
  interpolate(f, input, output, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

type Variant = 'blank' | 'ornament' | 'lines' | 'pill' | 'frame';

type CardSpec = {
  x: number;
  y: number; // position at reference frame m=12
  w: number;
  h: number;
  rot: number;
  rotX?: number;
  rotY?: number;
  blur: number;
  opacity?: number;
  rise: number; // px per frame upward
  spin?: number; // deg per frame
  variant: Variant;
  front?: boolean;
};

/** Vintage rose filigree printed on the reverse of some cards. */
const Ornament: React.FC<{frameOnly?: boolean}> = ({frameOnly}) => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 200 200"
    preserveAspectRatio="none"
    style={{position: 'absolute', inset: 0, opacity: frameOnly ? 0.72 : 0.92}}
  >
    <defs>
      <pattern id="lace" width="50" height="50" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#a94d55" strokeWidth="2.4" opacity="0.9">
          <circle cx="25" cy="25" r="15" />
          <circle cx="25" cy="25" r="7" />
          <path d="M25 0 C32 9 32 16 25 25 C18 16 18 9 25 0 Z" />
          <path d="M25 50 C32 41 32 34 25 25 C18 34 18 41 25 50 Z" />
          <path d="M0 25 C9 18 16 18 25 25 C16 32 9 32 0 25 Z" />
          <path d="M50 25 C41 18 34 18 25 25 C34 32 41 32 50 25 Z" />
          <circle cx="0" cy="0" r="4" />
          <circle cx="50" cy="0" r="4" />
          <circle cx="0" cy="50" r="4" />
          <circle cx="50" cy="50" r="4" />
        </g>
        <g fill="#b45e64" opacity="0.62">
          <circle cx="25" cy="25" r="4" />
          <circle cx="0" cy="0" r="3" />
          <circle cx="50" cy="50" r="3" />
        </g>
      </pattern>
    </defs>
    <rect x="8" y="8" width="184" height="184" rx="8" fill="none" stroke="#a94d55" strokeWidth="3.5" />
    <rect x="14" y="14" width="172" height="172" rx="6" fill="none" stroke="#b45e64" strokeWidth="1.6" strokeDasharray="3 4" />
    {!frameOnly ? <rect x="18" y="18" width="164" height="164" fill="url(#lace)" opacity="0.85" /> : null}
    <g fill="none" stroke="#a94d55" strokeWidth="2.4" opacity="0.85">
      <path d="M18 100 Q100 72 182 100 Q100 128 18 100 Z" />
      <circle cx="100" cy="100" r="18" />
      <circle cx="100" cy="100" r="9" />
    </g>
  </svg>
);

const PrintLines: React.FC<{variant: 'lines' | 'pill'}> = ({variant}) => (
  <svg width="100%" height="100%" viewBox="0 0 160 200" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
    {variant === 'pill' ? (
      <g opacity="0.32">
        <rect x="52" y="76" width="56" height="48" rx="26" fill="none" stroke="#85807e" strokeWidth="7" />
        <rect x="62" y="86" width="36" height="28" rx="14" fill="#a49f9d" opacity="0.35" />
      </g>
    ) : (
      <g fill="#8e8987" opacity="0.38">
        <rect x="34" y="62" width="92" height="4" rx="2" />
        <rect x="28" y="78" width="104" height="4" rx="2" />
        <rect x="40" y="94" width="80" height="4" rx="2" />
        <rect x="30" y="110" width="100" height="4" rx="2" />
        <rect x="46" y="126" width="68" height="4" rx="2" />
      </g>
    )}
  </svg>
);

const FloatCard: React.FC<{spec: CardSpec; frame: number}> = ({spec, frame}) => {
  const y = spec.y - spec.rise * (frame - 12);
  const rot = spec.rot + (spec.spin ?? 0) * (frame - 12);
  return (
    <div
      style={{
        position: 'absolute',
        left: spec.x,
        top: y,
        width: spec.w,
        height: spec.h,
        transform: `translate(-50%, -50%) perspective(760px) rotateX(${spec.rotX ?? 0}deg) rotateY(${spec.rotY ?? 0}deg) rotateZ(${rot}deg)`,
        filter: `blur(${Math.max(1, spec.blur + (spec.variant === 'ornament' ? -0.8 : 0.4))}px)`,
        opacity: spec.opacity ?? 0.9,
        borderRadius: 10,
        background: 'linear-gradient(125deg, #f4f2f0 0%, #e4e0de 48%, #bcb6b4 100%)',
        boxShadow: '0 10px 34px rgba(40, 0, 8, 0.28), inset 0 0 0 1px rgba(255,255,255,0.32)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(178, 58, 62, 0.035)',
          pointerEvents: 'none',
        }}
      />
      {spec.variant === 'ornament' ? <Ornament /> : null}
      {spec.variant === 'frame' ? <Ornament frameOnly /> : null}
      {spec.variant === 'lines' || spec.variant === 'pill' ? <PrintLines variant={spec.variant} /> : null}
      {spec.variant === 'blank' ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(160deg, rgba(255,255,255,0.42), transparent 60%)',
          }}
        />
      ) : null}
    </div>
  );
};

/** Hand-composed key cards matching the reference's silhouette + depth. */
const KEY_CARDS: CardSpec[] = [
  // Upper region
  {x: 250, y: 155, w: 190, h: 210, rot: -38, rotY: -18, blur: 5, rise: 5.6, spin: 0.08, variant: 'blank'},
  {x: 575, y: 95, w: 310, h: 125, rot: 27, rotY: 24, blur: 4, rise: 6.1, spin: 0.05, variant: 'ornament'},
  {x: 45, y: 255, w: 95, h: 120, rot: -2, blur: 7, rise: 5.8, variant: 'lines'},
  {x: 620, y: 275, w: 135, h: 165, rot: 8, rotY: -12, blur: 6, rise: 5.5, variant: 'blank'},
  {x: 290, y: 405, w: 125, h: 155, rot: -6, blur: 7.5, rise: 5.4, spin: 0.06, variant: 'blank'},
  {x: 285, y: 545, w: 180, h: 180, rot: 44, blur: 6, rise: 5.2, spin: -0.07, variant: 'ornament'},
  {x: 690, y: 560, w: 150, h: 180, rot: 34, blur: 8, rise: 5.1, variant: 'blank'},
  {x: 55, y: 780, w: 170, h: 46, rot: -18, blur: 8, rise: 6.4, variant: 'blank'},
  {x: 560, y: 650, w: 130, h: 130, rot: 42, blur: 9, rise: 5.7, variant: 'ornament'},
  {x: 665, y: 405, w: 130, h: 85, rot: -28, blur: 8, rise: 5.9, variant: 'blank'},
  {x: 685, y: 805, w: 145, h: 110, rot: -12, blur: 9, rise: 5.4, variant: 'frame'},
  // Lower region
  {x: 295, y: 995, w: 150, h: 135, rot: 0, blur: 8, rise: 5.5, variant: 'pill'},
  {x: 650, y: 960, w: 120, h: 90, rot: 38, blur: 9.5, rise: 6.5, variant: 'ornament'},
  {x: 105, y: 1135, w: 220, h: 265, rot: -32, blur: 8.5, rise: 6.0, spin: 0.04, variant: 'pill'},
  {x: 430, y: 1245, w: 215, h: 255, rot: -35, blur: 6, rise: 5.8, spin: 0.05, variant: 'lines'},
  {x: 575, y: 1155, w: 165, h: 195, rot: 17, blur: 8, rise: 6.0, variant: 'pill'},
  {x: 685, y: 1185, w: 150, h: 200, rot: -12, blur: 7, rise: 5.6, variant: 'ornament'},
  {x: 175, y: 1195, w: 165, h: 90, rot: 22, blur: 9, rise: 6.3, variant: 'frame'},
  {x: 55, y: 1230, w: 110, h: 70, rot: -28, blur: 10, rise: 6.8, variant: 'blank'},
  {x: 360, y: 1400, w: 220, h: 140, rot: 4, blur: 10, rise: 6.2, variant: 'blank'},
];

/** Deterministic filler for the continuous card shower. */
const FILLER: CardSpec[] = Array.from({length: 10}, (_, i) => {
  const s = Math.sin(i * 127.1 + 31.7) * 43758.5453;
  const r = s - Math.floor(s);
  const s2 = Math.sin(i * 269.5 + 18.3) * 28461.1234;
  const r2 = s2 - Math.floor(s2);
  const s3 = Math.sin(i * 419.2 + 7.9) * 19374.9876;
  const r3 = s3 - Math.floor(s3);
  const variants: Variant[] = ['blank', 'blank', 'blank', 'lines', 'pill'];
  return {
    x: -60 + r * 840,
    y: -140 + r2 * 1580,
    w: 105 + r3 * 110,
    h: 115 + r * 135,
    rot: -65 + r2 * 130,
    rotY: (r3 - 0.5) * 55,
    blur: 4 + r * 9,
    opacity: 0.65 + r2 * 0.3,
    rise: 4.4 + r3 * 3.0,
    spin: (r - 0.5) * 0.16,
    variant: variants[i % variants.length],
  };
});

const BACK_CARDS = [...KEY_CARDS, ...FILLER].sort((a, b) => a.blur - b.blur);

/** Foreground, heavily defocused cards that sweep past the lens at the start. */
const FRONT_CARDS: CardSpec[] = [
  {x: 355, y: 280, w: 430, h: 570, rot: 8, rotY: -10, blur: 24, opacity: 0.78, rise: 44, spin: 0.35, variant: 'blank', front: true},
  {x: 120, y: 1240, w: 300, h: 360, rot: -28, blur: 18, opacity: 0.5, rise: 26, spin: -0.2, variant: 'blank', front: true},
];

export const COMPOSITION = {fps: 30, durationInFrames: 78, width: 720, height: 1280};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Brief rack-focus at the opening, and a gentle defocus at the end.
  const focusIn = kf(f, [0, 1, 2, 3], [21, 9, 3, 0]);
  const focusOut = kf(f, [68, 78], [0, 2.5]);
  const globalBlur = focusIn + focusOut;

  // Main card trajectory: rises from bottom, wobbles upright, then tilts CCW
  // while growing and finally drifting off the top of the frame.
  const cx = kf(f, [0, 6, 12, 30, 48, 66, 72, 78], [350, 320, 330, 340, 355, 375, 382, 388]);
  const cy = kf(f, [0, 6, 12, 30, 48, 66, 72, 78], [1100, 930, 790, 665, 575, 475, 380, 240]);
  const rotZ = kf(f, [0, 6, 12, 30, 48, 66, 72, 78], [6, 4.5, 5, -5, -14, -22, -25.5, -27]);
  const rotY = kf(f, [0, 12, 30, 55, 78], [-9, -6, -4, -3, -2]);
  const rotX = kf(f, [0, 12, 30, 55, 78], [6, 4, 2, 1, 0]);
  const scale = kf(f, [0, 12, 30, 48, 66, 78], [0.97, 1, 1.04, 1.13, 1.22, 1.3]);
  const cardBlur = kf(f, [0, 3, 6, 10, 62, 72, 78], [8, 3.5, 1.2, 0, 0, 1.8, 6.5]);
  const textScaleX = kf(f, [0, 4, 8, 12], [0.42, 0.66, 0.92, 1]);
  const textBlur = kf(f, [0, 4, 8, 12], [2, 1.5, 0.8, 0]) + kf(f, [70, 78], [0, 3.2]);
  const lateSmear = kf(f, [68, 72, 78], [0, 0.12, 0.42]);
  const smear = Math.max(kf(f, [0, 4, 8, 12], [1, 0.6, 0.16, 0]), lateSmear);
  const textScale = 1 - lateSmear * 0.5;
  const textMask =
    smear > 0.02
      ? `repeating-linear-gradient(90deg, #000 0 1.4px, rgba(0,0,0,${(1 - smear * 0.78).toFixed(2)}) 1.4px 3px)`
      : undefined;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#320007',
        overflow: 'hidden',
        filter: globalBlur > 0.05 ? `blur(${globalBlur}px)` : undefined,
        fontFamily: '"Helvetica Neue", Arial, "Liberation Sans", sans-serif',
      }}
    >
      {/* Burgundy → coral light field */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, #2c0006 0%, #440310 20%, #6e1621 37%, #ad4449 57%, #db706b 78%, #bc5053 92%, #862f36 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            `radial-gradient(ellipse 84% 42% at 50% ${79 - f * 0.08}%, rgba(244, 132, 124, 0.72) 0%, rgba(228, 102, 96, 0.3) 56%, transparent 86%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 100% 65% at 50% 48%, transparent 42%, rgba(32, 0, 6, 0.42) 100%)',
        }}
      />

      {/* Background card shower */}
      {BACK_CARDS.map((spec, i) => (
        <FloatCard key={`b-${i}`} spec={spec} frame={f} />
      ))}

      {/* Hero card */}
      <div
        style={{
          position: 'absolute',
          left: cx,
          top: cy,
          width: 490,
          height: 410,
          transform: `translate(-50%, -50%) perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
          filter: cardBlur > 0.05 ? `blur(${cardBlur}px)` : undefined,
          borderRadius: 14,
          background:
            'linear-gradient(102deg, #e7e5e3 0%, #d9d6d4 38%, #c2bcb9 70%, #a49d9a 100%)',
          boxShadow:
            '0 26px 66px rgba(38, 0, 8, 0.42), 0 4px 18px rgba(38, 0, 8, 0.22), inset 0 1px 1px rgba(255,255,255,0.55)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Soft directional paper sheen */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 75% 70% at 22% 30%, rgba(255,255,255,0.34), transparent 72%)',
            pointerEvents: 'none',
          }}
        />

        {/* Corner index marks */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            right: 28,
            fontSize: 23,
            fontWeight: 500,
            lineHeight: 1,
            color: 'rgba(108, 100, 98, 0.72)',
            transform: 'rotate(-4deg)',
          }}
        >
          1
        </div>
        <svg
          width="18"
          height="24"
          viewBox="0 0 18 24"
          style={{position: 'absolute', bottom: 20, left: 22, opacity: 0.55, transform: 'rotate(-8deg)'}}
        >
          <path d="M11 2 L11 21 M6 6 L11 2" fill="none" stroke="#807876" strokeWidth="2.2" strokeLinecap="round" />
        </svg>

        {/* Prompt text */}
        <div
          style={{
            transform: `scaleX(${textScaleX * textScale})`,
            filter: textBlur > 0.05 ? `blur(${textBlur}px)` : undefined,
            WebkitMaskImage: textMask,
            maskImage: textMask,
            textAlign: 'center',
            color: '#4d0712',
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1.18,
            letterSpacing: -0.4,
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}
        >
          <div>Опиши момент,</div>
          <div>когда ты понял(а),</div>
          <div>что влюблен(а)</div>
        </div>
      </div>

      {/* Near-lens defocused cards passing in front */}
      {FRONT_CARDS.map((spec, i) => {
        const y = spec.y - spec.rise * f;
        const rot = spec.rot + (spec.spin ?? 0) * f;
        return (
          <div
            key={`f-${i}`}
            style={{
              position: 'absolute',
              left: spec.x,
              top: y,
              width: spec.w,
              height: spec.h,
              transform: `translate(-50%, -50%) perspective(700px) rotateY(${spec.rotY ?? 0}deg) rotateZ(${rot}deg)`,
              filter: `blur(${spec.blur}px)`,
              opacity: spec.opacity,
              borderRadius: 14,
              background: 'linear-gradient(125deg, #f0d6d4 0%, #dfc5c3 60%, #c2aaaa 100%)',
              pointerEvents: 'none',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
