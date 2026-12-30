import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 财务卡片巡游
 * 720×1280 / 60fps / 360 frames (6.0s)
 *
 * Forest-green & lime-glow moving light field (#0D2B14 -> #27581E) with a 3D spatial
 * camera touring three crisp SaaS finance UI cards ("Track Income", "Manage Invoices",
 * "Organize Transactions") before pulling back to reveal the full 6-card constellation
 * around "Understand Business".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';

const kf = (f: number, inp: number[], out: number[]) =>
  interpolate(f, inp, out, {...CLAMP, easing: Easing.inOut(Easing.cubic)});

const IncomeCard: React.FC = () => (
  <div
    style={{
      width: 560,
      padding: '28px 30px',
      borderRadius: 24,
      backgroundColor: '#FCFDF9',
      boxShadow: '0 24px 60px rgba(4, 22, 8, 0.45)',
      boxSizing: 'border-box',
      color: '#182419',
    }}
  >
    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 22}}>
      <span style={{fontSize: 20, fontWeight: 700}}>Top Income Sources</span>
      <span style={{fontSize: 15, color: '#7A867B'}}>View All &gt;</span>
    </div>
    {[
      {name: 'Acme Corp', amt: '+$50,268', w: '92%'},
      {name: 'Gamma LLC', amt: '+$41,831', w: '76%'},
      {name: 'Beta Studio', amt: '+$34,572', w: '62%'},
    ].map((row) => (
      <div key={row.name} style={{marginBottom: 18}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 600}}>
          <span>{row.name}</span>
          <span>{row.amt}</span>
        </div>
        <div
          style={{
            marginTop: 8,
            height: 7,
            borderRadius: 4,
            backgroundColor: '#E9EFE6',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: row.w,
              height: '100%',
              borderRadius: 4,
              background: 'linear-gradient(90deg, #9EE83F, #C9FA64)',
            }}
          />
        </div>
      </div>
    ))}
  </div>
);

const InvoiceCard: React.FC = () => (
  <div
    style={{
      width: 560,
      padding: '30px 32px',
      borderRadius: 24,
      backgroundColor: '#FCFDF9',
      boxShadow: '0 24px 60px rgba(4, 22, 8, 0.45)',
      boxSizing: 'border-box',
      color: '#182419',
    }}
  >
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <span style={{fontSize: 22, fontWeight: 700}}>Rivera Creative</span>
      <span style={{fontSize: 18, fontWeight: 700, letterSpacing: 1, color: '#4B584D'}}>
        INVOICE
      </span>
    </div>
    <div style={{display: 'flex', gap: 56, marginTop: 22, fontSize: 13.5, lineHeight: 1.5}}>
      <div>
        <div style={{color: '#849085'}}>Bill to</div>
        <div style={{fontWeight: 700}}>Acme Corp</div>
        <div>New York, NY</div>
      </div>
      <div>
        <div style={{color: '#849085'}}>From</div>
        <div style={{fontWeight: 700}}>Alex Rivera</div>
        <div>San Francisco, CA</div>
      </div>
    </div>
    <div
      style={{
        marginTop: 24,
        paddingTop: 14,
        borderTop: '1px solid #E6ECE3',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 15,
      }}
    >
      <span>Brand identity design</span>
      <span style={{fontWeight: 600}}>$2,500</span>
    </div>
    <div
      style={{
        marginTop: 22,
        paddingTop: 12,
        borderTop: '1.5px solid #D5DDD2',
        textAlign: 'right',
        fontSize: 20,
        fontWeight: 800,
      }}
    >
      Total &nbsp;$2,500
    </div>
  </div>
);

const TransactionsCard: React.FC = () => (
  <div
    style={{
      width: 560,
      padding: '28px 30px',
      borderRadius: 24,
      backgroundColor: '#FCFDF9',
      boxShadow: '0 24px 60px rgba(4, 22, 8, 0.45)',
      boxSizing: 'border-box',
      color: '#182419',
    }}
  >
    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 18}}>
      <span style={{fontSize: 20, fontWeight: 700}}>Recent Transactions</span>
      <span style={{fontSize: 15, color: '#7A867B'}}>View All</span>
    </div>
    {[
      {name: 'Gamma LLC', amt: '+$4,249', pos: true},
      {name: 'SaaS', amt: '-$143', pos: false},
      {name: 'Beta Studio', amt: '+$1,956', pos: true},
      {name: 'Marketing', amt: '-$381', pos: false},
      {name: 'Acme Corp', amt: '+$4,757', pos: true},
    ].map((tx) => (
      <div
        key={tx.name}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 0',
          borderBottom: '1px solid #EEF2EC',
          fontSize: 16,
          fontWeight: 600,
        }}
      >
        <span>{tx.name}</span>
        <span style={{color: tx.pos ? '#1D5E2A' : '#C9483B'}}>{tx.amt}</span>
      </div>
    ))}
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // World stage is 2000x2000; camera pans & zooms across the 3 hero cards then pulls out to overview
  // Card 1 at (620, 460), Card 2 at (1360, 880), Card 3 at (640, 1340)
  const camX = interpolate(
    f,
    [0, 36, 108, 134, 184, 212, 256, 290, 360],
    [980, 620, 620, 1360, 1360, 640, 640, 1000, 1000],
    CLAMP,
  );
  const camY = interpolate(
    f,
    [0, 36, 108, 134, 184, 212, 256, 290, 360],
    [960, 450, 450, 870, 870, 1330, 1330, 960, 960],
    CLAMP,
  );
  const camScale = interpolate(
    f,
    [0, 36, 108, 121, 134, 184, 198, 212, 256, 292, 360],
    [0.54, 1.04, 1.04, 0.92, 1.06, 1.06, 0.92, 1.04, 1.04, 0.45, 0.44],
    CLAMP,
  );
  const camRot = interpolate(
    f,
    [0, 36, 108, 134, 184, 212, 256, 292, 360],
    [-6, 2, 1, -2, -1, 5, 4, 0, 0],
    CLAMP,
  );

  // Whip-pan subtle motion blur during fast camera transitions
  const whip =
    interpolate(f, [108, 121, 134], [0, 5, 0], CLAMP) +
    interpolate(f, [184, 198, 212], [0, 5, 0], CLAMP);

  const title1 = kf(f, [32, 48], [0, 1]);
  const title2 = kf(f, [128, 148], [0, 1]);
  const title3 = kf(f, [206, 224], [0, 1]);
  const overviewIn = kf(f, [282, 306], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B2410',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Forest green & fluorescent lime moving light field */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle 680px at ${(48 + Math.sin(f * 0.03) * 18).toFixed(1)}% ${(38 + Math.cos(f * 0.025) * 16).toFixed(1)}%, #387B28 0%, #194517 48%, #091E0D 100%)`,
        }}
      />

      {/* 3D Camera World */}
      <div
        style={{
          position: 'absolute',
          left: 360,
          top: 640,
          width: 0,
          height: 0,
          filter: whip > 0.2 ? `blur(${whip.toFixed(1)}px)` : undefined,
          transform: `scale(${camScale.toFixed(4)}) rotate(${camRot.toFixed(2)}deg) translate(${(-camX).toFixed(1)}px, ${(-camY).toFixed(1)}px)`,
        }}
      >
        {/* Card 1: Track Income */}
        <div style={{position: 'absolute', left: 340, top: 280}}>
          <div
            style={{
              marginBottom: 24,
              textAlign: 'center',
              fontSize: 54,
              fontWeight: 800,
              color: '#CCF966',
              textShadow: '0 0 28px rgba(190, 255, 85, 0.45)',
              opacity: title1 * (1 - overviewIn),
              transform: `translateY(${((1 - title1) * 18).toFixed(1)}px)`,
            }}
          >
            Track Income
          </div>
          <IncomeCard />
        </div>

        {/* Card 2: Manage Invoices */}
        <div style={{position: 'absolute', left: 1080, top: 670}}>
          <div
            style={{
              marginBottom: 24,
              textAlign: 'center',
              fontSize: 54,
              fontWeight: 800,
              color: '#CCF966',
              textShadow: '0 0 28px rgba(190, 255, 85, 0.45)',
              opacity: title2 * (1 - overviewIn),
              transform: `translateY(${((1 - title2) * 18).toFixed(1)}px)`,
            }}
          >
            Manage Invoices
          </div>
          <InvoiceCard />
        </div>

        {/* Card 3: Organize Transactions */}
        <div style={{position: 'absolute', left: 360, top: 1120, transform: 'rotate(-4deg)'}}>
          <div
            style={{
              marginBottom: 24,
              textAlign: 'center',
              fontSize: 50,
              fontWeight: 800,
              color: '#CCF966',
              textShadow: '0 0 28px rgba(190, 255, 85, 0.45)',
              opacity: title3 * (1 - overviewIn),
              transform: `translateY(${((1 - title3) * 18).toFixed(1)}px)`,
            }}
          >
            Organize Transactions
          </div>
          <TransactionsCard />
        </div>

        {/* Auxiliary Donut Chart mini-card visible during camera sweeps & finale */}
        <div
          style={{
            position: 'absolute',
            left: 95,
            top: 410,
            width: 210,
            height: 230,
            borderRadius: 22,
            backgroundColor: '#FCFDF9',
            boxShadow: '0 18px 42px rgba(0,0,0,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width={150} height={150} viewBox="0 0 150 150">
            <circle cx={75} cy={75} r={52} fill="none" stroke="#8EE53F" strokeWidth={15} />
            <circle
              cx={75}
              cy={75}
              r={52}
              fill="none"
              stroke="#4885F4"
              strokeWidth={15}
              strokeDasharray="110 300"
            />
            <text x={75} y={80} textAnchor="middle" fontSize={18} fontWeight={800} fill="#182419">
              $13,672
            </text>
          </svg>
        </div>
      </div>

      {/* Finale Center Headline: "Understand Business" */}
      {overviewIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 560,
            width: 720,
            textAlign: 'center',
            opacity: overviewIn,
            transform: `scale(${(0.92 + 0.08 * overviewIn).toFixed(3)})`,
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.14,
              color: '#D4FA72',
              textShadow: '0 0 32px rgba(196, 255, 92, 0.5)',
            }}
          >
            Understand
            <br />
            Business
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
