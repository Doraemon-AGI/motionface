import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 小猫加工厂 (Espresso Cat Coat Factory)
 * 1440×1920 / 30fps / 3600 frames (120.0s)
 *
 * Playful Klein-blue (#1C4BFF) flat-vector assembly line comedy:
 * Pure white kittens step along a conveyor belt under an oversized navy espresso machine.
 * As roasted beans drop into the hopper and the pressure gauge climbs, the espresso spout
 * and steam wand paint each kitten into a unique cat breed (Tuxedo, Ginger Tabby, Calico,
 * Cow Cat, Siamese, Black Cat, Blue British Shorthair...) and add its portrait badge to
 * the growing collector grid below the belt.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

type Coat = {name: string; body: string; patch1?: string; patch2?: string; ears: string};

const COATS: Coat[] = [
  {name: '奶牛猫', body: '#FFFFFF', patch1: '#374151', patch2: '#1F2937', ears: '#374151'},
  {name: '橘猫', body: '#F59E0B', patch1: '#D97706', ears: '#D97706'},
  {name: '三花猫', body: '#FFFFFF', patch1: '#EA580C', patch2: '#1F2937', ears: '#EA580C'},
  {name: '黑猫', body: '#1F2937', ears: '#111827'},
  {name: '暹罗猫', body: '#F5E6D3', patch1: '#4A3525', ears: '#4A3525'},
  {name: '蓝猫', body: '#94A3B8', patch1: '#64748B', ears: '#64748B'},
  {name: '美短虎斑', body: '#E2E8F0', patch1: '#475569', patch2: '#64748B', ears: '#475569'},
  {name: '焦糖布偶', body: '#FAF3E8', patch1: '#92400E', ears: '#78350F'},
  {name: '白手套', body: '#334155', patch1: '#FFFFFF', ears: '#1E293B'},
  {name: '奶茶猫', body: '#FDE68A', patch1: '#D97706', ears: '#B45309'},
  {name: '玳瑁猫', body: '#451A03', patch1: '#F59E0B', patch2: '#B45309', ears: '#451A03'},
  {name: '银渐层', body: '#F1F5F9', patch1: '#CBD5E1', ears: '#94A3B8'},
];

const CatSprite: React.FC<{x: number; y: number; coat: Coat | null; walkPhase: number}> = ({
  x,
  y,
  coat,
  walkPhase,
}) => {
  const body = coat ? coat.body : '#FFFFFF';
  const ear = coat ? coat.ears : '#FFFFFF';
  const bob = Math.abs(Math.sin(walkPhase)) * 7;

  return (
    <g transform={`translate(${x.toFixed(1)}, ${(y - bob).toFixed(1)})`}>
      {/* Tail */}
      <path d="M -86 -10 Q -122 -54 -102 -84" fill="none" stroke={body} strokeWidth={18} strokeLinecap="round" />
      {/* Legs */}
      <rect x={-56} y={24} width={18} height={36} rx={9} fill={body} />
      <rect x={-20} y={24} width={18} height={36} rx={9} fill={body} />
      <rect x={28} y={24} width={18} height={36} rx={9} fill={body} />
      <rect x={60} y={24} width={18} height={36} rx={9} fill={body} />
      {/* Body */}
      <rect x={-82} y={-46} width={164} height={86} rx={42} fill={body} />
      {/* Coat Patches */}
      {coat?.patch1 && <ellipse cx={-26} cy={-16} rx={34} ry={26} fill={coat.patch1} />}
      {coat?.patch2 && <ellipse cx={28} cy={-26} rx={24} ry={20} fill={coat.patch2} />}
      {/* Head */}
      <g transform="translate(74, -46)">
        <polygon points="-32,-30 -40,-72 -6,-46" fill={ear} />
        <polygon points="32,-30 40,-72 6,-46" fill={ear} />
        <circle r={48} fill={body} />
        {coat?.patch1 && <circle cx={14} cy={-12} r={22} fill={coat.patch1} opacity={0.85} />}
        {/* Cute Eyes & Nose */}
        <circle cx={-14} cy={-4} r={5.5} fill={body === '#1F2937' ? '#FDE047' : '#111827'} />
        <circle cx={16} cy={-4} r={5.5} fill={body === '#1F2937' ? '#FDE047' : '#111827'} />
        <polygon points="0,4 -6,12 6,12" fill="#F472B6" />
      </g>
    </g>
  );
};

const CatBadge: React.FC<{x: number; y: number; coat: Coat}> = ({x, y, coat}) => (
  <g transform={`translate(${x}, ${y})`}>
    <polygon points="-24,-18 -28,-48 -4,-28" fill={coat.ears} />
    <polygon points="24,-18 28,-48 4,-28" fill={coat.ears} />
    <circle r={34} fill={coat.body} stroke="#0F172A" strokeWidth={3} />
    {coat.patch1 && <circle cx={10} cy={-8} r={14} fill={coat.patch1} opacity={0.88} />}
    <circle cx={-10} cy={-2} r={4} fill={coat.body === '#1F2937' ? '#FDE047' : '#111827'} />
    <circle cx={10} cy={-2} r={4} fill={coat.body === '#1F2937' ? '#FDE047' : '#111827'} />
    <circle cx={0} cy={8} r={3} fill="#F472B6" />
  </g>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Each cat processing cycle takes 240 frames (15 cats across 3600 frames)
  const CYCLE = 240;
  const catIdx = Math.floor(f / CYCLE);
  const lf = f % CYCLE;
  const activeCoat = COATS[catIdx % COATS.length];

  // Cat walks from left (x=-140) -> stops under machine (x=700) -> gets brewed/painted -> exits right (x=1620)
  const catX =
    lf < 68
      ? interpolate(lf, [0, 68], [-140, 700], {...CLAMP, easing: Easing.out(Easing.cubic)})
      : lf < 176
        ? 700
        : interpolate(lf, [176, 240], [700, 1620], {...CLAMP, easing: Easing.in(Easing.cubic)});

  const isBrewing = lf >= 76 && lf < 166;
  const painted = lf >= 132;
  const gaugeDeg = isBrewing ? interpolate(lf, [76, 128, 166], [-110, 85, -110], CLAMP) : -110;
  const beltTick = (f * 6) % 60;
  const collectedCount = Math.min(12, catIdx + (lf >= 190 ? 1 : 0));

  return (
    <AbsoluteFill style={{backgroundColor: '#1C4BFF', overflow: 'hidden'}}>
      <svg width={1440} height={1920} viewBox="0 0 1440 1920">
        {/* ================= OVERSIZED NAVY ESPRESSO MACHINE ================= */}
        <g transform="translate(720, 650)">
          {/* Top Bean Hopper */}
          <polygon points="-240,-440 -90,-440 -120,-345 -210,-345" fill="#182C61" stroke="#0B1638" strokeWidth={6} />
          {/* Coffee Beans Dropping into Hopper */}
          {lf >= 50 && lf < 105 &&
            [0, 1, 2, 3].map((b) => (
              <ellipse
                key={b}
                cx={-180 + b * 22}
                cy={-490 + ((lf - 50) * 4 + b * 18) % 120}
                rx={12}
                ry={8}
                fill={activeCoat.patch1 || '#78350F'}
              />
            ))}

          {/* Main Machine Upper Housing */}
          <rect x={-350} y={-345} width={700} height={240} rx={28} fill="#182C61" stroke="#0B1638" strokeWidth={8} />
          {/* Back Cavity Column */}
          <rect x={-315} y={-105} width={630} height={470} fill="#12214A" stroke="#0B1638" strokeWidth={8} />
          {/* Drip Tray Base */}
          <rect x={-355} y={345} width={710} height={68} rx={12} fill="#DCE6F7" stroke="#0B1638" strokeWidth={8} />

          {/* Pressure Gauge Dial */}
          <circle cx={0} cy={-225} r={86} fill="#F8FAFC" stroke="#0B1638" strokeWidth={8} />
          <line
            x1={0}
            y1={-225}
            x2={Math.cos(((gaugeDeg - 90) * Math.PI) / 180) * 58}
            y2={-225 + Math.sin(((gaugeDeg - 90) * Math.PI) / 180) * 58}
            stroke="#1E3A8A"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <circle cx={0} cy={-225} r={12} fill="#1E3A8A" />

          {/* Control Buttons & Steam Wand */}
          <circle cx={-195} cy={-225} r={22} fill="#93C5FD" />
          <circle cx={195} cy={-225} r={22} fill="#93C5FD" />
          <path d="M 245 -105 L 275 80 L 235 165" fill="none" stroke="#DCE6F7" strokeWidth={16} strokeLinecap="round" />

          {/* Brew Portafilter Spout */}
          <rect x={-90} y={-105} width={180} height={66} rx={12} fill="#E2E8F0" stroke="#0B1638" strokeWidth={6} />
          <rect x={-230} y={-82} width={150} height={24} rx={12} fill="#FDE68A" stroke="#0B1638" strokeWidth={5} />

          {/* Liquid Espresso / Coat Pour Stream */}
          {isBrewing && (
            <>
              <rect
                x={-10}
                y={-39}
                width={20}
                height={265}
                fill={activeCoat.patch1 || activeCoat.body}
                opacity={0.92}
              />
              {/* Steam puffs from wand */}
              {[0, 1, 2].map((p) => (
                <circle
                  key={p}
                  cx={215 - p * 22}
                  cy={175 + p * 18}
                  r={14 + ((f + p * 9) % 14)}
                  fill="#FFFFFF"
                  opacity={0.55}
                />
              ))}
            </>
          )}
        </g>

        {/* ================= CAT ON CONVEYOR BELT ================= */}
        <CatSprite
          x={catX}
          y={1000}
          coat={painted ? activeCoat : null}
          walkPhase={lf < 68 || lf >= 176 ? f * 0.45 : 0}
        />

        {/* Waiting White Kitten Peeking on Far Left */}
        <CatSprite x={48} y={1000} coat={null} walkPhase={0} />

        {/* ================= CONVEYOR BELT ================= */}
        <rect x={0} y={1054} width={1440} height={38} fill="#0F172A" />
        <rect x={0} y={1062} width={1440} height={22} fill="#E2E8F0" />
        {Array.from({length: 26}, (_, i) => (
          <circle
            key={i}
            cx={(i * 60 + beltTick) % 1480 - 20}
            cy={1073}
            r={7}
            fill="#1E3A8A"
          />
        ))}

        {/* ================= COLLECTED CAT BREED GALLERY BELOW BELT ================= */}
        {Array.from({length: collectedCount}, (_, i) => {
          const row = Math.floor(i / 6);
          const col = i % 6;
          return (
            <CatBadge
              key={i}
              x={395 + col * 130}
              y={1210 + row * 124}
              coat={COATS[i % COATS.length]}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
