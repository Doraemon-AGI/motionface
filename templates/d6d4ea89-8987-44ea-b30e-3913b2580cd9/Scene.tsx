import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Finqube · 完整产品演绎
 * 720×1280 / 60fps / 2722 frames (45.4s)
 *
 * High-energy lime-glow & deep forest-dark SaaS product film:
 * 1 (0..380): Bright luminous canvas with lime pill "Creator".
 * 2 (380..760): Cascading 3D neon-green ".XLS" cubes & client invoice chat clutter.
 * 3 (760..1180): Sleek dark-mode Finqube Dashboard ($18,271 Income / $13,271 Expenses / $5,000 Profit).
 * 4 (1180..1580): Forest-dark orbiting ecosystem ring "Built For" (Creators, Freelancers, Consultants).
 * 5 (1580..1980): Crisp "Organize Transactions" card & "The Best Part? Dark Mode" reveal.
 * 6 (1980..2360): Floating cards -> "That too at" -> "∞ Lifetime Access".
 * 7 (2360..2722): Grand CTA finale "⚡ finqube · Join the Waitlist · www.finqube.one · Join Now".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
const LIME = '#B7FA52';

const FinqubeDashboard: React.FC<{scale?: number}> = ({scale = 1}) => (
  <div
    style={{
      width: 610,
      height: 390,
      borderRadius: 24,
      backgroundColor: '#111612',
      border: '2px solid rgba(183, 250, 82, 0.35)',
      boxShadow: '0 28px 65px rgba(8, 26, 8, 0.45)',
      padding: 26,
      boxSizing: 'border-box',
      color: '#F4F7F2',
      transform: `scale(${scale})`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
  >
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <span style={{fontSize: 18, fontWeight: 800, color: LIME}}>⚡ finqube</span>
      <span style={{fontSize: 13, color: '#869688'}}>Dashboard · Live</span>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14}}>
      {[
        {lbl: 'Total Income', val: '$18,271', col: '#F8FAFC'},
        {lbl: 'Total Expenses', val: '$13,271', col: '#CBD5E1'},
        {lbl: 'Net Profit', val: '$5,000', col: LIME},
      ].map((m) => (
        <div key={m.lbl} style={{backgroundColor: '#1A221B', borderRadius: 14, padding: 14}}>
          <div style={{fontSize: 11, color: '#869688'}}>{m.lbl}</div>
          <div style={{fontSize: 24, fontWeight: 900, color: m.col, marginTop: 6}}>{m.val}</div>
        </div>
      ))}
    </div>
    <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
      <div style={{flex: 1, height: 142, borderRadius: 14, backgroundColor: '#182019', padding: 14, display: 'flex', alignItems: 'flex-end', gap: 10}}>
        {[48, 72, 62, 95, 82, 110, 96].map((h, i) => (
          <div key={i} style={{flex: 1, height: h, borderRadius: 5, backgroundColor: i === 5 ? LIME : '#2E5C26'}} />
        ))}
      </div>
      <div
        style={{
          width: 142,
          height: 142,
          borderRadius: '50%',
          border: `14px solid ${LIME}`,
          borderRightColor: '#254D20',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 18,
          fontWeight: 900,
          boxSizing: 'border-box',
        }}
      >
        $13,271
      </div>
    </div>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const s =
    f < 360
      ? 0
      : f < 740
        ? 1
        : f < 1120
          ? 2
          : f < 1480
            ? 3
            : f < 1820
              ? 4
              : f < 2120
                ? 5
                : f < 2380
                  ? 6
                  : 7;

  const isDark = s === 1 || s === 3 || s === 4 || s === 6;

  return (
    <AbsoluteFill
      style={{
        background: isDark
          ? 'radial-gradient(circle at 50% 45%, #1A4216 0%, #091B0A 58%, #040B04 100%)'
          : 'radial-gradient(circle at 82% 22%, #D7FA9A 0%, #F4FBE8 46%, #FFFFFF 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: isDark ? '#F5FBF0' : '#142116',
      }}
    >
      {/* ================= 0: CREATOR OPENER ================= */}
      {s === 0 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              padding: '18px 66px',
              borderRadius: 18,
              backgroundColor: LIME,
              color: '#11220E',
              fontSize: 72,
              fontWeight: 900,
              boxShadow: '0 22px 54px rgba(132, 224, 34, 0.35)',
              transform: `scale(${spring({frame: f, fps, config: {damping: 12, stiffness: 130}}).toFixed(3)})`,
            }}
          >
            Creator
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 1: FALLING .XLS CUBES & CHAT CHAOS ================= */}
      {s === 1 && (
        <AbsoluteFill>
          {Array.from({length: 10}, (_, i) => {
            const y = (((f - 360) * 5.2 + i * 140) % 1400) - 80;
            const x = 90 + ((i * 157) % 540);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  width: 82,
                  height: 82,
                  borderRadius: 18,
                  background: 'linear-gradient(135deg, #4ADE80 0%, #15803D 100%)',
                  border: '2px solid #BBF7D0',
                  color: '#052E16',
                  fontSize: 22,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `rotate(${(f * 1.4 + i * 38).toFixed(0)}deg)`,
                  boxShadow: '0 14px 32px rgba(34, 197, 94, 0.35)',
                }}
              >
                XLS
              </div>
            );
          })}

          {/* Client invoice ping stack */}
          <div style={{position: 'absolute', left: 56, right: 56, bottom: 260, display: 'flex', flexDirection: 'column', gap: 22}}>
            {[
              {who: 'Client $$$', msg: 'Where is the invoice for last month?'},
              {who: 'Client $$', msg: 'Can you resend the updated PDF?'},
            ].map((c, i) => (
              <div
                key={c.who}
                style={{
                  backgroundColor: 'rgba(240, 253, 244, 0.94)',
                  color: '#142616',
                  borderRadius: 20,
                  padding: '22px 26px',
                  boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
                  transform: `translateX(${i * 18}px)`,
                }}
              >
                <div style={{fontSize: 16, fontWeight: 900, color: '#15803D'}}>{c.who}</div>
                <div style={{fontSize: 22, fontWeight: 600, marginTop: 6}}>{c.msg}</div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 2: DASHBOARD REVEAL ================= */}
      {s === 2 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <FinqubeDashboard scale={1.04} />
        </AbsoluteFill>
      )}

      {/* ================= 3: BUILT FOR ORBIT ================= */}
      {s === 3 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 54, fontWeight: 800, color: LIME}}>Built For</div>
          {['Creators', 'Designers', 'Freelancers', 'Consultants', 'Developers', 'Agencies'].map((role, i) => {
            const ang = (f - 1120) * 0.015 + (i * Math.PI * 2) / 6;
            const x = 360 + Math.cos(ang) * 245;
            const y = 640 + Math.sin(ang) * 245;
            return (
              <div
                key={role}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div style={{width: 56, height: 56, borderRadius: '50%', backgroundColor: '#F0FDF4', border: `4px solid ${LIME}`, boxShadow: `0 0 24px ${LIME}`}} />
                <div style={{fontSize: 18, fontWeight: 700, color: '#DCFCE7'}}>{role}</div>
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ================= 4: ORGANIZE TRANSACTIONS ================= */}
      {s === 4 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 36}}>
          <div style={{fontSize: 48, fontWeight: 900, color: LIME, transform: 'rotate(-6deg)'}}>
            Organize Transactions
          </div>
          <div style={{width: 580, borderRadius: 28, backgroundColor: '#FFFFFF', color: '#142116', padding: 34, boxSizing: 'border-box', boxShadow: '0 28px 65px rgba(0,0,0,0.45)'}}>
            <div style={{fontSize: 24, fontWeight: 800, marginBottom: 22}}>Recent Transactions</div>
            {[
              {name: 'Gamma LLC', amt: '+$4,249', pos: true},
              {name: 'Tools Subscription', amt: '-$143', pos: false},
              {name: 'Beta Studio', amt: '+$1,956', pos: true},
              {name: 'Marketing', amt: '-$381', pos: false},
              {name: 'Acme Corp', amt: '+$4,757', pos: true},
            ].map((tx) => (
              <div key={tx.name} style={{display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1.5px solid #E5E7EB', fontSize: 22, fontWeight: 700}}>
                <span>{tx.name}</span>
                <span style={{color: tx.pos ? '#15803D' : '#DC2626'}}>{tx.amt}</span>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 5: THE BEST PART? DARK MODE ================= */}
      {s === 5 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 44}}>
          <FinqubeDashboard scale={0.98} />
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: 66, fontWeight: 900, color: '#166534'}}>The Best Part?</div>
            <div style={{display: 'inline-block', marginTop: 14, padding: '10px 26px', borderRadius: 999, backgroundColor: LIME, fontSize: 26, fontWeight: 900}}>
              Dark Mode · Auto Sync
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 6: THAT TOO AT / LIFETIME ACCESS ================= */}
      {s === 6 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          {f < 2245 ? (
            <div style={{fontSize: 58, fontWeight: 800, color: LIME}}>That too at</div>
          ) : (
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: 72, color: LIME}}>∞</div>
              <div style={{fontSize: 78, fontWeight: 900, lineHeight: 1.08}}>
                Lifetime
                <br />
                Access
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================= 7: JOIN THE WAITLIST FINALE ================= */}
      {s === 7 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 36}}>
          <div style={{fontSize: 42, fontWeight: 900, color: '#142116'}}>⚡ finqube</div>
          <div style={{fontSize: 64, fontWeight: 900, letterSpacing: -1}}>Join the Waitlist</div>
          <FinqubeDashboard scale={0.95} />
          <div style={{textAlign: 'center', marginTop: 12}}>
            <div style={{fontSize: 22, color: '#4B5563', marginBottom: 18}}>www.finqube.one</div>
            <div
              style={{
                display: 'inline-block',
                padding: '18px 64px',
                borderRadius: 16,
                backgroundColor: '#111827',
                color: '#FFFFFF',
                fontSize: 30,
                fontWeight: 800,
                boxShadow: '0 16px 36px rgba(0,0,0,0.28)',
              }}
            >
              Join Now
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
