import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Cozy Coffee · Remotion 复刻
 * 720×1280 / 25fps / 286 frames (11.4s)
 *
 * Crisp pure-white flat vector storytelling on iconic Starbucks forest green (#005B32):
 * Act 1 (0..92): Seed drops & sprouts into a flourishing coffee branch; a hand reaches in to pick cherries.
 * Act 2 (92..182): Cherries drop into a hemispherical roasting wok over dancing flames, popping roasted beans.
 * Act 3 (182..286): Espresso group-head brews into a mug, transitioning into an iconic white siren coffee mug.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const GREEN = '#005B32';
const WHITE = '#FFFFFF';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // ACT 1: Seed -> Sprout -> Coffee Plant -> Hand Pick (0..94)
  const act1Op = interpolate(f, [84, 96], [1, 0], CLAMP);
  const stemGrow = interpolate(f, [8, 42], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const leafGrow = interpolate(f, [24, 54], [0, 1], {...CLAMP, easing: Easing.out(Easing.back(1.3))});
  const cherryGrow = interpolate(f, [42, 62], [0, 1], {...CLAMP, easing: Easing.out(Easing.back(1.6))});
  const handSlide = interpolate(f, [58, 76, 86], [260, 0, 220], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const pickedShift = interpolate(f, [74, 86], [0, 1], CLAMP);

  // ACT 2: Roasting Pan & Fire & Jumping Beans (92..184)
  const act2Op =
    interpolate(f, [90, 98], [0, 1], CLAMP) * interpolate(f, [176, 186], [1, 0], CLAMP);
  const dropY = interpolate(f, [94, 114], [260, 620], {...CLAMP, easing: Easing.in(Easing.quad)});
  const dropOp = interpolate(f, [94, 100, 113, 116], [0, 1, 1, 0], CLAMP);
  const roastHeat = interpolate(f, [114, 128, 162, 176], [0, 1, 1, 0], CLAMP);
  const panTilt = roastHeat * Math.sin((f - 114) * 0.55) * 4.5;
  const flameScale = roastHeat * (0.85 + Math.sin(f * 0.9) * 0.18);

  // ACT 3: Espresso Machine -> Siren Mug (182..286)
  const machineOp =
    interpolate(f, [182, 192], [0, 1], CLAMP) * interpolate(f, [224, 234], [1, 0], CLAMP);
  const brewFlow = interpolate(f, [196, 222], [0, 1], CLAMP);
  const mugEnter = spring({
    frame: Math.max(0, f - 228),
    fps,
    config: {damping: 13, stiffness: 130},
  });
  const mugSlideX = interpolate(f, [228, 248], [60, 0], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const ribbonPop = spring({
    frame: Math.max(0, f - 254),
    fps,
    config: {damping: 12, stiffness: 150},
  });

  return (
    <AbsoluteFill style={{backgroundColor: GREEN, overflow: 'hidden'}}>
      <svg width={720} height={1280} viewBox="0 0 720 1280">
        {/* ================= ACT 1: SPROUT & HARVEST ================= */}
        {act1Op > 0.01 && (
          <g opacity={act1Op}>
            {/* Seed / pot mound at bottom during first frames */}
            {f < 36 && (
              <g opacity={interpolate(f, [22, 34], [1, 0], CLAMP)}>
                <path
                  d="M 275 960 C 275 918, 445 918, 445 960 L 420 980 L 300 980 Z"
                  fill={WHITE}
                />
                <ellipse cx={360} cy={952} rx={36} ry={16} fill={GREEN} />
              </g>
            )}

            {/* Main organic coffee stem */}
            <path
              d="M 356 910 Q 344 720 364 530 Q 380 360 356 170"
              fill="none"
              stroke={WHITE}
              strokeWidth={5.5}
              strokeLinecap="round"
              strokeDasharray={760}
              strokeDashoffset={760 * (1 - stemGrow)}
            />

            {/* Coffee leaves pairs */}
            {[
              {x: 356, y: 240, dir: 1, rot: -26, s: 1.05},
              {x: 358, y: 310, dir: -1, rot: 22, s: 0.95},
              {x: 364, y: 420, dir: 1, rot: -18, s: 1.15},
              {x: 355, y: 505, dir: -1, rot: 16, s: 1.1},
              {x: 355, y: 615, dir: 1, rot: -22, s: 1.05},
              {x: 352, y: 690, dir: -1, rot: 20, s: 1.2},
              {x: 353, y: 785, dir: -1, rot: 18, s: 1.15},
            ].map((lf, i) => {
              const sc = Math.max(0, Math.min(1, leafGrow * 1.4 - i * 0.08)) * lf.s;
              return (
                <g
                  key={i}
                  transform={`translate(${lf.x}, ${lf.y}) scale(${lf.dir * sc}, ${sc}) rotate(${lf.rot})`}
                >
                  <path
                    d="M 0 0 C 48 -38, 128 -36, 178 -4 C 128 36, 48 34, 0 0 Z"
                    fill={WHITE}
                  />
                  <path d="M 8 0 L 146 -2" stroke={GREEN} strokeWidth={2.2} />
                </g>
              );
            })}

            {/* Coffee cherry clusters */}
            {[
              {cx: 358, cy: 468, picked: true},
              {cx: 352, cy: 658, picked: false},
            ].map((cluster, ci) => {
              const shiftX = cluster.picked ? pickedShift * 180 : 0;
              const shiftY = cluster.picked ? -pickedShift * 26 : 0;
              return (
                <g
                  key={ci}
                  transform={`translate(${cluster.cx + shiftX}, ${cluster.cy + shiftY}) scale(${cherryGrow})`}
                >
                  {[
                    [-26, -16],
                    [22, -20],
                    [0, 0],
                    [-24, 20],
                    [24, 18],
                    [0, -28],
                  ].map(([dx, dy], k) => (
                    <g key={k} transform={`translate(${dx}, ${dy})`}>
                      <circle r={17} fill={WHITE} stroke={GREEN} strokeWidth={4} />
                      <circle cx={4} cy={-4} r={3.5} fill={GREEN} />
                    </g>
                  ))}
                </g>
              );
            })}

            {/* Picking hand entering from right */}
            {f >= 56 && (
              <g transform={`translate(${410 + handSlide}, 418)`}>
                <path
                  d="M 18 14 C -26 4, -52 16, -64 38 C -42 46, -16 40, 2 34 L -50 56 C -58 68, -42 82, -22 76 L 14 66 L -32 88 C -36 100, -18 108, 0 98 L 46 84 L 185 84 L 185 16 L 68 12 Z"
                  fill={WHITE}
                  stroke={GREEN}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              </g>
            )}
          </g>
        )}

        {/* ================= ACT 2: ROASTING WOK & BEANS ================= */}
        {act2Op > 0.01 && (
          <g opacity={act2Op}>
            {/* Falling initial berry */}
            {dropOp > 0.01 && (
              <g transform={`translate(360, ${dropY})`} opacity={dropOp}>
                <circle r={24} fill={WHITE} />
                <circle r={10} fill={GREEN} />
              </g>
            )}

            {/* Jumping roasted coffee beans */}
            {roastHeat > 0.05 &&
              [
                {ox: -48, phase: 0.0, amp: 145},
                {ox: 14, phase: 1.7, amp: 175},
                {ox: 58, phase: 3.2, amp: 130},
              ].map((b, i) => {
                const cycle = ((f - 114) * 0.14 + b.phase) % Math.PI;
                const jumpY = 585 - Math.sin(cycle) * b.amp * roastHeat;
                const rot = (f * 8 + i * 75) % 360;
                return (
                  <g
                    key={i}
                    transform={`translate(${360 + b.ox}, ${jumpY}) rotate(${rot})`}
                    opacity={roastHeat}
                  >
                    <ellipse rx={18} ry={28} fill={WHITE} />
                    <path
                      d="M -2 -24 Q 8 0 -2 24"
                      fill="none"
                      stroke={GREEN}
                      strokeWidth={4.5}
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}

            {/* Hemispherical roasting bowl */}
            <g transform={`rotate(${panTilt.toFixed(2)} 360 640)`}>
              {/* Inside beans bed */}
              {roastHeat > 0.05 && (
                <g opacity={roastHeat}>
                  {[-120, -76, -34, 10, 52, 94, 128].map((bx, i) => (
                    <ellipse
                      key={i}
                      cx={360 + bx}
                      cy={642 + Math.sin(f * 0.8 + i) * 6}
                      rx={22}
                      ry={13}
                      fill={WHITE}
                      stroke={GREEN}
                      strokeWidth={4}
                    />
                  ))}
                  <ellipse
                    cx={360}
                    cy={646}
                    rx={174}
                    ry={30}
                    fill="none"
                    stroke={WHITE}
                    strokeWidth={6}
                  />
                </g>
              )}

              {/* Solid white bowl body */}
              <path d="M 180 646 A 180 180 0 0 0 540 646 Z" fill={WHITE} />
            </g>

            {/* Roasting flame underneath */}
            {flameScale > 0.05 && (
              <g transform={`translate(360, 865) scale(${flameScale.toFixed(3)})`}>
                <path
                  d="M 0 -54 C 34 -18, 48 16, 26 48 C 12 34, 6 24, 0 18 C -8 28, -16 38, -28 48 C -46 16, -32 -20, 0 -54 Z"
                  fill={WHITE}
                />
              </g>
            )}
          </g>
        )}

        {/* ================= ACT 3: ESPRESSO BREW & SIREN MUG ================= */}
        {machineOp > 0.01 && (
          <g opacity={machineOp}>
            {/* Espresso dome group-head */}
            <path d="M 118 598 A 242 228 0 0 1 602 598 Z" fill={WHITE} />
            {/* Portafilter handle */}
            <rect x={82} y={626} width={158} height={24} rx={12} fill={WHITE} />
            {/* Brew nozzle block */}
            <rect x={232} y={602} width={256} height={58} rx={10} fill={WHITE} />
            <rect x={306} y={660} width={108} height={44} rx={8} fill={WHITE} />

            {/* Pouring espresso stream */}
            <rect
              x={350}
              y={704}
              width={20}
              height={108 * brewFlow}
              rx={8}
              fill={WHITE}
            />

            {/* Cup receiving coffee */}
            <path d="M 224 792 L 496 792 L 466 1010 L 254 1010 Z" fill={WHITE} />
            <path
              d="M 226 838 L 176 838 C 154 838, 154 956, 176 956 L 244 956"
              fill="none"
              stroke={WHITE}
              strokeWidth={24}
              strokeLinejoin="round"
            />
            {/* Drip tray */}
            <rect x={160} y={1026} width={400} height={24} rx={8} fill={WHITE} />
            <rect x={182} y={1050} width={34} height={26} fill={WHITE} />
            <rect x={504} y={1050} width={34} height={26} fill={WHITE} />
          </g>
        )}

        {/* Final Iconic Starbucks Siren Mug */}
        {f >= 226 && (
          <g
            transform={`translate(${(360 + mugSlideX).toFixed(1)}, 690) scale(${(0.76 + mugEnter * 0.24).toFixed(3)})`}
            opacity={interpolate(f, [226, 236], [0, 1], CLAMP)}
          >
            {/* Mug handle on right */}
            <path
              d="M 110 -82 L 166 -82 C 194 -82, 194 74, 166 74 L 100 74"
              fill="none"
              stroke={WHITE}
              strokeWidth={28}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Mug silhouette */}
            <path
              d="M -134 -124 L 134 -124 L 108 118 C 106 134, 92 142, 74 142 L -74 142 C -92 142, -106 134, -108 118 Z"
              fill={WHITE}
            />

            {/* Stylized Starbucks Siren Medallion */}
            <g transform="translate(0, 8)">
              <circle r={74} fill={GREEN} />
              <circle r={66} fill="none" stroke={WHITE} strokeWidth={3.5} />
              {/* Crown + 5-point star */}
              <polygon
                points="0,-54 4,-43 15,-43 6,-36 9,-26 0,-32 -9,-26 -6,-36 -15,-43 -4,-43"
                fill={WHITE}
              />
              <path
                d="M -30 -32 L -18 -44 L 0 -30 L 18 -44 L 30 -32 L 24 -18 L -24 -18 Z"
                fill={WHITE}
              />
              {/* Face & flowing symmetrical hair waves */}
              <ellipse cx={0} cy={-2} rx={15} ry={19} fill={WHITE} />
              <circle cx={-5} cy={-4} r={2} fill={GREEN} />
              <circle cx={5} cy={-4} r={2} fill={GREEN} />
              <path d="M -5 5 Q 0 10 5 5" fill="none" stroke={GREEN} strokeWidth={2} />
              {/* Wavy hair & twin tails */}
              {[-1, 1].map((side) => (
                <g key={side} transform={`scale(${side}, 1)`}>
                  <path
                    d="M 16 -20 C 34 -16, 46 2, 42 26 C 38 42, 26 54, 10 58"
                    fill="none"
                    stroke={WHITE}
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  <path
                    d="M 24 -8 C 44 0, 56 18, 48 42"
                    fill="none"
                    stroke={WHITE}
                    strokeWidth={5.5}
                    strokeLinecap="round"
                  />
                  <path
                    d="M 48 6 C 58 -4, 62 12, 54 24"
                    fill="none"
                    stroke={WHITE}
                    strokeWidth={5}
                    strokeLinecap="round"
                  />
                </g>
              ))}
              {/* Torso chevron */}
              <path d="M -18 24 Q 0 42 18 24 L 12 58 L -12 58 Z" fill={WHITE} />
            </g>

            {/* Finishing playful pop badge near handle */}
            {f >= 254 && (
              <g
                transform={`translate(166, 0) scale(${ribbonPop.toFixed(3)})`}
                opacity={ribbonPop}
              >
                <rect x={-18} y={-44} width={52} height={88} rx={12} fill={WHITE} stroke={GREEN} strokeWidth={6} />
                <line x1={-4} y1={-16} x2={20} y2={-16} stroke={GREEN} strokeWidth={6} strokeLinecap="round" />
                <line x1={-4} y1={4} x2={20} y2={4} stroke={GREEN} strokeWidth={6} strokeLinecap="round" />
                <line x1={-4} y1={24} x2={14} y2={24} stroke={GREEN} strokeWidth={6} strokeLinecap="round" />
              </g>
            )}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
