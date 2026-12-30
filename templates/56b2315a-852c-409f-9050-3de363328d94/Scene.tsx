import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * More than just coffee. @starbucks
 * 720×1280 / 30fps / 361 frames (12.2s)
 *
 * High-craft editorial motion study for @starbucks: tilted perspective opener with
 * floating paper cup & sweeping green band ("This is how Starbucks built a lifestyle"),
 * Frappuccino trio reveal ("More than just coffee"), organic leaf wipe into four rich
 * atmosphere cards ("They focused on experience", "Morning routines", "cozy cafés",
 * "work sessions"), and an oversized close-up cup glide into "It was about the feeling".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SERIF = '"Georgia", "Times New Roman", serif';
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const SB_GREEN = '#006241';

const SirenMark: React.FC<{size: number; opacity?: number}> = ({size, opacity = 1}) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200" style={{opacity, display: 'block'}}>
    <circle r={94} fill={SB_GREEN} />
    <circle r={84} fill="none" stroke="#FFFFFF" strokeWidth={4} />
    <polygon points="0,-72 6,-56 22,-56 9,-46 14,-30 0,-40 -14,-30 -9,-46 -22,-56 -6,-56" fill="#FFFFFF" />
    <path d="M -38 -42 L -22 -58 L 0 -38 L 22 -58 L 38 -42 L 30 -22 L -30 -22 Z" fill="#FFFFFF" />
    <ellipse cx={0} cy={-2} rx={19} ry={24} fill="#FFFFFF" />
    <circle cx={-6} cy={-5} r={2.4} fill={SB_GREEN} />
    <circle cx={6} cy={-5} r={2.4} fill={SB_GREEN} />
    {[-1, 1].map((s) => (
      <g key={s} transform={`scale(${s}, 1)`}>
        <path d="M 20 -26 C 46 -18, 60 8, 52 38 C 46 58, 28 72, 12 76" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
        <path d="M 32 -8 C 58 2, 72 28, 60 56" fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
      </g>
    ))}
    <path d="M -22 30 Q 0 54 22 30 L 14 74 L -14 74 Z" fill="#FFFFFF" />
  </svg>
);

const HeroCup: React.FC = () => (
  <div
    style={{
      width: 240,
      height: 368,
      position: 'relative',
      filter: 'drop-shadow(16px 28px 34px rgba(10, 26, 18, 0.30))',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 6,
        width: 228,
        height: 46,
        borderRadius: '18px 18px 8px 8px',
        background: 'linear-gradient(90deg, #DCDEE0 0%, #FFFFFF 34%, #EFF1EF 74%, #C6CBC6 100%)',
        borderBottom: '4px solid #BFC5BF',
      }}
    />
    <svg width={240} height={326} viewBox="0 0 240 326" style={{position: 'absolute', top: 40}}>
      <defs>
        <linearGradient id="sbCupBody" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D3D8D3" />
          <stop offset="30%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#EEF1EE" />
          <stop offset="100%" stopColor="#C1C8C1" />
        </linearGradient>
      </defs>
      <path d="M 16 0 L 224 0 L 194 316 Q 120 328 46 316 Z" fill="url(#sbCupBody)" />
    </svg>
    <div style={{position: 'absolute', top: 124, left: 60}}>
      <SirenMark size={120} />
    </div>
  </div>
);

const IcedBeverage: React.FC<{
  bg: string;
  x: number;
  y: number;
  scale: number;
  drizzle?: boolean;
}> = ({bg, x, y, scale, drizzle}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      width: 118,
      height: 205,
      filter: 'drop-shadow(0 18px 24px rgba(15, 28, 20, 0.28))',
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: 56,
        top: -26,
        width: 9,
        height: 62,
        backgroundColor: '#007A4D',
        borderRadius: 4,
        transform: 'rotate(-6deg)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        top: 12,
        left: 14,
        width: 90,
        height: 54,
        borderRadius: '46px 46px 8px 8px',
        background: 'radial-gradient(circle at 40% 35%, #FFFFFF 0%, #EFEAE0 72%, #D4CCC0 100%)',
      }}
    />
    {drizzle && (
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 34,
          width: 48,
          height: 18,
          borderRadius: 12,
          borderTop: '4px solid #4A2B18',
          borderBottom: '3px solid #6E3F22',
        }}
      />
    )}
    <svg width={118} height={144} viewBox="0 0 118 144" style={{position: 'absolute', top: 58}}>
      <path d="M 10 0 L 108 0 L 92 138 Q 59 144 26 138 Z" fill={bg} />
      <path d="M 24 0 L 42 0 L 35 138 L 24 138 Z" fill="rgba(255,255,255,0.2)" />
    </svg>
    <div style={{position: 'absolute', top: 98, left: 36}}>
      <SirenMark size={46} />
    </div>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Stage 1: Tilted hero cup (0..62)
  const s1Tilt = interpolate(f, [0, 32, 56], [16, 0, -4], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const s1Op = interpolate(f, [54, 66], [1, 0], CLAMP);

  // Stage 2: More than just coffee trio (60..124)
  const s2Op = interpolate(f, [58, 70], [0, 1], CLAMP) * interpolate(f, [116, 128], [1, 0], CLAMP);
  const trioSpring = spring({frame: Math.max(0, f - 62), fps, config: {damping: 13, stiffness: 125}});

  // Stage 3: Four lifestyle scenes (124..274)
  const s3Op = interpolate(f, [120, 134], [0, 1], CLAMP) * interpolate(f, [264, 276], [1, 0], CLAMP);
  const slideIdx = interpolate(f, [130, 260], [0, 3], {...CLAMP, easing: Easing.inOut(Easing.cubic)});

  // Stage 4: Oversized white cup closeup sliding left (270..361)
  const s4Op = interpolate(f, [268, 282], [0, 1], CLAMP);
  const cupZoomX = interpolate(f, [284, 328], [360, 68], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const endCopyIn = interpolate(f, [302, 336], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  const ribbonProgress = interpolate(f, [14, 58], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  const cards = [
    {
      label: 'They focused on experience',
      italic: false,
      bg: 'linear-gradient(180deg, #162026 0%, #3E2A1C 52%, #1A130E 100%)',
      accent: '#F6B157',
      type: 'store' as const,
    },
    {
      label: 'Morning routines',
      italic: true,
      bg: 'linear-gradient(180deg, #0E2B37 0%, #235864 46%, #07151C 100%)',
      accent: '#7EE2EC',
      type: 'morning' as const,
    },
    {
      label: 'cozy cafés',
      italic: true,
      bg: 'linear-gradient(180deg, #98562C 0%, #E0AB74 48%, #542E16 100%)',
      accent: '#FFE5B4',
      type: 'cafe' as const,
    },
    {
      label: 'work sessions',
      italic: true,
      bg: 'linear-gradient(180deg, #5A3D26 0%, #AC8052 54%, #442714 100%)',
      accent: '#A9D6EC',
      type: 'work' as const,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 48% 46%, #E5EAE4 0%, #CDD5CD 64%, #B5C0B6 100%)',
        overflow: 'hidden',
        color: '#19221C',
        fontFamily: SANS,
      }}
    >
      {/* Watermark siren */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '48%',
          transform: `translate(-50%, -50%) rotate(${(-f * 0.05).toFixed(2)}deg)`,
          opacity: 0.07,
        }}
      >
        <SirenMark size={940} />
      </div>

      {/* Diagonal Starbucks green ribbon */}
      <svg width={720} height={1280} viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
        <path
          d="M -90 480 C 170 720, 480 650, 810 890"
          fill="none"
          stroke={SB_GREEN}
          strokeWidth={58}
          strokeDasharray={1200}
          strokeDashoffset={1200 * (1 - ribbonProgress)}
          opacity={s4Op > 0.4 ? 0.14 : 0.9}
        />
      </svg>

      {/* Top signature */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 260,
          fontSize: 22,
          fontFamily: SERIF,
          fontStyle: 'italic',
          color: '#3A463E',
          opacity: s1Op,
          transform: 'rotate(-8deg)',
        }}
      >
        Bursaev Studio
      </div>

      {/* ================= STAGE 1: TILTED HERO OPENER ================= */}
      {s1Op > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: s1Op,
            transform: `rotate(${s1Tilt.toFixed(2)}deg)`,
          }}
        >
          <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center'}}>
            <div style={{fontSize: 34, color: '#2F3B33'}}>This is how</div>
            <div
              style={{
                fontSize: 82,
                fontFamily: SERIF,
                fontWeight: 700,
                fontStyle: 'italic',
                marginTop: -6,
              }}
            >
              Starbucks
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '51%',
              transform: 'translate(-50%, -50%) scale(1.04)',
            }}
          >
            <HeroCup />
          </div>

          <div
            style={{
              position: 'absolute',
              top: 842,
              left: 142,
              opacity: interpolate(f, [22, 42], [0, 1], CLAMP),
            }}
          >
            <div style={{fontSize: 32, color: '#3B4840'}}>built a</div>
            <div
              style={{
                fontSize: 78,
                fontFamily: SERIF,
                fontStyle: 'italic',
                marginTop: -12,
                marginLeft: 36,
              }}
            >
              lifestyle
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= STAGE 2: MORE THAN JUST COFFEE ================= */}
      {s2Op > 0.01 && (
        <AbsoluteFill style={{opacity: s2Op}}>
          <div
            style={{
              position: 'absolute',
              top: 325,
              width: '100%',
              textAlign: 'center',
              fontSize: 42,
              color: '#3F4D44',
            }}
          >
            More than
          </div>

          <IcedBeverage bg="#9F7852" x={238} y={608} scale={0.95 * trioSpring} />
          <IcedBeverage bg="#6B8E67" x={482} y={608} scale={0.95 * trioSpring} />
          <IcedBeverage bg="#5C3B28" x={360} y={584} scale={1.16 * trioSpring} drizzle />

          <div
            style={{
              position: 'absolute',
              top: 816,
              width: '100%',
              textAlign: 'center',
              fontSize: 76,
              fontFamily: SERIF,
              fontStyle: 'italic',
            }}
          >
            just coffee
          </div>
        </AbsoluteFill>
      )}

      {/* ================= STAGE 3: FOUR EXPERIENCE CARDS ================= */}
      {s3Op > 0.01 && (
        <AbsoluteFill style={{opacity: s3Op}}>
          {cards.map((c, idx) => {
            const diff = idx - slideIdx;
            if (Math.abs(diff) > 1.4) return null;
            const cx = 360 + diff * 610;
            const sc = 1 - Math.abs(diff) * 0.12;
            const op = interpolate(Math.abs(diff), [0, 0.85, 1.3], [1, 0.5, 0], CLAMP);
            return (
              <div
                key={c.type}
                style={{
                  position: 'absolute',
                  left: cx,
                  top: 660,
                  transform: `translate(-50%, -50%) scale(${sc.toFixed(3)})`,
                  opacity: op,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 26,
                }}
              >
                <div
                  style={{
                    fontSize: c.italic ? 48 : 34,
                    fontFamily: c.italic ? SERIF : SANS,
                    fontStyle: c.italic ? 'italic' : 'normal',
                    color: '#1C261F',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {c.label}
                </div>

                <div
                  style={{
                    width: 476,
                    height: 626,
                    borderRadius: 34,
                    background: c.bg,
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 30px 64px rgba(10, 22, 16, 0.42)',
                  }}
                >
                  {c.type === 'store' && (
                    <>
                      <div
                        style={{
                          position: 'absolute',
                          left: 64,
                          top: 100,
                          width: 348,
                          height: 430,
                          borderRadius: '174px 174px 0 0',
                          border: '4px solid #5D4A3A',
                          backgroundColor: '#281F19',
                        }}
                      />
                      <div style={{position: 'absolute', left: 200, top: 145}}>
                        <SirenMark size={76} />
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: 98,
                          top: 252,
                          width: 280,
                          height: 108,
                          borderRadius: 12,
                          background: 'linear-gradient(180deg, #FAC270 0%, #D97E2E 100%)',
                          boxShadow: '0 0 42px rgba(250, 194, 112, 0.5)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: 88,
                          top: 396,
                          width: 300,
                          height: 132,
                          borderRadius: 12,
                          background: 'linear-gradient(180deg, #FFD187 0%, #C46B22 100%)',
                        }}
                      />
                    </>
                  )}
                  {c.type === 'morning' && (
                    <>
                      {Array.from({length: 14}, (_, i) => (
                        <div
                          key={i}
                          style={{
                            position: 'absolute',
                            left: 38 + ((i * 73) % 380),
                            top: 46 + ((i * 49) % 350),
                            width: 28,
                            height: 82,
                            borderRadius: 16,
                            backgroundColor: 'rgba(5, 16, 22, 0.65)',
                            filter: 'blur(4px)',
                          }}
                        />
                      ))}
                      <div
                        style={{
                          position: 'absolute',
                          left: 208,
                          bottom: 50,
                          width: 60,
                          height: 160,
                          borderRadius: '28px 28px 10px 10px',
                          backgroundColor: '#050C10',
                          boxShadow: `0 0 44px ${c.accent}`,
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: 218,
                          bottom: 216,
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          backgroundColor: '#050C10',
                        }}
                      />
                    </>
                  )}
                  {c.type === 'cafe' && (
                    <>
                      {[104, 238, 372].map((lx, i) => (
                        <div
                          key={i}
                          style={{
                            position: 'absolute',
                            left: lx - 36,
                            top: 74,
                            width: 72,
                            height: 58,
                            borderRadius: '36px 36px 14px 14px',
                            background: 'radial-gradient(circle, #FFF3CC 0%, #DF8D42 78%)',
                            boxShadow: '0 14px 44px rgba(255, 225, 160, 0.68)',
                          }}
                        />
                      ))}
                      <div
                        style={{
                          position: 'absolute',
                          left: 56,
                          bottom: 120,
                          width: 364,
                          height: 146,
                          borderRadius: '82px 82px 20px 20px',
                          backgroundColor: '#6D3518',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: 118,
                          bottom: 62,
                          width: 240,
                          height: 76,
                          borderRadius: 18,
                          backgroundColor: '#E5C5A3',
                        }}
                      />
                    </>
                  )}
                  {c.type === 'work' && (
                    <>
                      <div
                        style={{
                          position: 'absolute',
                          left: 144,
                          top: 224,
                          width: 266,
                          height: 170,
                          borderRadius: 12,
                          background: 'linear-gradient(135deg, #273742 0%, #517284 55%, #1A242E 100%)',
                          border: '6px solid #181B20',
                          transform: 'skewY(-6deg)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          bottom: 0,
                          width: '100%',
                          height: 208,
                          backgroundColor: '#6D4424',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: 54,
                          bottom: 84,
                          width: 118,
                          height: 78,
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, #E69A4B 0%, #9E571C 86%)',
                        }}
                      />
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= STAGE 4: CLOSE-UP CUP & FEELING ================= */}
      {s4Op > 0.01 && (
        <AbsoluteFill style={{opacity: s4Op}}>
          <div
            style={{
              position: 'absolute',
              left: cupZoomX,
              top: 650,
              transform: 'translate(-50%, -50%) scale(2.15)',
            }}
          >
            <HeroCup />
          </div>

          <div
            style={{
              position: 'absolute',
              right: 46,
              top: 430,
              opacity: endCopyIn,
              transform: `translateX(${((1 - endCopyIn) * 44).toFixed(1)}px)`,
            }}
          >
            <div style={{fontSize: 54, fontFamily: SERIF, color: '#1F2A22', lineHeight: 1.12}}>
              It was
              <br />
              about
            </div>
            <div style={{fontSize: 30, color: '#4B5950', marginTop: 10}}>the</div>
            <div
              style={{
                fontSize: 94,
                fontFamily: SERIF,
                fontStyle: 'italic',
                fontWeight: 700,
                color: '#131E17',
                marginTop: -18,
              }}
            >
              feeling
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
