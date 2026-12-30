import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Video editing · 黑白拼贴叙事 · Remotion 复刻
 * 720×1280 / 30fps / 429 frames (14.3s)
 *
 * Tactile monochrome paper-collage motion graphics (#ECECEC textured backdrop):
 * 1 (0..82): "STOP introducing yourself" puzzle tiles split apart into "START INTRODUCING"
 *   revealing an engraved monochrome human brain.
 * 2 (82..172): Diagonal rule line & floating eyeball ("viewers") snap upright into
 *   "viewers STAY FOR CURIOSITY — N [EYE] T".
 * 3 (172..276): Vintage halftone portrait assembled from interlocking puzzle pieces
 *   ("Start with a") zooming into dramatic profile split with "CONFLICT UNEXPECTED".
 * 4 (276..364): Four-pointed black star transition into "Then" + Rubik's-cube-head figure
 *   followed by cinematic widescreen eyes & bold italic "STORYTELLING".
 * 5 (364..429): Crisp dramatic monochrome blackout close.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const SERIF = '"Georgia", "Times New Roman", serif';

const Eyeball: React.FC<{size?: number; lookX?: number}> = ({size = 210, lookX = 0}) => (
  <svg width={size} height={size} viewBox="-110 -110 220 220" style={{filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.35))'}}>
    <defs>
      <radialGradient id="sclera" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="68%" stopColor="#D1D1D1" />
        <stop offset="100%" stopColor="#7C7C7C" />
      </radialGradient>
      <radialGradient id="iris" cx="45%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#1A1A1A" />
        <stop offset="52%" stopColor="#5C5C5C" />
        <stop offset="84%" stopColor="#262626" />
        <stop offset="100%" stopColor="#0E0E0E" />
      </radialGradient>
    </defs>
    <circle r={100} fill="url(#sclera)" stroke="#222" strokeWidth={2} />
    <g transform={`translate(${lookX}, 0)`}>
      <circle r={44} fill="url(#iris)" />
      {Array.from({length: 18}, (_, i) => {
        const a = (i * 20 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 18}
            y1={Math.sin(a) * 18}
            x2={Math.cos(a) * 40}
            y2={Math.sin(a) * 40}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={1.6}
          />
        );
      })}
      <circle r={19} fill="#080808" />
      <circle cx={-12} cy={-14} r={7} fill="#FFFFFF" opacity={0.92} />
      <circle cx={9} cy={10} r={3} fill="#FFFFFF" opacity={0.55} />
    </g>
  </svg>
);

const BrainIllustration: React.FC<{scale: number}> = ({scale}) => (
  <svg
    width={290}
    height={220}
    viewBox="-145 -110 290 220"
    style={{
      transform: `scale(${scale.toFixed(3)})`,
      filter: 'drop-shadow(0 14px 20px rgba(0,0,0,0.28))',
    }}
  >
    <defs>
      <radialGradient id="brainShade" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#F5F5F5" />
        <stop offset="65%" stopColor="#B8B8B8" />
        <stop offset="100%" stopColor="#666666" />
      </radialGradient>
    </defs>
    <path
      d="M -112 10 C -124 -42, -88 -88, -30 -92 C 18 -96, 78 -86, 108 -44 C 132 -12, 124 44, 82 64 C 54 78, 34 86, 20 92 C 8 70, -18 52, -52 56 C -88 60, -104 42, -112 10 Z"
      fill="url(#brainShade)"
      stroke="#1A1A1A"
      strokeWidth={3.5}
    />
    {/* Engraved cortical folds */}
    {[
      'M -88 -12 C -68 -48, -26 -54, -8 -26 C 14 -58, 62 -52, 86 -20',
      'M -72 24 C -42 2, -12 24, 16 4 C 44 -14, 82 2, 92 26',
      'M -42 -66 C -26 -42, 4 -40, 22 -66',
      'M -12 14 C 6 38, 36 46, 62 30',
      'M -84 2 C -66 -12, -52 10, -40 -4',
    ].map((d, i) => (
      <path key={i} d={d} fill="none" stroke="#222222" strokeWidth={3} strokeLinecap="round" />
    ))}
  </svg>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Act timings
  const a1 = f < 86;
  const a2 = f >= 86 && f < 176;
  const a3 = f >= 176 && f < 284;
  const a4 = f >= 284 && f < 372;
  const a5 = f >= 372;

  // Act 1 puzzle split
  const splitP = interpolate(f, [32, 62], [0, 1], {...CLAMP, easing: Easing.out(Easing.back(1.1))});
  const brainPop = spring({frame: Math.max(0, f - 36), fps, config: {damping: 12, stiffness: 140}});

  // Act 2 eye line rotation -> vertical NOT
  const lineRot = interpolate(f, [86, 126], [24, 0], {...CLAMP, easing: Easing.inOut(Easing.cubic)});
  const notIn = interpolate(f, [120, 142], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  // Act 3 puzzle portrait -> zoom conflict
  const pieceDrop = interpolate(f, [182, 218], [1, 0], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const zoomConflict = interpolate(f, [224, 260], [0, 1], {...CLAMP, easing: Easing.inOut(Easing.cubic)});

  // Act 4 cube-head -> storytelling eyes
  const storySwap = interpolate(f, [322, 336], [0, 1], CLAMP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: a5 ? '#060606' : '#EAEAEA',
        backgroundImage: a5
          ? 'none'
          : 'radial-gradient(rgba(0,0,0,0.05) 1px, transparent 0)',
        backgroundSize: '14px 14px',
        overflow: 'hidden',
        color: '#111111',
        fontFamily: SANS,
      }}
    >
      {/* ================= ACT 1: STOP -> START INTRODUCING + BRAIN ================= */}
      {a1 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {/* Top Typography */}
          <div style={{position: 'absolute', top: 205, width: '100%', textAlign: 'center'}}>
            {splitP < 0.45 ? (
              <>
                <div style={{fontSize: 28, fontWeight: 900, letterSpacing: 2}}>STOP</div>
                <div style={{fontSize: 64, fontWeight: 900, lineHeight: 0.96, letterSpacing: -2}}>
                  introducing
                </div>
                <div style={{fontSize: 54, fontWeight: 700, marginTop: 4}}>yourself</div>
              </>
            ) : (
              <>
                <div style={{fontSize: 26, fontWeight: 800, letterSpacing: 2, textAlign: 'left', marginLeft: 120}}>
                  START
                </div>
                <div style={{fontSize: 68, fontWeight: 900, letterSpacing: -2, lineHeight: 1}}>
                  INTRODUCING
                </div>
              </>
            )}
          </div>

          {/* 4 Splitting Graphic Puzzle Tiles */}
          {[
            {dx: -1, dy: -1, label: 'WING'},
            {dx: 1, dy: -1, label: 'V'},
            {dx: -1, dy: 1, label: 'R'},
            {dx: 1, dy: 1, label: 'V'},
          ].map((tile, idx) => {
            const dist = 104 + splitP * 112;
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: 360 + tile.dx * dist,
                  top: 670 + tile.dy * dist * 0.92,
                  width: 192,
                  height: 192,
                  transform: 'translate(-50%, -50%)',
                  borderRadius: 24,
                  backgroundColor: '#FFFFFF',
                  border: '3px solid #D4D4D4',
                  boxShadow: '0 16px 32px rgba(0,0,0,0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: tile.label === 'WING' ? 32 : 84,
                  fontWeight: 900,
                  color: '#111111',
                  overflow: 'hidden',
                }}
              >
                {tile.label === 'WING' ? (
                  <svg width={140} height={140} viewBox="0 0 140 140">
                    <path d="M 10 20 L 128 36 L 96 66 L 26 52 Z" fill="#111" />
                    <path d="M 24 62 L 112 78 L 88 104 L 38 92 Z" fill="#111" />
                    <path d="M 44 102 L 96 112 L 76 130 L 52 122 Z" fill="#111" />
                  </svg>
                ) : (
                  tile.label
                )}
              </div>
            );
          })}

          {/* Central Engraved Brain */}
          {splitP > 0.15 && (
            <div style={{position: 'absolute', left: 360, top: 670, transform: 'translate(-50%, -50%)'}}>
              <BrainIllustration scale={brainPop} />
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= ACT 2: VIEWERS STAY FOR CURIOSITY — N[EYE]T ================= */}
      {a2 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {/* Rotating vertical divider line */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: -120,
              bottom: -120,
              width: 12,
              backgroundColor: '#A8A8A8',
              transform: `translateX(-50%) rotate(${lineRot.toFixed(2)}deg)`,
            }}
          />

          {/* Top-left copy */}
          <div
            style={{
              position: 'absolute',
              left: notIn > 0.2 ? 68 : 240,
              top: notIn > 0.2 ? 320 : 210,
              transform: `rotate(${(lineRot * 0.8).toFixed(1)}deg)`,
            }}
          >
            <div style={{fontSize: 56, fontFamily: SERIF, fontWeight: 700, lineHeight: 0.95}}>
              viewers
            </div>
            {notIn > 0.2 && (
              <div style={{opacity: notIn}}>
                <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 2, marginTop: 6}}>
                  STAY FOR
                </div>
                <div style={{fontSize: 42, fontWeight: 900, letterSpacing: -1, marginTop: -2}}>
                  CURIOSITY
                </div>
              </div>
            )}
          </div>

          {/* Giant N [EYEBALL] T */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              marginTop: 60,
            }}
          >
            <span
              style={{
                fontFamily: SERIF,
                fontSize: 230,
                fontWeight: 900,
                opacity: notIn,
                transform: `translateX(${((1 - notIn) * -60).toFixed(1)}px)`,
              }}
            >
              N
            </span>
            <Eyeball size={235} lookX={Math.sin(f * 0.14) * 16} />
            <span
              style={{
                fontFamily: SERIF,
                fontSize: 230,
                fontWeight: 900,
                opacity: notIn,
                transform: `translateX(${((1 - notIn) * 60).toFixed(1)}px)`,
              }}
            >
              T
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: PUZZLE PORTRAIT & CONFLICT UNEXPECTED ================= */}
      {a3 && (
        <AbsoluteFill>
          <div
            style={{
              position: 'absolute',
              left: 360 + zoomConflict * 265,
              top: 600,
              transform: `translate(-50%, -50%) scale(${(1 + zoomConflict * 1.18).toFixed(3)})`,
            }}
          >
            {/* Monochrome Puzzle-Cut Vintage Portrait */}
            <svg width={380} height={460} viewBox="0 0 380 460" style={{filter: 'drop-shadow(0 18px 26px rgba(0,0,0,0.34))'}}>
              <defs>
                <linearGradient id="portFace" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D6D6D6" />
                  <stop offset="55%" stopColor="#828282" />
                  <stop offset="100%" stopColor="#262626" />
                </linearGradient>
              </defs>
              {/* Torso / suit base */}
              <path d="M 48 440 L 66 310 Q 190 278 314 310 L 332 440 Z" fill="#3B3B3B" stroke="#181818" strokeWidth={3} />
              {/* Collar & tie */}
              <polygon points="154,300 190,368 226,300" fill="#EAEAEA" />
              <polygon points="180,312 200,312 204,410 190,428 176,410" fill="#1F1F1F" />
              {/* Head oval */}
              <ellipse cx={185} cy={196} rx={84} ry={108} fill="url(#portFace)" stroke="#1C1C1C" strokeWidth={3} />
              {/* Eyes, nose, mouth */}
              <ellipse cx={154} cy={186} rx={14} ry={7} fill="#181818" />
              <ellipse cx={216} cy={186} rx={14} ry={7} fill="#181818" />
              <path d="M 185 182 L 178 222 L 194 224" fill="none" stroke="#1E1E1E" strokeWidth={4} />
              <path d="M 162 254 Q 186 262 210 252" fill="none" stroke="#1E1E1E" strokeWidth={4} />
              {/* Puzzle seam lines */}
              <path d="M 188 78 L 188 440 M 60 220 L 320 220 M 60 330 L 320 330" stroke="#EFEFEF" strokeWidth={2.5} opacity={0.75} />
              {/* Floating top-right puzzle piece snapping in */}
              <g transform={`translate(${(pieceDrop * 75).toFixed(1)}, ${(-pieceDrop * 85).toFixed(1)}) rotate(${(pieceDrop * 18).toFixed(1)} 230 120)`}>
                <rect x={196} y={84} width={96} height={96} rx={12} fill="#B8B8B8" stroke="#1A1A1A" strokeWidth={3} />
                <circle cx={244} cy={78} r={16} fill="#B8B8B8" stroke="#1A1A1A" strokeWidth={3} />
              </g>
            </svg>
          </div>

          {/* Copy transitions from "Start with a" to "CONFLICT UNEXPECTED" */}
          <div
            style={{
              position: 'absolute',
              left: 118,
              top: 860,
              fontSize: 30,
              fontWeight: 600,
              opacity: 1 - zoomConflict,
            }}
          >
            Start with a
          </div>

          <div
            style={{
              position: 'absolute',
              left: 48,
              top: 560,
              opacity: zoomConflict,
              transform: `translateX(${((1 - zoomConflict) * -40).toFixed(1)}px)`,
            }}
          >
            <div style={{fontSize: 54, fontWeight: 900, letterSpacing: -1, lineHeight: 0.98}}>
              CONFLICT
            </div>
            <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, color: '#262626'}}>
              UNEXPECTED
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 4: CUBE HEAD & STORYTELLING ================= */}
      {a4 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {/* Sharp 4-pointed star top graphic */}
          <svg
            width={220}
            height={220}
            viewBox="-110 -110 220 220"
            style={{position: 'absolute', top: -110, left: '50%', transform: 'translateX(-50%)'}}
          >
            <polygon points="0,-100 28,-28 100,0 28,28 0,100 -28,28 -100,0 -28,-28" fill="#111111" />
          </svg>

          {storySwap < 0.5 ? (
            <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
              <div style={{fontSize: 34, fontWeight: 600, color: '#262626'}}>Then</div>
              {/* Rubik's Cube Head Suit Figure */}
              <svg width={240} height={360} viewBox="0 0 240 360" style={{filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.3))'}}>
                {/* Monochrome 3x3 Rubik's cube head */}
                <g transform="translate(54, 18) rotate(-8 66 66)">
                  <rect width={126} height={126} rx={10} fill="#171717" />
                  {[0, 1, 2].map((r) =>
                    [0, 1, 2].map((c) => (
                      <rect
                        key={`${r}-${c}`}
                        x={10 + c * 37}
                        y={10 + r * 37}
                        width={31}
                        height={31}
                        rx={4}
                        fill={(r + c) % 3 === 0 ? '#E5E5E5' : (r + c) % 2 === 0 ? '#737373' : '#303030'}
                      />
                    )),
                  )}
                </g>
                {/* Seated monochrome figure */}
                <path d="M 60 164 C 44 218, 40 280, 68 334 L 184 334 C 204 282, 198 208, 174 164 Z" fill="#4A4A4A" stroke="#181818" strokeWidth={3} />
                <path d="M 88 214 Q 124 252 158 212" fill="none" stroke="#1A1A1A" strokeWidth={4} />
              </svg>
            </div>
          ) : (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
              <div
                style={{
                  fontSize: 58,
                  fontWeight: 900,
                  fontStyle: 'italic',
                  letterSpacing: -1.5,
                  color: '#111111',
                }}
              >
                STORYTELLING
              </div>
              {/* Cinematic widescreen twin-eyes strip */}
              <div
                style={{
                  width: 560,
                  height: 158,
                  borderRadius: 18,
                  border: '4px solid #141414',
                  background: 'linear-gradient(180deg, #2D2D2D 0%, #707070 48%, #222222 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-around',
                  padding: '0 32px',
                  boxSizing: 'border-box',
                  boxShadow: '0 20px 36px rgba(0,0,0,0.28)',
                }}
              >
                {[-1, 1].map((side) => (
                  <div
                    key={side}
                    style={{
                      width: 190,
                      height: 76,
                      borderRadius: '50%',
                      backgroundColor: '#E8E8E8',
                      border: '5px solid #141414',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: 62,
                        height: 62,
                        borderRadius: '50%',
                        backgroundColor: '#181818',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: `translateX(${(Math.sin(f * 0.2) * 14).toFixed(1)}px)`,
                      }}
                    >
                      <div style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FFFFFF', transform: 'translate(-8px, -8px)'}} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= ACT 5: DRAMATIC BLACKOUT CLOSE ================= */}
      {a5 && (
        <AbsoluteFill style={{backgroundColor: '#050505', alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              fontStyle: 'italic',
              letterSpacing: 6,
              color: '#EAEAEA',
              opacity: interpolate(f, [372, 396, 424], [0.9, 0.4, 0], CLAMP),
            }}
          >
            STORYTELLING
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
