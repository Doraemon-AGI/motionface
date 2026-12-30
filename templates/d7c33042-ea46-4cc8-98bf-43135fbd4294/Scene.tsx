import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 星巴克｜More than just coffee · Remotion 复刻研究 #01
 * 720×1280 / 30fps / 361 frames (12.1s)
 *
 * Sage-ivory editorial canvas with giant watermark siren emblem, sweeping Starbucks green
 * ribbon, floating botanical leaf silhouettes, 3D paper coffee cup & Frappuccino trio,
 * warm lifestyle cards ("They focused on experience", "Morning routines", "cozy cafés",
 * "work sessions"), culminating in "It wasn't about coffee — It was about the feeling".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SERIF = '"Georgia", "Times New Roman", "Songti SC", serif';
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const SB_GREEN = '#006241';

const SirenBadge: React.FC<{size: number; opacity?: number}> = ({size, opacity = 1}) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200" style={{opacity, display: 'block'}}>
    <circle r={94} fill={SB_GREEN} />
    <circle r={84} fill="none" stroke="#F8FAF8" strokeWidth={4} />
    <polygon points="0,-72 6,-56 22,-56 9,-46 14,-30 0,-40 -14,-30 -9,-46 -22,-56 -6,-56" fill="#F8FAF8" />
    <path d="M -38 -42 L -22 -58 L 0 -38 L 22 -58 L 38 -42 L 30 -22 L -30 -22 Z" fill="#F8FAF8" />
    <ellipse cx={0} cy={-2} rx={19} ry={24} fill="#F8FAF8" />
    <circle cx={-6} cy={-5} r={2.4} fill={SB_GREEN} />
    <circle cx={6} cy={-5} r={2.4} fill={SB_GREEN} />
    {[-1, 1].map((s) => (
      <g key={s} transform={`scale(${s}, 1)`}>
        <path d="M 20 -26 C 46 -18, 60 8, 52 38 C 46 58, 28 72, 12 76" fill="none" stroke="#F8FAF8" strokeWidth={9} strokeLinecap="round" />
        <path d="M 32 -8 C 58 2, 72 28, 60 56" fill="none" stroke="#F8FAF8" strokeWidth={7} strokeLinecap="round" />
      </g>
    ))}
    <path d="M -22 30 Q 0 54 22 30 L 14 74 L -14 74 Z" fill="#F8FAF8" />
  </svg>
);

const CoffeeCup: React.FC<{scale?: number}> = ({scale = 1}) => (
  <div
    style={{
      width: 240,
      height: 360,
      position: 'relative',
      transform: `scale(${scale})`,
      filter: 'drop-shadow(0 28px 34px rgba(15, 34, 24, 0.28))',
    }}
  >
    {/* Lid */}
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 6,
        width: 228,
        height: 44,
        borderRadius: '18px 18px 8px 8px',
        background: 'linear-gradient(90deg, #E2E5E2 0%, #FFFFFF 36%, #EEF1EE 78%, #CFD4CF 100%)',
        borderBottom: '4px solid #C6CBC6',
      }}
    />
    {/* Tapered white paper body */}
    <svg width={240} height={324} viewBox="0 0 240 324" style={{position: 'absolute', top: 38, left: 0}}>
      <defs>
        <linearGradient id="cupPaper" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D7DBD7" />
          <stop offset="32%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#F1F3F1" />
          <stop offset="100%" stopColor="#C8CEC8" />
        </linearGradient>
      </defs>
      <path d="M 16 0 L 224 0 L 194 314 Q 120 326 46 314 Z" fill="url(#cupPaper)" />
    </svg>
    <div style={{position: 'absolute', top: 120, left: 60}}>
      <SirenBadge size={120} />
    </div>
    <div
      style={{
        position: 'absolute',
        bottom: 32,
        width: '100%',
        textAlign: 'center',
        fontSize: 8,
        color: '#88948B',
        letterSpacing: 0.5,
      }}
    >
      Reusable · Recyclable
    </div>
  </div>
);

const FrappCup: React.FC<{color: string; x: number; y: number; scale: number}> = ({
  color,
  x,
  y,
  scale,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      width: 110,
      height: 195,
      filter: 'drop-shadow(0 16px 22px rgba(20, 32, 24, 0.25))',
    }}
  >
    {/* Green straw */}
    <div
      style={{
        position: 'absolute',
        left: 52,
        top: -28,
        width: 8,
        height: 62,
        backgroundColor: '#007A4D',
        borderRadius: 4,
        transform: 'rotate(7deg)',
      }}
    />
    {/* Dome lid + whipped cream */}
    <div
      style={{
        position: 'absolute',
        top: 10,
        left: 12,
        width: 86,
        height: 52,
        borderRadius: '44px 44px 6px 6px',
        background: 'radial-gradient(circle at 42% 35%, #FFFFFF 0%, #EFECE4 72%, #D4CEC2 100%)',
        border: '2px solid rgba(255,255,255,0.8)',
      }}
    />
    {/* Beverage body */}
    <svg width={110} height={138} viewBox="0 0 110 138" style={{position: 'absolute', top: 56}}>
      <path d="M 10 0 L 100 0 L 86 132 Q 55 138 24 132 Z" fill={color} />
      <path d="M 22 0 L 38 0 L 32 132 L 22 132 Z" fill="rgba(255,255,255,0.18)" />
    </svg>
    <div style={{position: 'absolute', top: 96, left: 32}}>
      <SirenBadge size={46} />
    </div>
  </div>
);

const BotanicalCluster: React.FC<{x: number; y: number; rot: number; scale?: number}> = ({
  x,
  y,
  rot,
  scale = 1,
}) => (
  <svg
    width={260}
    height={260}
    viewBox="-130 -130 260 260"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`,
      filter: 'blur(1.4px)',
      pointerEvents: 'none',
    }}
  >
    {[0, 72, 144, 216, 288].map((a) => (
      <path
        key={a}
        d="M 0 0 C 20 -26, 36 -82, 0 -116 C -36 -82, -20 -26, 0 0 Z"
        fill="#161D19"
        opacity={0.82}
        transform={`rotate(${a})`}
      />
    ))}
  </svg>
);

const ExperienceCard: React.FC<{
  kind: 'store' | 'morning' | 'cafe' | 'work';
}> = ({kind}) => {
  if (kind === 'store') {
    return (
      <div
        style={{
          width: 470,
          height: 620,
          borderRadius: 34,
          overflow: 'hidden',
          position: 'relative',
          background: 'linear-gradient(180deg, #101A22 0%, #1F2626 42%, #2C1D13 100%)',
          boxShadow: '0 28px 64px rgba(10, 22, 15, 0.38)',
        }}
      >
        {/* Warm two-story Starbucks corner building */}
        <div
          style={{
            position: 'absolute',
            left: 56,
            top: 90,
            width: 358,
            height: 440,
            borderRadius: '180px 180px 0 0',
            background: 'linear-gradient(180deg, #3D3127 0%, #241C16 100%)',
            border: '4px solid #594738',
          }}
        />
        {/* Glowing upper & lower windows */}
        <div
          style={{
            position: 'absolute',
            left: 96,
            top: 245,
            width: 278,
            height: 112,
            borderRadius: 14,
            background: 'linear-gradient(180deg, #F6B25E 0%, #D97A2B 100%)',
            boxShadow: '0 0 42px rgba(246, 178, 94, 0.5)',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{width: 5, height: '100%', backgroundColor: '#2B2019'}} />
          ))}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 86,
            top: 392,
            width: 298,
            height: 138,
            borderRadius: 12,
            background: 'linear-gradient(180deg, #FFC97A 0%, #C56B24 100%)',
            boxShadow: '0 0 54px rgba(255, 194, 102, 0.55)',
          }}
        />
        {/* Illuminated siren sign */}
        <div
          style={{
            position: 'absolute',
            left: 196,
            top: 142,
            borderRadius: '50%',
            boxShadow: '0 0 32px rgba(105, 224, 152, 0.6)',
          }}
        >
          <SirenBadge size={78} />
        </div>
        {/* Sidewalk reflection */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            bottom: 0,
            width: '100%',
            height: 92,
            background: 'linear-gradient(180deg, #2D221A 0%, #151210 100%)',
          }}
        />
      </div>
    );
  }
  if (kind === 'morning') {
    return (
      <div
        style={{
          width: 470,
          height: 620,
          borderRadius: 34,
          overflow: 'hidden',
          position: 'relative',
          background: 'linear-gradient(180deg, #0D2936 0%, #1D4D58 46%, #081820 100%)',
          boxShadow: '0 28px 64px rgba(10, 22, 15, 0.38)',
        }}
      >
        {/* Motion-blurred commuters */}
        {Array.from({length: 18}, (_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 40 + ((i * 67) % 380),
              top: 40 + ((i * 53) % 360),
              width: 26 + (i % 3) * 10,
              height: 74 + (i % 4) * 18,
              borderRadius: 20,
              backgroundColor: 'rgba(6, 16, 22, 0.65)',
              filter: 'blur(4px)',
            }}
          />
        ))}
        {/* Lone focused silhouette in foreground */}
        <div
          style={{
            position: 'absolute',
            left: 204,
            bottom: 48,
            width: 62,
            height: 158,
            borderRadius: '28px 28px 12px 12px',
            backgroundColor: '#050C10',
            boxShadow: '0 0 40px rgba(112, 214, 224, 0.45)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 215,
            bottom: 214,
            width: 40,
            height: 40,
            borderRadius: '50%',
            backgroundColor: '#050C10',
          }}
        />
      </div>
    );
  }
  if (kind === 'cafe') {
    return (
      <div
        style={{
          width: 470,
          height: 620,
          borderRadius: 34,
          overflow: 'hidden',
          position: 'relative',
          background: 'linear-gradient(180deg, #9C5D32 0%, #D9A26B 48%, #54311B 100%)',
          boxShadow: '0 28px 64px rgba(10, 22, 15, 0.38)',
        }}
      >
        {/* Warm pendant lamps */}
        {[96, 235, 374].map((lx, i) => (
          <div key={i}>
            <div style={{position: 'absolute', left: lx, top: 0, width: 3, height: 84, backgroundColor: '#3E2212'}} />
            <div
              style={{
                position: 'absolute',
                left: lx - 36,
                top: 78,
                width: 74,
                height: 58,
                borderRadius: '38px 38px 16px 16px',
                background: 'radial-gradient(circle, #FFF1C9 0%, #E08F44 75%)',
                boxShadow: '0 12px 46px rgba(255, 221, 153, 0.65)',
              }}
            />
          </div>
        ))}
        {/* Curved ochre cafe seating booth */}
        <div
          style={{
            position: 'absolute',
            left: 54,
            bottom: 118,
            width: 362,
            height: 144,
            borderRadius: '84px 84px 20px 20px',
            background: 'linear-gradient(180deg, #7A3E1D 0%, #4E240E 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 112,
            bottom: 64,
            width: 246,
            height: 76,
            borderRadius: 18,
            backgroundColor: '#E5C5A3',
            boxShadow: '0 12px 28px rgba(34, 16, 6, 0.45)',
          }}
        />
      </div>
    );
  }
  return (
    <div
      style={{
        width: 470,
        height: 620,
        borderRadius: 34,
        overflow: 'hidden',
        position: 'relative',
        background: 'linear-gradient(180deg, #63462D 0%, #B38759 54%, #52321C 100%)',
        boxShadow: '0 28px 64px rgba(10, 22, 15, 0.38)',
      }}
    >
      {/* Glowing laptop screen */}
      <div
        style={{
          position: 'absolute',
          left: 138,
          top: 230,
          width: 270,
          height: 168,
          borderRadius: 12,
          background: 'linear-gradient(135deg, #273742 0%, #4B6A7A 55%, #1E2832 100%)',
          border: '6px solid #1C1E22',
          transform: 'skewY(-6deg)',
          boxShadow: '0 0 36px rgba(140, 210, 240, 0.35)',
        }}
      />
      {/* Wooden table + pastry + coffee */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          width: '100%',
          height: 210,
          background: 'linear-gradient(180deg, #8A5B36 0%, #4A2B16 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 56,
          bottom: 84,
          width: 112,
          height: 76,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #E59B4C 0%, #9E591E 85%)',
          boxShadow: '0 10px 24px rgba(32, 16, 4, 0.5)',
        }}
      />
    </div>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Scene segments across 361 frames
  const s1Op = interpolate(f, [58, 72], [1, 0], CLAMP);
  const s2Op = interpolate(f, [62, 76], [0, 1], CLAMP) * interpolate(f, [126, 140], [1, 0], CLAMP);
  const s3Op = interpolate(f, [130, 144], [0, 1], CLAMP) * interpolate(f, [264, 278], [1, 0], CLAMP);
  const s4Op = interpolate(f, [268, 284], [0, 1], CLAMP);

  // Ribbon sweeps across canvas
  const ribbonShift = interpolate(f, [0, 360], [0, -240], CLAMP);
  const cup1Enter = spring({frame: Math.max(0, f - 4), fps, config: {damping: 14, stiffness: 110}});
  const frappEnter = spring({frame: Math.max(0, f - 68), fps, config: {damping: 14, stiffness: 115}});

  // Card carousel within Act 3 (frames 130..278)
  const cardProgress = interpolate(f, [136, 266], [0, 3], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const cardData: Array<{title: string; kind: 'store' | 'morning' | 'cafe' | 'work'}> = [
    {title: 'They focused on experience', kind: 'store'},
    {title: 'Morning routines', kind: 'morning'},
    {title: 'cozy cafés', kind: 'cafe'},
    {title: 'work sessions', kind: 'work'},
  ];

  // Act 4 final slide
  const finalShift = interpolate(f, [296, 336], [0, -255], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const feelingIn = interpolate(f, [308, 340], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 44%, #E3E9E2 0%, #CFD7CF 60%, #B8C3B9 100%)',
        overflow: 'hidden',
        color: '#19221C',
        fontFamily: SANS,
      }}
    >
      {/* Oversized faint watermark siren */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) rotate(${(f * 0.04).toFixed(2)}deg)`,
          opacity: 0.065,
        }}
      >
        <SirenBadge size={920} />
      </div>

      {/* Sweeping Starbucks green ribbon */}
      <svg
        width={720}
        height={1280}
        viewBox="0 0 720 1280"
        style={{position: 'absolute', inset: 0, opacity: s4Op > 0.5 ? 0.15 : 0.92}}
      >
        <path
          d={`M -80 ${520 + ribbonShift * 0.5} C 160 ${760 + ribbonShift * 0.3}, 520 ${740 - ribbonShift * 0.3}, 800 ${980 + ribbonShift * 0.4}`}
          fill="none"
          stroke={SB_GREEN}
          strokeWidth={54}
          strokeLinecap="round"
        />
      </svg>

      {/* Corner botanical shadows */}
      <BotanicalCluster x={660} y={40} rot={f * 0.18} scale={1.1} />
      <BotanicalCluster x={35} y={1240} rot={-f * 0.15 + 32} scale={1.05} />

      {/* Top credit */}
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: 44,
          fontSize: 18,
          fontFamily: SERIF,
          color: '#4E5B52',
          opacity: s1Op,
          transform: 'rotate(-6deg)',
        }}
      >
        Bursaev Studio · motion study
      </div>

      {/* ================= ACT 1: THIS IS HOW STARBUCKS ================= */}
      {s1Op > 0.01 && (
        <AbsoluteFill style={{opacity: s1Op}}>
          <div
            style={{
              position: 'absolute',
              top: 295,
              width: '100%',
              textAlign: 'center',
              transform: 'rotate(-4deg)',
            }}
          >
            <div style={{fontSize: 34, color: '#2F3B33', fontWeight: 400}}>This is how</div>
            <div
              style={{
                fontSize: 80,
                fontFamily: SERIF,
                fontWeight: 700,
                fontStyle: 'italic',
                marginTop: -6,
                letterSpacing: -1,
              }}
            >
              Starbucks
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -44%) scale(${(0.7 + cup1Enter * 0.34).toFixed(3)}) rotate(${(-8 + cup1Enter * 6).toFixed(1)}deg)`,
            }}
          >
            <CoffeeCup />
          </div>

          <div
            style={{
              position: 'absolute',
              top: 840,
              left: 145,
              fontSize: 34,
              color: '#344138',
            }}
          >
            built a
            <div
              style={{
                fontSize: 78,
                fontFamily: SERIF,
                fontStyle: 'italic',
                color: '#19221C',
                marginTop: -12,
                marginLeft: 28,
              }}
            >
              lifestyle
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 2: MORE THAN JUST COFFEE ================= */}
      {s2Op > 0.01 && (
        <AbsoluteFill style={{opacity: s2Op}}>
          <div
            style={{
              position: 'absolute',
              top: 340,
              width: '100%',
              textAlign: 'center',
              fontSize: 40,
              color: '#46544B',
              letterSpacing: 1,
            }}
          >
            More than
          </div>

          {/* Dashed halo ring behind trio */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 630,
              width: 340,
              height: 340,
              borderRadius: '50%',
              border: '2px dashed rgba(0, 98, 65, 0.35)',
              transform: `translate(-50%, -50%) rotate(${(f * 0.5).toFixed(1)}deg)`,
            }}
          />

          <FrappCup color="#7D5A44" x={255} y={640} scale={0.92 * frappEnter} />
          <FrappCup color="#A68B5B" x={465} y={640} scale={0.92 * frappEnter} />
          <FrappCup color="#8A6C52" x={360} y={610} scale={1.12 * frappEnter} />

          <div
            style={{
              position: 'absolute',
              top: 845,
              width: '100%',
              textAlign: 'center',
              fontSize: 76,
              fontFamily: SERIF,
              fontStyle: 'italic',
              color: '#1B251E',
            }}
          >
            just coffee
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: EXPERIENCE CAROUSEL ================= */}
      {s3Op > 0.01 && (
        <AbsoluteFill style={{opacity: s3Op}}>
          {cardData.map((card, idx) => {
            const offset = idx - cardProgress;
            if (Math.abs(offset) > 1.45) return null;
            const x = 360 + offset * 620;
            const sc = 1 - Math.abs(offset) * 0.14;
            const op = interpolate(Math.abs(offset), [0, 0.85, 1.3], [1, 0.55, 0], CLAMP);
            return (
              <div
                key={card.kind}
                style={{
                  position: 'absolute',
                  left: x,
                  top: 660,
                  transform: `translate(-50%, -50%) scale(${sc.toFixed(3)})`,
                  opacity: op,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 28,
                }}
              >
                <div
                  style={{
                    fontSize: idx === 0 ? 34 : 46,
                    fontFamily: idx === 0 ? SANS : SERIF,
                    fontStyle: idx > 0 ? 'italic' : 'normal',
                    color: '#202B24',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {card.title}
                </div>
                <ExperienceCard kind={card.kind} />
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= ACT 4: IT WAS ABOUT THE FEELING ================= */}
      {s4Op > 0.01 && (
        <AbsoluteFill style={{opacity: s4Op}}>
          {/* "It wasn't about coffee" fading as cup slides left */}
          <div
            style={{
              position: 'absolute',
              top: 150,
              width: '100%',
              textAlign: 'center',
              fontSize: 64,
              fontFamily: SERIF,
              fontStyle: 'italic',
              color: '#5F6D64',
              opacity: 1 - feelingIn,
            }}
          >
            It wasn&apos;t
          </div>

          <div
            style={{
              position: 'absolute',
              left: 360 + finalShift,
              top: 635,
              transform: 'translate(-50%, -50%) scale(1.75)',
            }}
          >
            <CoffeeCup />
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 118,
              width: '100%',
              textAlign: 'center',
              opacity: 1 - feelingIn,
            }}
          >
            <div style={{fontSize: 42, color: '#39463E'}}>about</div>
            <div style={{fontSize: 96, fontFamily: SERIF, fontStyle: 'italic', lineHeight: 0.95}}>
              coffee
            </div>
          </div>

          {/* Right side finale copy */}
          <div
            style={{
              position: 'absolute',
              right: 54,
              top: 430,
              textAlign: 'left',
              opacity: feelingIn,
              transform: `translateY(${((1 - feelingIn) * 32).toFixed(1)}px)`,
            }}
          >
            <div style={{fontSize: 52, fontFamily: SERIF, color: '#1F2B23', lineHeight: 1.15}}>
              It was
              <br />
              about
            </div>
            <div style={{fontSize: 28, color: '#4B5950', marginTop: 12}}>the</div>
            <div
              style={{
                fontSize: 82,
                fontFamily: SERIF,
                fontStyle: 'italic',
                fontWeight: 700,
                color: '#132018',
                marginTop: -12,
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
