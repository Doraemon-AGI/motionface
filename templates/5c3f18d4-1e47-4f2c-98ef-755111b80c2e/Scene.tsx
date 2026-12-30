import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Vox 风格新闻关键词“锁头”（Match-Cut）动效｜纯代码还原六大外媒排版
 * 1280×720 / 30fps / 180 frames (6.0s)
 *
 * The yellow highlighter box around "AI Agents" stays locked at the exact screen
 * center (640, 356) while surrounding newspaper layouts (FT, NYT, Bloomberg, WSJ,
 * The Economist) rapid-fire match-cut behind it, finally fading out to isolate
 * the highlighted keyword.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

type Outlet = 'FT' | 'NYT' | 'BBG' | 'WSJ' | 'ECON';

interface CutSlide {
  outlet: Outlet;
  before: string;
  after: string;
  deck: string;
  kicker: string;
}

const SLIDES: CutSlide[] = [
  {
    outlet: 'FT',
    kicker: 'ARTIFICIAL INTELLIGENCE',
    before: 'Wall Street bets on',
    after: 'to run the back office',
    deck: 'Investors are rewarding software groups that can show autonomous systems cutting real costs — and punishing those that cannot.',
  },
  {
    outlet: 'NYT',
    kicker: 'TECHNOLOGY & WORK',
    before: 'The Quiet Rise of',
    after: 'in Corporate America',
    deck: 'Companies are letting software act on their behalf — booking freight, approving refunds, writing code. Employees are still figuring out what that means for them.',
  },
  {
    outlet: 'BBG',
    kicker: 'MARKETS · TECH',
    before: 'Chip Stocks Climb as',
    after: 'Lift Server Orders',
    deck: 'Semiconductor index posts best week since August as cloud providers signal another step-up in 2027 spending.',
  },
  {
    outlet: 'WSJ',
    kicker: 'CIO JOURNAL',
    before: 'CFOs Want Proof That',
    after: 'Can Pay Their Way',
    deck: 'Finance chiefs are tightening scrutiny of AI budgets as pilot programs give way to production bills.',
  },
  {
    outlet: 'ECON',
    kicker: 'Leaders | The automated firm',
    before: 'How',
    after: 'could remake the firm',
    deck: 'Ronald Coase asked why companies exist. Software that can act may offer a new answer.',
  },
  {
    outlet: 'FT',
    kicker: 'BIG TECH CAPEX',
    before: 'Capex boom grows as',
    after: 'go into production',
    deck: 'Cloud groups signal another year of record spending on data centres, power and networking.',
  },
  {
    outlet: 'BBG',
    kicker: 'VENTURE & DEALS',
    before: 'Investors Chase',
    after: 'at 40 Times Sales',
    deck: 'Late-stage rounds for autonomous-software makers are pricing in years of uninterrupted growth.',
  },
  {
    outlet: 'WSJ',
    kicker: 'ENTERPRISE SOFTWARE',
    before: 'Seat Licenses Fade as',
    after: 'Join the Workforce',
    deck: 'Vendors are experimenting with per-task fees as automation shrinks the number of human users.',
  },
  {
    outlet: 'ECON',
    kicker: 'Schumpeter',
    before: 'Bosses love',
    after: '. The data shrug',
    deck: 'The productivity boom fails to register in the macro statistics — for now.',
  },
  {
    outlet: 'FT',
    kicker: 'LEX COLUMN',
    before: 'Lex: valuing',
    after: 'is still guesswork',
    deck: 'Investors are pricing outcomes that no income statement yet shows.',
  },
  {
    outlet: 'WSJ',
    kicker: 'HEARD ON THE STREET',
    before: 'The $1 Trillion Bet on',
    after: 'Comes Due',
    deck: 'Hyperscalers have built the factories. Now enterprise customers must buy the output.',
  },
];

const OUTLET_STYLE: Record<
  Outlet,
  {
    bg: string;
    masthead: string;
    mastheadFont: string;
    headlineFont: string;
    topRuleColor?: string;
    navBg?: string;
  }
> = {
  FT: {
    bg: '#FFF1E5',
    masthead: 'FINANCIAL TIMES',
    mastheadFont: 'Georgia, "Times New Roman", serif',
    headlineFont: 'Georgia, "Times New Roman", serif',
  },
  NYT: {
    bg: '#F8F8F6',
    masthead: 'The New York Times',
    mastheadFont: '"Palatino Linotype", Georgia, serif',
    headlineFont: 'Georgia, "Times New Roman", serif',
  },
  BBG: {
    bg: '#F4F6F9',
    masthead: 'Bloomberg',
    mastheadFont: '"Helvetica Neue", Arial, sans-serif',
    headlineFont: '"Helvetica Neue", Arial, sans-serif',
    navBg: '#28327A',
  },
  WSJ: {
    bg: '#F7F6F2',
    masthead: 'THE WALL STREET JOURNAL.',
    mastheadFont: 'Georgia, "Times New Roman", serif',
    headlineFont: 'Georgia, "Times New Roman", serif',
  },
  ECON: {
    bg: '#FAF9F6',
    masthead: 'The Economist',
    mastheadFont: 'Georgia, serif',
    headlineFont: '"Helvetica Neue", Georgia, serif',
    topRuleColor: '#E3120B',
  },
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Frames 0..22: initial FT headline draws yellow highlight over "AI Agents"
  // Frames 22..148: rapid match-cuts across slides 1..10 (~12.6 frames per cut)
  // Frames 148..180: surrounding newspaper fades & blurs out, isolating "AI Agents"
  const slideIdx =
    f < 22
      ? 0
      : Math.min(SLIDES.length - 1, 1 + Math.floor(((f - 22) / 126) * (SLIDES.length - 1)));

  const slide = SLIDES[slideIdx];
  const st = OUTLET_STYLE[slide.outlet];

  const highlightSweep = interpolate(f, [4, 15], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  const isolateProgress = interpolate(f, [144, 168], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const contextOpacity = 1 - isolateProgress * 0.94;
  const contextBlur = isolateProgress * 5;

  // Subtle camera push-in across the sequence
  const zoom = interpolate(f, [0, 150, 180], [1, 1.035, 1.05], CLAMP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isolateProgress > 0.5 ? '#F5F5F3' : st.bg,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: st.bg,
          opacity: 1 - isolateProgress * 0.7,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom.toFixed(4)})`,
          transformOrigin: '640px 356px',
        }}
      >
        {/* Newspaper Masthead & Chrome */}
        <div
          style={{
            opacity: contextOpacity,
            filter: contextBlur > 0.1 ? `blur(${contextBlur.toFixed(2)}px)` : undefined,
          }}
        >
          {st.topRuleColor && (
            <div style={{height: 5, width: '100%', backgroundColor: st.topRuleColor}} />
          )}

          {st.navBg ? (
            <div
              style={{
                height: 52,
                background: 'linear-gradient(90deg, #1E2460 0%, #3F4B9E 100%)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 84px',
                color: '#FFFFFF',
                fontFamily: st.mastheadFont,
              }}
            >
              <span style={{fontSize: 23, fontWeight: 800, letterSpacing: -0.5}}>
                {st.masthead}
              </span>
              <span style={{marginLeft: 32, fontSize: 12, opacity: 0.75}}>
                Markets &nbsp;·&nbsp; Technology &nbsp;·&nbsp; AI &nbsp;·&nbsp; Opinion
              </span>
            </div>
          ) : (
            <div
              style={{
                paddingTop: 34,
                paddingBottom: 14,
                margin: '0 90px',
                borderBottom: '1px solid rgba(30, 30, 28, 0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: st.mastheadFont,
              }}
            >
              <span style={{fontSize: 11, color: '#777', letterSpacing: 1.2}}>
                EDITION · 2026
              </span>
              <span
                style={{
                  fontSize: slide.outlet === 'NYT' ? 30 : 25,
                  fontWeight: 700,
                  letterSpacing: slide.outlet === 'FT' || slide.outlet === 'WSJ' ? 3.5 : 0.4,
                  fontStyle: slide.outlet === 'NYT' ? 'italic' : 'normal',
                  color: '#1D1D1B',
                }}
              >
                {st.masthead}
              </span>
              <span
                style={{
                  fontSize: 11,
                  padding: '4px 10px',
                  backgroundColor: '#222',
                  color: '#FFF',
                  borderRadius: 2,
                  fontFamily: 'sans-serif',
                }}
              >
                Subscribe
              </span>
            </div>
          )}

          {/* Kicker above headline */}
          <div
            style={{
              position: 'absolute',
              top: 288,
              left: 0,
              width: 1280,
              textAlign: 'center',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: st.topRuleColor ?? '#8C3B2B',
              fontFamily: '"Helvetica Neue", Arial, sans-serif',
            }}
          >
            {slide.kicker}
          </div>
        </div>

        {/* Center-locked Match-Cut Headline: "AI Agents" anchored strictly at x=640, y=356 */}
        <div
          style={{
            position: 'absolute',
            top: 326,
            left: 0,
            width: 1280,
            height: 60,
            display: 'flex',
            alignItems: 'center',
            fontFamily: st.headlineFont,
            fontSize: 34,
            fontWeight: 700,
            color: '#161614',
            letterSpacing: -0.4,
          }}
        >
          {/* Left wing ending right at the locked center keyword */}
          <div
            style={{
              flex: 1,
              textAlign: 'right',
              paddingRight: 10,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              opacity: contextOpacity,
              filter: contextBlur > 0.1 ? `blur(${contextBlur.toFixed(2)}px)` : undefined,
            }}
          >
            {slide.before}
          </div>

          {/* Locked keyword box */}
          <div
            style={{
              position: 'relative',
              padding: '3px 10px',
              flexShrink: 0,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 2,
                bottom: 2,
                width: `${(highlightSweep * 100).toFixed(1)}%`,
                backgroundColor: '#FBE116',
                borderRadius: 2,
                boxShadow:
                  isolateProgress > 0.2
                    ? `0 8px 26px rgba(245, 210, 10, ${(0.32 * isolateProgress).toFixed(3)})`
                    : undefined,
              }}
            />
            <span style={{position: 'relative', zIndex: 1, color: '#141412'}}>
              AI Agents
            </span>
          </div>

          {/* Right wing starting right after the locked center keyword */}
          <div
            style={{
              flex: 1,
              textAlign: 'left',
              paddingLeft: 8,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              opacity: contextOpacity,
              filter: contextBlur > 0.1 ? `blur(${contextBlur.toFixed(2)}px)` : undefined,
            }}
          >
            {slide.after}
          </div>
        </div>

        {/* Sub-headline deck & 2-column body text skeleton */}
        <div
          style={{
            position: 'absolute',
            top: 408,
            left: 310,
            width: 660,
            opacity: contextOpacity,
            filter: contextBlur > 0.1 ? `blur(${contextBlur.toFixed(2)}px)` : undefined,
            fontFamily: st.headlineFont,
          }}
        >
          <div
            style={{
              fontSize: 15.5,
              lineHeight: 1.45,
              color: '#4E4D49',
              textAlign: 'center',
              paddingBottom: 18,
              borderBottom: '1px solid rgba(0,0,0,0.1)',
            }}
          >
            {slide.deck}
          </div>

          <div
            style={{
              marginTop: 20,
              display: 'flex',
              gap: 28,
            }}
          >
            {[0, 1].map((col) => (
              <div
                key={col}
                style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 9}}
              >
                {[96, 100, 92, 88, 95, 74].map((w, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: `${w}%`,
                      height: 7,
                      borderRadius: 2,
                      backgroundColor: 'rgba(40, 40, 36, 0.12)',
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Vox documentary paper vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 88% 84% at 50% 50%, transparent 58%, rgba(20, 20, 18, 0.08) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
