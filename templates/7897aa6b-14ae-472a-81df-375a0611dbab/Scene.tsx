import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 前后对比+文字特效 (BEFORE vs AFTER Kinetic Editing Breakdown)
 * 720×1280 / 30fps / 570 frames (19.0s)
 *
 * Dark charcoal editing showcase (#0E0E12):
 * Side-by-side "BEFORE" (raw talking-head clip) and neon-magenta "AFTER" (edited clip
 * with dynamic kinetic captions "I used to struggle with", B-roll desk cutaway,
 * sliding dark-mode UI card popup, and quoted callouts "didn't / ← my design →"),
 * anchored by a live synchronized pink-and-cyan multi-track waveform timeline below.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
const PINK = '#E879F9';

const CreatorFrame: React.FC<{zoom?: number; warm?: boolean; broll?: boolean}> = ({
  zoom = 1,
  warm = false,
  broll = false,
}) => (
  <div
    style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
      background: broll
        ? 'linear-gradient(180deg, #1A1624 0%, #2E2236 52%, #131118 100%)'
        : warm
          ? 'linear-gradient(180deg, #353028 0%, #4F4538 45%, #23201E 100%)'
          : 'linear-gradient(180deg, #2D2C2A 0%, #3E3B36 48%, #1E1D1C 100%)',
    }}
  >
    {broll ? (
      /* Desk B-roll creative workspace */
      <div style={{position: 'absolute', inset: 0}}>
        <div
          style={{
            position: 'absolute',
            left: '14%',
            top: '22%',
            width: '54%',
            height: '26%',
            borderRadius: 10,
            background: 'linear-gradient(135deg, #273244 0%, #475569 100%)',
            border: '4px solid #0F172A',
            boxShadow: '0 0 36px rgba(168, 85, 247, 0.4)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '8%',
            bottom: '10%',
            width: '48%',
            height: '52%',
            borderRadius: '44px 44px 12px 12px',
            background: 'linear-gradient(180deg, #A882C4 0%, #6D4C8A 100%)',
          }}
        />
      </div>
    ) : (
      /* Talking-head creator silhouette with background framed gallery shelf */
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom.toFixed(3)})`,
          transformOrigin: '50% 42%',
        }}
      >
        {/* Subtle wall shelves & frames */}
        {[0, 1, 2].map((r) => (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: '8%',
              right: '8%',
              top: `${16 + r * 18}%`,
              height: 4,
              backgroundColor: 'rgba(255,255,255,0.12)',
            }}
          />
        ))}
        {/* Creator head & shoulders */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '36%',
            width: 118,
            height: 142,
            borderRadius: '54% 54% 46% 46%',
            background: 'radial-gradient(circle at 46% 38%, #D8A98E 0%, #A9775D 78%)',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
          }}
        />
        {/* Hair silhouette */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '34%',
            width: 164,
            height: 184,
            borderRadius: '50% 50% 35% 35%',
            backgroundColor: '#211917',
            transform: 'translate(-50%, -50%)',
            zIndex: -1,
          }}
        />
        {/* Light studio top */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '76%',
            width: 240,
            height: 290,
            borderRadius: '110px 110px 12px 12px',
            background: 'linear-gradient(180deg, #D9DEE3 0%, #9CA7B5 100%)',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>
    )}
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Timeline playhead across 570 frames
  const playPct = interpolate(f, [0, 570], [4, 96], CLAMP);

  // AFTER pane editing stages:
  // 0..105: Caption "I used to struggle with" + subtle punch-in
  // 105..215: B-roll workspace cutaway + stacked kinetic words "spending trying to figure things out on"
  // 215..325: Punch-in talking head + "and everything"
  // 325..445: Sliding white-framed UI web mockup popup
  // 445..570: Editorial quote "didn't" -> "← my design →"
  const isBroll = f >= 105 && f < 215;
  const uiSlide = spring({
    frame: Math.max(0, f - 332),
    fps,
    config: {damping: 13, stiffness: 130},
  });
  const showUi = f >= 328 && f < 448;
  const afterZoom = f < 105 ? 1.12 : f < 328 ? 1.18 : 1.08;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0D0D11',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#FFFFFF',
      }}
    >
      {/* Top Headers: BEFORE vs AFTER */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 28,
          width: 244,
          textAlign: 'center',
          fontSize: 32,
          fontWeight: 900,
          letterSpacing: 1.5,
          color: '#F1F5F9',
        }}
      >
        BEFORE
      </div>
      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 292,
          width: 400,
          textAlign: 'center',
          fontSize: 40,
          fontWeight: 900,
          letterSpacing: 2,
          color: PINK,
          textShadow: '0 0 24px rgba(232, 121, 249, 0.5)',
        }}
      >
        AFTER
      </div>

      {/* Left BEFORE Raw Frame */}
      <div
        style={{
          position: 'absolute',
          left: 28,
          top: 224,
          width: 244,
          height: 558,
          borderRadius: 18,
          overflow: 'hidden',
          border: '2px solid rgba(255,255,255,0.2)',
          boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
        }}
      >
        <CreatorFrame zoom={1.0} />
      </div>

      {/* Right AFTER Enhanced Frame */}
      <div
        style={{
          position: 'absolute',
          left: 292,
          top: 174,
          width: 400,
          height: 678,
          borderRadius: 24,
          overflow: 'hidden',
          border: `3px solid ${PINK}`,
          boxShadow: '0 0 38px rgba(232, 121, 249, 0.28), 0 22px 54px rgba(0,0,0,0.7)',
        }}
      >
        <CreatorFrame zoom={afterZoom} warm broll={isBroll} />

        {/* Stage 1: Kinetic Caption "I used to struggle with" */}
        {f < 105 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textShadow: '0 4px 18px rgba(0,0,0,0.85)',
            }}
          >
            <div style={{fontSize: 44, fontWeight: 800}}>I used to</div>
            <div style={{fontSize: 24, color: '#E2E8F0', opacity: interpolate(f, [28, 44], [0, 1], CLAMP)}}>
              struggle with
            </div>
          </div>
        )}

        {/* Stage 2: Stacked Kinetic Words over B-roll */}
        {isBroll && (
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 215,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              textShadow: '0 4px 14px rgba(0,0,0,0.8)',
            }}
          >
            {['spending', 'trying', 'to figure', 'things out', 'on'].map((w, i) => {
              const show = f >= 112 + i * 16;
              return (
                <div
                  key={w}
                  style={{
                    fontSize: i === 0 ? 30 : 26,
                    fontWeight: 800,
                    color: i === 3 ? PINK : '#FFFFFF',
                    opacity: show ? 1 : 0,
                  }}
                >
                  {w}
                </div>
              );
            })}
          </div>
        )}

        {/* Stage 3: Clean Subtitle "and everything" */}
        {f >= 215 && f < 328 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 700,
              textShadow: '0 4px 16px rgba(0,0,0,0.9)',
            }}
          >
            and everything
          </div>
        )}

        {/* Stage 4: Sliding UI Web Showcase Card Overlay */}
        {showUi && (
          <div
            style={{
              position: 'absolute',
              inset: 14,
              borderRadius: 20,
              backgroundColor: '#FFFFFF',
              padding: 14,
              boxSizing: 'border-box',
              transform: `translateY(${((1 - uiSlide) * 420).toFixed(1)}px)`,
              boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 14,
                backgroundColor: '#1E2430',
                padding: 20,
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-around',
              }}
            >
              <div style={{fontSize: 18, fontWeight: 800, color: '#94A3B8', letterSpacing: 2}}>
                DESIGN SYSTEM
              </div>
              <div
                style={{
                  width: 146,
                  height: 146,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '8px solid #38BDF8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  fontWeight: 900,
                  color: '#0F172A',
                }}
              >
                UI / UX
              </div>
              <div style={{width: '90%', height: 14, borderRadius: 7, backgroundColor: '#334155'}} />
              <div
                style={{
                  width: 146,
                  height: 146,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '8px solid #22C55E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  fontWeight: 900,
                  color: '#15803D',
                }}
              >
                CERTIFIED
              </div>
            </div>
          </div>
        )}

        {/* Stage 5: Quoted Editorial Callouts ("didn't" / "← my design →") */}
        {f >= 448 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              textShadow: '0 4px 18px rgba(0,0,0,0.9)',
            }}
          >
            {f < 508 ? (
              <div style={{fontSize: 44, fontWeight: 800}}>
                <span style={{color: PINK, fontSize: 54}}>&ldquo; </span>
                didn&apos;t
                <span style={{color: PINK, fontSize: 54}}> &rdquo;</span>
              </div>
            ) : (
              <>
                <div style={{fontSize: 42, fontWeight: 900, color: '#FFFFFF'}}>my design</div>
                <div style={{fontSize: 32, color: PINK, letterSpacing: 4}}>← ————— →</div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Bottom Synchronized Multi-Track Audio & Clip Timeline */}
      <div
        style={{
          position: 'absolute',
          left: 62,
          right: 62,
          bottom: 108,
          height: 224,
          borderRadius: 16,
          backgroundColor: '#1B1C22',
          border: '2px solid #30323E',
          padding: '16px 14px',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Pink Audio Spectrum Bars */}
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 5, height: 128, marginBottom: 12}}>
          {Array.from({length: 44}, (_, i) => {
            const h = 22 + Math.abs(Math.sin(i * 0.52) * Math.cos(i * 0.23)) * 102;
            const passed = (i / 44) * 100 <= playPct;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: h,
                  borderRadius: '4px 4px 0 0',
                  backgroundColor: passed ? '#F472B6' : '#833B6A',
                }}
              />
            );
          })}
        </div>

        {/* Blue & Cyan Video / Caption Track Clips */}
        <div style={{display: 'flex', gap: 6, height: 22, marginBottom: 8}}>
          <div style={{flex: 2, borderRadius: 5, backgroundColor: '#60A5FA'}} />
          <div style={{flex: 1.5, borderRadius: 5, backgroundColor: '#C084FC'}} />
          <div style={{flex: 2.2, borderRadius: 5, backgroundColor: '#38BDF8'}} />
          <div style={{flex: 1.8, borderRadius: 5, backgroundColor: '#818CF8'}} />
        </div>
        <div style={{height: 16, borderRadius: 4, backgroundColor: '#3B82F6', opacity: 0.72}} />

        {/* Live White Playhead Needle */}
        <div
          style={{
            position: 'absolute',
            left: `${playPct.toFixed(2)}%`,
            top: 0,
            bottom: 0,
            width: 3,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 0 12px #FFFFFF',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
