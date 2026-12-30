import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Looksrare NFT Cards · Remotion 复刻
 * 960×720 / 30fps / 232 frames (7.73s)
 *
 * Pure black stage where a deck of silver-framed PFP NFT cards fans out from top-left
 * into a sweeping curved poker-hand arc (frames 0..112), then pivots smoothly into a
 * diagonal bottom-left -> top-right cascading waterfall stack (frames 112..232).
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';

const CARDS = [
  {collection: 'AZUKI', id: '#9402', bg: '#7EA8D8', hair: '#2E3A59', face: '#F5D6C6', accent: '#E55353'},
  {collection: 'DOODLES', id: '#2184', bg: '#F7D08A', hair: '#FF8BA7', face: '#FFEBD6', accent: '#5BC0EB'},
  {collection: 'BORED APE', id: '#7741', bg: '#A5D8FF', hair: '#8D5B4C', face: '#C69C72', accent: '#F4A261'},
  {collection: 'CLONE X', id: '#1039', bg: '#D8B4F8', hair: '#F8F9FA', face: '#E5C1B8', accent: '#7209B7'},
  {collection: 'MOONBIRDS', id: '#4510', bg: '#95D5B2', hair: '#354F52', face: '#CAD2C5', accent: '#FFB703'},
  {collection: 'PUDGY', id: '#8821', bg: '#BDE0FE', hair: '#1D3557', face: '#FFFFFF', accent: '#FB8500'},
  {collection: 'COOL CATS', id: '#3095', bg: '#FFC8DD', hair: '#4895EF', face: '#90E0EF', accent: '#F72585'},
  {collection: 'MEEBIT', id: '#6120', bg: '#CDB4DB', hair: '#6D597A', face: '#EAAC8B', accent: '#3A86FF'},
  {collection: 'CHROMIE', id: '#0512', bg: '#B8E0D2', hair: '#264653', face: '#E9C46A', accent: '#E76F51'},
  {collection: 'CRYPTOPUNK', id: '#3100', bg: '#648596', hair: '#222222', face: '#71B2C9', accent: '#2EC4B6'},
  {collection: 'DEGODS', id: '#5923', bg: '#F2CC8F', hair: '#E07A5F', face: '#F4F1DE', accent: '#3D405B'},
  {collection: 'MAYC', id: '#1988', bg: '#B5E48C', hair: '#52B788', face: '#D9ED92', accent: '#184E77'},
  {collection: 'OTHERDEED', id: '#4407', bg: '#A9DEF9', hair: '#4EA8DE', face: '#EDF2FB', accent: '#7400B8'},
  {collection: 'BEANZOfficial', id: '#7231', bg: '#FFCFD2', hair: '#C9184A', face: '#FF758F', accent: '#FF4D6D'},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Phase 1 (0..38): Deck flies in & fans into curved arch
  const fanIn = interpolate(f, [0, 38], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  // Phase 2 (110..146): Curved arch morphs into diagonal bottom-left -> top-right cascade
  const diagMorph = interpolate(f, [110, 146], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  // Gentle breathing drift during holds
  const drift = Math.sin(f * 0.05) * 6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {CARDS.map((card, i) => {
        const n = CARDS.length;
        const u = i / (n - 1); // 0 .. 1

        // Start stacked deck position at top-left
        const stackX = 110 + i * 2.5;
        const stackY = 120 + i * 1.8;
        const stackRot = -26;

        // Curved poker-fan pose (top-left sweeping clockwise down to bottom-right)
        const arcAngle = (-82 + u * 68) * (Math.PI / 180);
        const arcR = 540;
        const fanX = 240 + Math.cos(arcAngle) * arcR + u * 260;
        const fanY = 665 + Math.sin(arcAngle) * arcR + drift * (0.5 + u * 0.5);
        const fanRot = -4 + u * 54;

        // Diagonal cascade pose (bottom-left -> top-right)
        const diagX = 185 + u * 620;
        const diagY = 675 - u * 575 + drift * 0.4;
        const diagRot = -42;

        const x1 = interpolate(fanIn, [0, 1], [stackX, fanX]);
        const y1 = interpolate(fanIn, [0, 1], [stackY, fanY]);
        const r1 = interpolate(fanIn, [0, 1], [stackRot, fanRot]);

        const cx = interpolate(diagMorph, [0, 1], [x1, diagX]);
        const cy = interpolate(diagMorph, [0, 1], [y1, diagY]);
        const rot = interpolate(diagMorph, [0, 1], [r1, diagRot]);
        const sc = interpolate(fanIn, [0, 1], [0.58, 0.96]);

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              left: cx,
              top: cy,
              width: 240,
              height: 336,
              borderRadius: 16,
              background: 'linear-gradient(145deg, #F3F5F8 0%, #D7DCE4 100%)',
              boxShadow: '-12px 14px 28px rgba(0, 0, 0, 0.62), inset 0 0 0 1.5px #FFFFFF',
              padding: '12px 12px 14px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transform: `translate(-50%, -50%) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`,
              zIndex: i + 1,
            }}
          >
            {/* Top marketplace chip */}
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: 8,
                  backgroundColor: '#111827',
                  color: '#34D399',
                  fontSize: 9.5,
                  fontWeight: 700,
                }}
              >
                ◆ LOOKSRARE
              </span>
              <span style={{fontSize: 10, fontWeight: 700, color: '#4B5563'}}>ETH 4.2</span>
            </div>

            {/* Stylized PFP NFT Avatar Artwork */}
            <div
              style={{
                width: '100%',
                height: 224,
                borderRadius: 10,
                backgroundColor: card.bg,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <svg width={216} height={224} viewBox="0 0 216 224">
                <circle cx={165} cy={48} r={42} fill="rgba(255,255,255,0.24)" />
                {/* Shoulders */}
                <path d="M 32 224 Q 108 158 184 224 Z" fill={card.accent} />
                {/* Head */}
                <rect x={66} y={64} width={84} height={98} rx={38} fill={card.face} />
                {/* Hair / Cap */}
                <path d="M 60 98 Q 108 32 156 98 L 152 72 Q 108 42 64 72 Z" fill={card.hair} />
                {/* Visor / Sunglasses */}
                <rect x={76} y={102} width={66} height={18} rx={6} fill="#18181B" />
                <rect x={82} y={106} width={22} height={6} rx={2} fill="#FFFFFF" opacity={0.65} />
              </svg>
            </div>

            {/* Bottom Collection Metadata */}
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <div>
                <div style={{fontSize: 11.5, fontWeight: 800, color: '#111827', letterSpacing: 0.4}}>
                  {card.collection}
                </div>
                <div style={{fontSize: 10, color: '#6B7280', fontWeight: 600}}>
                  Verified Collection
                </div>
              </div>
              <div style={{fontSize: 13, fontWeight: 800, color: '#1F2937'}}>{card.id}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
