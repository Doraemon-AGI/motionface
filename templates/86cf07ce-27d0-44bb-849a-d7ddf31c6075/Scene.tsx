import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 卡片入场与归档｜连续介绍动效（方案三 · 堆叠卡牌归档）
 * 1080×1920 / 30fps / 300 frames (10.0s)
 *
 * Dark emerald-teal stage (#06131B) showcasing a 6-deep perspective stack of ornate
 * gold-and-vine fantasy skill cards ("自然之怒 · 战斗增益"). Periodically the top active
 * card lifts and glides to the upper-left archive ghost slot while the underlying
 * card steps forward into crisp focus.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';

interface SkillCardData {
  title: string;
  cost: number;
  desc: string;
  stat: string;
}

const DECK: SkillCardData[] = [
  {
    title: '自然之怒',
    cost: 1,
    desc: '在10秒后，将所有未携带装备的单位击杀。',
    stat: '28 / 35',
  },
  {
    title: '荆棘护甲',
    cost: 2,
    desc: '为前排友军赋予藤蔓护盾，反弹35%近战伤害。',
    stat: '19 / 35',
  },
  {
    title: '古树复苏',
    cost: 1,
    desc: '每秒恢复全体自然单位8%最大生命值，持续6秒。',
    stat: '31 / 35',
  },
  {
    title: '森林低语',
    cost: 3,
    desc: '召唤两只翡翠树灵协同作战，继承施法者攻击力。',
    stat: '24 / 35',
  },
  {
    title: '万物生长',
    cost: 1,
    desc: '在10秒后，将所有未携带装备的单位击杀。',
    stat: '28 / 35',
  },
  {
    title: '翠绿裁决',
    cost: 2,
    desc: '对生命值最低的敌方目标降下自然雷霆。',
    stat: '35 / 35',
  },
];

const FantasySkillCard: React.FC<{card: SkillCardData}> = ({card}) => (
  <div
    style={{
      width: 650,
      height: 820,
      borderRadius: 34,
      background: 'linear-gradient(165deg, #1E5E3A 0%, #0D3828 52%, #07221B 100%)',
      border: '7px solid #C8A248',
      boxShadow:
        '0 22px 50px rgba(0, 0, 0, 0.65), inset 0 0 0 4px #388E56, inset 0 0 38px rgba(46, 204, 113, 0.25)',
      padding: '34px 38px',
      boxSizing: 'border-box',
      color: '#ECFDF5',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
    }}
  >
    {/* Ornate golden corner flourishes */}
    {[
      {left: 10, top: 10},
      {right: 10, top: 10},
      {left: 10, bottom: 10},
      {right: 10, bottom: 10},
    ].map((pos, idx) => (
      <div
        key={idx}
        style={{
          position: 'absolute',
          ...pos,
          width: 24,
          height: 24,
          borderRadius: 12,
          border: '2.5px solid #E6C46A',
          backgroundColor: 'rgba(34, 92, 56, 0.6)',
        }}
      />
    ))}

    {/* Header: Red emblem + Skill Name + Gold Cost Pill */}
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 22,
          borderBottom: '1.5px solid rgba(180, 225, 190, 0.22)',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              background: 'radial-gradient(circle, #EF4444, #991B1B)',
              border: '3px solid #E6C46A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              fontWeight: 900,
            }}
          >
            ⚔
          </div>
          <div>
            <div style={{fontSize: 44, fontWeight: 800, color: '#FEF9C3', letterSpacing: 1.5}}>
              {card.title}
            </div>
            <div style={{marginTop: 4, fontSize: 20, color: '#86EFAC', fontWeight: 600}}>
              战斗增益
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '8px 22px',
            borderRadius: 22,
            backgroundColor: 'rgba(202, 138, 4, 0.28)',
            border: '2px solid #EAB308',
            color: '#FEF08A',
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          ✦ {card.cost}
        </div>
      </div>

      {/* Main Skill Effect */}
      <div style={{marginTop: 28}}>
        <div style={{fontSize: 18, color: '#6EE7B7', fontWeight: 600, marginBottom: 10}}>
          核心效果
        </div>
        <div style={{fontSize: 28, fontWeight: 700, lineHeight: 1.45, color: '#F0FDF4'}}>
          {card.desc}
        </div>
      </div>

      {/* Trigger Conditions */}
      <div
        style={{
          marginTop: 30,
          padding: '20px 22px',
          borderRadius: 16,
          backgroundColor: 'rgba(6, 32, 22, 0.55)',
          border: '1px solid rgba(110, 231, 183, 0.22)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          fontSize: 21,
          color: '#D1FAE5',
        }}
      >
        <div>● 至少拥有 3 个激活的自然羁绊单位在场</div>
        <div>● 关联词条：【自然之怒】</div>
      </div>

      {/* Bonus Synergy */}
      <div
        style={{
          marginTop: 24,
          padding: '18px 22px',
          borderRadius: 16,
          backgroundColor: 'rgba(16, 78, 52, 0.45)',
          border: '1px solid rgba(110, 231, 183, 0.25)',
        }}
      >
        <div style={{fontSize: 20, fontWeight: 700, color: '#A7F3D0', marginBottom: 6}}>
          ◎ 羁绊强化效果
        </div>
        <div style={{fontSize: 20, color: '#ECFDF5', opacity: 0.88}}>
          延迟缩短至 6 秒，并额外沉默受影响目标。
        </div>
      </div>
    </div>

    {/* Bottom Progress Bar & Counter */}
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{display: 'flex', gap: 10}}>
        {[1, 2, 3, 4, 5].map((d) => (
          <span
            key={d}
            style={{
              width: 32,
              height: 8,
              borderRadius: 4,
              backgroundColor: d <= 4 ? '#34D399' : 'rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </div>
      <span
        style={{
          padding: '4px 16px',
          borderRadius: 14,
          backgroundColor: 'rgba(0,0,0,0.45)',
          border: '1px solid #C8A248',
          color: '#FDE68A',
          fontSize: 20,
          fontWeight: 700,
        }}
      >
        {card.stat}
      </span>
    </div>
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Archive transitions happen around frames 195..225 and 245..275 (matching contact sheet bottom row!)
  const step1 = interpolate(f, [188, 224], [0, 1], {...CLAMP, easing: Easing.inOut(Easing.cubic)});
  const step2 = interpolate(f, [242, 278], [0, 1], {...CLAMP, easing: Easing.inOut(Easing.cubic)});
  const progress = step1 + step2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06131B',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Subtle emerald ambient backlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle 640px at 50% 54%, rgba(22, 101, 74, 0.34) 0%, rgba(6, 19, 27, 0) 76%)',
        }}
      />

      {/* Top template label */}
      <div style={{position: 'absolute', left: 72, top: 118}}>
        <div style={{fontSize: 28, fontWeight: 700, color: '#94A3B8', letterSpacing: 1}}>
          方案三 · 堆叠卡牌归档
        </div>
        <div style={{marginTop: 8, fontSize: 20, color: '#64748B'}}>
          当前卡牌向左上归档留痕 · 下一张卡牌从纵深队列递进聚焦
        </div>
      </div>

      {/* Stacked Deck + Archiving Ghost Cards */}
      {DECK.map((card, i) => {
        const rel = i - progress; // 0 = active front card; < 0 = archived to top-left; > 0 = waiting in stack below

        if (rel < -1.35 || rel > 4.6) return null;

        let tx = 0;
        let ty = 0;
        let sc = 1;
        let op = 1;

        if (rel >= 0) {
          // Waiting in downward 3D stack
          tx = 0;
          ty = rel * 72;
          sc = 1 - rel * 0.048;
          op = Math.max(0.2, 1 - rel * 0.16);
        } else {
          // Archiving upward & left into ghost slot
          const a = Math.min(1, -rel);
          tx = -165 * a;
          ty = -295 * a;
          sc = 1 - 0.24 * a;
          op = interpolate(-rel, [0, 0.7, 1.3], [1, 0.34, 0], CLAMP);
        }

        const floatY = rel >= 0 && rel < 0.5 ? Math.sin(f * 0.08) * 5 : 0;

        return (
          <div
            key={card.title}
            style={{
              position: 'absolute',
              left: 215,
              top: 345,
              zIndex: 30 - i,
              opacity: op,
              transformOrigin: 'center top',
              transform: `translate(${tx.toFixed(1)}px, ${(ty + floatY).toFixed(1)}px) scale(${sc.toFixed(4)})`,
            }}
          >
            <FantasySkillCard card={card} />
          </div>
        );
      })}

      {/* Bottom editorial caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 108,
          left: 0,
          width: 1080,
          textAlign: 'center',
          fontSize: 22,
          color: '#64748B',
          letterSpacing: 1,
        }}
      >
        适合多条同结构内容连续讲解的“阅后归档”动效节奏
      </div>
    </AbsoluteFill>
  );
};
