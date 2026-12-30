import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Xiaomi-18-Pro-Optics (徕卡双 2 亿超清影像系统)
 * 1920×1080 / 30fps / 900 frames (30.0s)
 *
 * Flagship smartphone optical keynote film on obsidian-cobalt backdrop (#040712):
 * 1 (0..180): Cobalt rear Leica dual-200MP camera island reveal ("徕卡双 2 亿 · Xiaomi 18 Pro").
 * 2 (180..360): Exploded 3D optical barrel diagram ("徕卡光学 Summilux 高速镜头 · 1G+6P 玻塑混合镜片组").
 * 3 (360..540): Main 200MP Light Fusion 960 1/1.28" emerald CMOS sensor & glass refraction cutaway.
 * 4 (540..720): Periscope telephoto 90° folded optical path ("潜望长焦 · 3.2 倍光学变焦 · 1/1.56\"").
 * 5 (720..815): Vibrant peacock-feather macro texture ("12 cm 长焦微距").
 * 6 (815..900): Dual-phone flagship hero finale ("Xiaomi 18 Pro · 徕卡双 2 亿超清影像系统").
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const a1 = f < 180;
  const a2 = f >= 180 && f < 360;
  const a3 = f >= 360 && f < 540;
  const a4 = f >= 540 && f < 720;
  const a5 = f >= 720 && f < 815;
  const a6 = f >= 815;

  const explodeP = interpolate(f, [188, 285], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const rayP = interpolate(f, [555, 655], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const finaleIn = interpolate(f, [818, 855], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 52% 48%, #0C1838 0%, #050914 62%, #020308 100%)',
        overflow: 'hidden',
        fontFamily: FONT,
        color: '#F8FAFC',
      }}
    >
      {/* ================= 1: LEICA DUAL 200MP CAMERA ISLAND ================= */}
      {a1 && (
        <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', padding: '0 140px', boxSizing: 'border-box'}}>
          {/* Angled Cobalt Smartphone Camera Island */}
          <div
            style={{
              width: 600,
              height: 600,
              borderRadius: 72,
              background: 'linear-gradient(145deg, #1E336E 0%, #0D1633 65%, #070B1A 100%)',
              border: '4px solid rgba(147, 197, 253, 0.35)',
              boxShadow: '0 40px 100px rgba(30, 64, 175, 0.45)',
              position: 'relative',
              transform: `rotate(${interpolate(f, [0, 180], [-14, -4], CLAMP).toFixed(1)}deg)`,
            }}
          >
            {/* 3 Multi-coated optical lenses */}
            {[
              {x: 170, y: 170},
              {x: 170, y: 420},
              {x: 420, y: 295},
            ].map((l, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: l.x,
                  top: l.y,
                  width: 190,
                  height: 190,
                  borderRadius: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'radial-gradient(circle at 35% 30%, #60A5FA 0%, #1E293B 35%, #020617 75%)',
                  border: '8px solid #334155',
                  boxShadow: 'inset 0 0 28px rgba(96, 165, 250, 0.5)',
                }}
              />
            ))}
            <div style={{position: 'absolute', right: 44, bottom: 40, fontFamily: MONO, fontSize: 28, letterSpacing: 6, color: '#CBD5E1'}}>
              LEICA
            </div>
          </div>

          <div style={{textAlign: 'left'}}>
            <div style={{fontSize: 96, fontWeight: 900, letterSpacing: 4}}>徕卡双 2 亿</div>
            <div style={{fontSize: 34, color: '#94A3B8', marginTop: 18, letterSpacing: 3}}>Xiaomi 18 Pro</div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 2: 1G + 6P EXPLODED SUMMILUX LENS ELEMENTS ================= */}
      {a2 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 120, top: 96}}>
            <div style={{fontSize: 54, fontWeight: 800, letterSpacing: 2}}>徕卡光学 Summilux 高速镜头</div>
            <div style={{fontSize: 26, color: '#93C5FD', marginTop: 12}}>1G + 6P 玻塑混合镜片组</div>
          </div>

          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {/* Central optical laser axis */}
            <line x1={120} y1={580} x2={1780} y2={580} stroke="#38BDF8" strokeWidth={2} strokeDasharray="10 8" opacity={0.55} />
            {/* 7 Exploded Glass/Aspheric Lens Elements */}
            {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
              const x = 390 + idx * (115 + explodeP * 75);
              const ry = 135 + Math.sin(idx * 0.7) * 45;
              const rx = 28 + (idx % 3) * 10;
              return (
                <g key={idx}>
                  <ellipse
                    cx={x}
                    cy={580}
                    rx={rx}
                    ry={ry}
                    fill="rgba(125, 211, 252, 0.16)"
                    stroke="#BAE6FD"
                    strokeWidth={3.5}
                  />
                  <ellipse cx={x - 6} cy={580} rx={rx * 0.4} ry={ry * 0.82} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={1.5} />
                  <text x={x} y={340} textAnchor="middle" fill="#7DD3FC" fontFamily={MONO} fontSize={20}>
                    0{idx + 1}
                  </text>
                </g>
              );
            })}
            {/* Sensor chip housing on far right */}
            <rect x={1690} y={445} width={92} height={270} rx={12} fill="#1E293B" stroke="#60A5FA" strokeWidth={3} />
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= 3: MAIN 200MP 1/1.28" SENSOR ================= */}
      {a3 && (
        <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', padding: '0 140px', boxSizing: 'border-box'}}>
          <div>
            <div style={{fontSize: 32, color: '#94A3B8', marginBottom: 14}}>主摄</div>
            <div style={{fontSize: 104, fontWeight: 900, letterSpacing: 2}}>200 MP</div>
            <div style={{fontSize: 32, color: '#A7F3D0', marginTop: 22}}>光影猎人 960</div>
            <div style={{fontFamily: MONO, fontSize: 26, color: '#64748B', marginTop: 10}}>f/1.67 超大光圈</div>
          </div>

          {/* Luminous Emerald 1/1.28" CMOS Sensor Die */}
          <div
            style={{
              width: 640,
              height: 490,
              borderRadius: 30,
              background: 'linear-gradient(135deg, #0D9488 0%, #34D399 48%, #065F46 100%)',
              border: '12px solid #1E293B',
              boxShadow: '0 0 85px rgba(52, 211, 153, 0.35), inset 0 0 40px rgba(255,255,255,0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: MONO,
              fontSize: 88,
              fontWeight: 900,
              color: '#ECFDF5',
            }}
          >
            1/1.28&quot;
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 4: PERISCOPE TELEPHOTO 90° FOLDED OPTICS ================= */}
      {a4 && (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 120, top: 96}}>
            <div style={{fontSize: 58, fontWeight: 900}}>潜望长焦 · 200 MP</div>
            <div style={{fontSize: 28, color: '#93C5FD', marginTop: 12}}>
              光线折转 90°，沿机身横向传播 · 3.2 倍光学变焦 · 1/1.56&quot;
            </div>
          </div>

          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {/* Folding Prism */}
            <polygon points="330,360 540,360 540,780" fill="rgba(56,189,248,0.18)" stroke="#7DD3FC" strokeWidth={3.5} />
            {/* 4 Focusing Telephoto Lenses */}
            {[820, 990, 1140, 1300].map((x, i) => (
              <ellipse key={i} cx={x} cy={570} rx={24} ry={136} fill="rgba(56,189,248,0.14)" stroke="#60A5FA" strokeWidth={3} />
            ))}
            {/* Horizontal Optical Rays */}
            {[-80, -35, 0, 35, 80].map((dy, i) => (
              <g key={i}>
                <line x1={435 + dy * 0.5} y1={180} x2={435 + dy * 0.5} y2={570 + dy} stroke="#38BDF8" strokeWidth={2.5} opacity={0.8} />
                <line
                  x1={435 + dy * 0.5}
                  y1={570 + dy}
                  x2={435 + 1190 * rayP}
                  y2={570 + dy * 0.4}
                  stroke="#60A5FA"
                  strokeWidth={2.8}
                  opacity={0.9}
                />
              </g>
            ))}
            {/* Periscope 1/1.56" Sensor on right */}
            <rect x={1620} y={440} width={52} height={260} rx={8} fill="#38BDF8" stroke="#E0F2FE" strokeWidth={3} />
            <text x={445} y={845} textAnchor="middle" fill="#94A3B8" fontSize={24}>折转棱镜</text>
            <text x={1060} y={845} textAnchor="middle" fill="#94A3B8" fontSize={24}>浮动镜组</text>
            <text x={1646} y={845} textAnchor="middle" fill="#94A3B8" fontSize={24}>1/1.56&quot; 传感器</text>
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= 5: 12 CM TELEPHOTO MACRO (PEACOCK FEATHER) ================= */}
      {a5 && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 56% 52%, #0EA5E9 0%, #1D4ED8 20%, #059669 44%, #CA8A04 68%, #1C1917 100%)',
          }}
        >
          {/* Radiant feather barbules pattern */}
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{opacity: 0.48}}>
            {Array.from({length: 60}, (_, i) => {
              const a = (i * 6 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={1080}
                  y1={560}
                  x2={1080 + Math.cos(a) * 1100}
                  y2={560 + Math.sin(a) * 1100}
                  stroke={i % 2 === 0 ? '#FDE047' : '#34D399'}
                  strokeWidth={2}
                />
              );
            })}
          </svg>
          <div style={{position: 'absolute', left: 112, bottom: 112}}>
            <div style={{fontSize: 74, fontWeight: 900, textShadow: '0 6px 24px rgba(0,0,0,0.65)'}}>
              12 cm 长焦微距
            </div>
            <div style={{fontSize: 26, color: '#E2E8F0', marginTop: 10}}>Xiaomi 18 Pro · 纤毫毕现</div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= 6: FLAGSHIP FINALE ================= */}
      {a6 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: finaleIn}}>
          <div style={{position: 'absolute', top: 120, textAlign: 'center'}}>
            <div style={{fontSize: 92, fontWeight: 900, letterSpacing: 4}}>Xiaomi 18 Pro</div>
            <div style={{fontSize: 34, color: '#93C5FD', marginTop: 14, letterSpacing: 6}}>
              徕卡双 2 亿超清影像系统
            </div>
          </div>
          <div style={{display: 'flex', gap: 56, marginTop: 220}}>
            <div
              style={{
                width: 340,
                height: 520,
                borderRadius: 46,
                background: 'linear-gradient(155deg, #2563EB 0%, #1E1B4B 100%)',
                border: '4px solid rgba(191, 219, 254, 0.45)',
                boxShadow: '0 30px 80px rgba(37, 99, 235, 0.42)',
              }}
            />
            <div
              style={{
                width: 340,
                height: 520,
                borderRadius: 46,
                background: 'linear-gradient(155deg, #1E293B 0%, #090D16 100%)',
                border: '4px solid rgba(148, 163, 184, 0.35)',
                boxShadow: '0 30px 80px rgba(0, 0, 0, 0.72)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                paddingTop: 34,
                boxSizing: 'border-box',
              }}
            >
              <div style={{width: 260, height: 210, borderRadius: 34, backgroundColor: '#0F172A', border: '3px solid #3B82F6'}} />
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
