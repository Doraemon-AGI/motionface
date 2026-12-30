import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

/**
 * musk-kline-life (马斯克人生 K 线 · 971.MSK)
 * 1080×1920 / 30fps / 4260 frames (142.0s)
 *
 * Dark financial-terminal vertical biography (#0A0D12) charting Elon Musk's life as a
 * live candlestick stock ticker ("马斯克 · 971.MSK"):
 * Opener dossier ("第一性原理破万难，必将人") -> 8 chronological K-line eras from 1981
 * (125.89, 南非极客少年) -> 1995 (191.01, 硅谷车库创业者) -> 2002 (430.15, eBay 15亿收购 PayPal)
 * -> 2007 (446.62, 双线烧钱狂人) -> 2010 (685.93, 硅谷钢铁侠 Tesla IPO) -> 2016 (1,479.20,
 * 硬科技帝国缔造者) -> 2020 (4,623.87 大高潮 · 世界首富) -> 2023 (2,820.00, xAI 创始人 · 星舰总师),
 * complete with rising red/green candlesticks, event badges (码/付/箭/车/脑), and live event log.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const MONO = '"JetBrains Mono", "SF Mono", Menlo, monospace';
const UP_RED = '#EF4444';
const DOWN_GREEN = '#22C55E';

type Era = {
  year: number;
  age: string;
  price: number;
  chg: string;
  up: boolean;
  stage: string;
  tags: string[];
  headline: string;
  events: Array<{yr: string; title: string; sub: string}>;
  climax?: string;
};

const ERAS: Era[] = [
  {
    year: 1981,
    age: '10岁 · 接触个人电脑',
    price: 125.89,
    chg: '+8.15% +7.29',
    up: true,
    stage: '南非极客少年',
    tags: ['码'],
    headline: '三天啃完编程手册，12 岁卖出太空游戏',
    events: [
      {yr: '1981', title: '三天啃完编程手册', sub: '自学 BASIC，迷上宇宙与科幻'},
      {yr: '1983', title: '比勒陀利亚起步', sub: '卖出人生第一款代码游戏 Blastar'},
    ],
  },
  {
    year: 1995,
    age: '24岁 · 闯荡互联网浪潮',
    price: 191.01,
    chg: '+25.67% +39.01',
    up: true,
    stage: '硅谷车库创业者',
    tags: ['码'],
    headline: '斯坦福入学2天退学，创办 Zip2',
    events: [
      {yr: '1995', title: '斯坦福入学2天退学', sub: '一头扎进互联网第一波浪潮'},
      {yr: '1995', title: '创办城市指南软件 Zip2', sub: '白天写代码，晚上睡办公室沙发'},
    ],
  },
  {
    year: 2002,
    age: '31岁 · 亿万富翁不躺平',
    price: 430.15,
    chg: '+51.63% +146.48',
    up: true,
    stage: '亿万级连续创业家',
    tags: ['码', '付'],
    headline: 'eBay $15 亿收购 PayPal，净赚 1.8 亿美元',
    events: [
      {yr: '2002', title: 'eBay $15 亿收购 PayPal', sub: '套现 1.8 亿美元，转身投入火箭与电车'},
      {yr: '2002', title: '创立 SpaceX', sub: '目标让人类成为多行星物种'},
    ],
    climax: '套现',
  },
  {
    year: 2007,
    age: '36岁 · 造车造箭两头紧',
    price: 446.62,
    chg: '-21.84% -124.8',
    up: false,
    stage: '双线烧钱狂人',
    tags: ['码', '付', '箭', '车'],
    headline: '猎鹰一号三次炸毁，距破产仅一步之遥',
    events: [
      {yr: '2007', title: '猎鹰二飞失控炸毁', sub: '现金流枯竭，借钱交房租'},
      {yr: '2008', title: '第四次发射奇迹成功', sub: '拿下 NASA 16 亿美元救命大单'},
    ],
  },
  {
    year: 2010,
    age: '39岁 · 敲钟纳斯达克',
    price: 685.93,
    chg: '+12.64% +77.01',
    up: true,
    stage: '硅谷钢铁侠',
    tags: ['码', '付', '箭', '车'],
    headline: 'Tesla 纳斯达克上市敲钟，开启电动时代',
    events: [
      {yr: '2010', title: 'Tesla 纳斯达克上市敲钟', sub: '美国 54 年来首家上市车企'},
      {yr: '2012', title: '龙飞船对接国际空间站', sub: '商业航天改写历史'},
    ],
  },
  {
    year: 2016,
    age: '45岁 · 进军脑机接口',
    price: 1479.2,
    chg: '-3.11% -47.4',
    up: false,
    stage: '硬科技帝国缔造者',
    tags: ['码', '付', '箭', '车', '脑'],
    headline: '创立 Neuralink 与无聊公司，Model 3 产能地狱',
    events: [
      {yr: '2016', title: '创立 Neuralink 与无聊公司', sub: '拓展脑机接口与地下隧道版图'},
      {yr: '2017', title: '重型猎鹰火箭首飞在即', sub: '把红色跑车送上太空轨道'},
    ],
  },
  {
    year: 2020,
    age: '主升浪 · 登顶世界首富',
    price: 4623.87,
    chg: '+133.24% +2643.87',
    up: true,
    stage: '世界首富 · 时代人物',
    tags: ['码', '付', '箭', '车', '脑'],
    headline: '主升浪 · 纳入标普500 · 市值突破万亿美元',
    events: [
      {yr: '2020', title: '上海超级工厂当年投产交付', sub: 'Model 3 产能爆发，股价飙升 7 倍'},
      {yr: '2021', title: '登顶世界首富 · 时代年度人物', sub: '星链全球组网加速推进'},
    ],
    climax: '大高潮',
  },
  {
    year: 2023,
    age: '52岁 · 软硬通吃人工智能帝国',
    price: 2820.0,
    chg: '+0.00% +0.00',
    up: true,
    stage: 'xAI 创始人 · 星舰总师',
    tags: ['码', '付', '箭', '车', '脑', 'AI'],
    headline: '创立 xAI 建成十万卡集群 · 星舰筷子夹火箭',
    events: [
      {yr: '2023', title: '创立 xAI · 建成十万卡超算', sub: '发布 Grok 系列大模型'},
      {yr: '2024', title: '星舰发射台“筷子”回收成功', sub: '人类航天工程里程碑'},
    ],
  },
];

// Deterministic candlestick trajectory across 36 candles
const CANDLES = Array.from({length: 36}, (_, i) => {
  const t = i / 35;
  const base =
    t < 0.35
      ? 12 + t * 48
      : t < 0.6
        ? 28 + (t - 0.35) * 72
        : t < 0.85
          ? 46 + (t - 0.6) * 210
          : 98 - (t - 0.85) * 145;
  const up = i % 4 !== 2;
  const body = 6 + ((i * 13) % 14);
  const low = Math.max(6, base - body * 0.6);
  const high = Math.min(98, base + body * 0.9);
  return {open: up ? low + 2 : high - 2, close: up ? high - 2 : low + 2, low, high, up};
});

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  // Intro dossier card (0..380), then 8 K-line eras across 380..4260 (~485 frames each)
  const isIntro = f < 380;
  const eraIdx = isIntro ? 0 : Math.min(ERAS.length - 1, Math.floor((f - 380) / 485));
  const era = ERAS[eraIdx];

  // Number of candles revealed up to current era
  const visibleCandles = isIntro
    ? 0
    : Math.min(36, Math.floor(interpolate(f, [380, 4120], [4, 36], CLAMP)));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0D12',
        fontFamily: FONT,
        color: '#F1F5F9',
        padding: '62px 54px',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Stock Ticker Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 24,
          borderBottom: '1.5px solid #1E2430',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 56, height: 56, borderRadius: 12, backgroundColor: '#B91C1C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900}}>
            马
          </div>
          <div>
            <div style={{fontSize: 34, fontWeight: 900}}>马斯克</div>
            <div style={{fontFamily: MONO, fontSize: 16, color: '#64748B'}}>971.MSK · 硬核科技巨擘</div>
          </div>
        </div>
        <div style={{padding: '8px 20px', borderRadius: 8, backgroundColor: isIntro ? '#991B1B' : '#142B1E', color: isIntro ? '#FEE2E2' : '#4ADE80', fontFamily: MONO, fontSize: 18, fontWeight: 800}}>
          {isIntro ? '集合竞价' : '● 交易中'}
        </div>
      </div>

      {isIntro ? (
        /* ================= INTRO DOSSIER CARD ================= */
        <AbsoluteFill style={{position: 'relative', flex: 1, paddingTop: 48}}>
          <div style={{fontSize: 22, color: '#94A3B8', marginBottom: 32}}>人物档案 · 971.MSK</div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 48, columnGap: 40, marginBottom: 88}}>
            {[
              {k: '代码', v: '971.MSK'},
              {k: '上市日期', v: '1971年6月'},
              {k: '发行价', v: '100.00'},
              {k: '原始背景', v: '工程师与模特之家'},
              {k: '生于', v: '比勒陀利亚'},
              {k: '首次爆发', v: '12岁卖出太空游戏'},
            ].map((item) => (
              <div key={item.k}>
                <div style={{fontSize: 20, color: '#64748B', marginBottom: 10}}>{item.k}</div>
                <div style={{fontSize: 42, fontWeight: 900, color: '#F8FAFC'}}>{item.v}</div>
              </div>
            ))}
          </div>

          <div style={{borderLeft: '6px solid #EF4444', paddingLeft: 28}}>
            <div style={{fontSize: 20, color: '#94A3B8', marginBottom: 16}}>名人评 · 沃尔特·艾萨克森</div>
            <div style={{fontSize: 64, fontWeight: 900, lineHeight: 1.32, color: '#FFFFFF'}}>
              第一性原理破万难，
              <br />
              必将改写人类轨迹。
            </div>
          </div>
        </AbsoluteFill>
      ) : (
        /* ================= LIVE K-LINE TERMINAL ================= */
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: 28}}>
          {/* Live Price & Year Banner */}
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
            <div>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
                <span style={{fontFamily: MONO, fontSize: 64, fontWeight: 900, color: '#F8FAFC'}}>{era.year}</span>
                <span style={{fontSize: 24, color: '#94A3B8', fontWeight: 700}}>{era.age}</span>
              </div>
              <div style={{display: 'flex', gap: 12, marginTop: 14}}>
                {era.tags.map((t) => (
                  <span key={t} style={{padding: '4px 12px', borderRadius: 6, backgroundColor: '#1E293B', border: '1px solid #334155', fontSize: 18, fontWeight: 800, color: '#F8FAFC'}}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div style={{textAlign: 'right'}}>
              {era.climax && (
                <span style={{display: 'inline-block', padding: '4px 14px', borderRadius: 6, backgroundColor: UP_RED, color: '#FFFFFF', fontSize: 18, fontWeight: 900, marginBottom: 8}}>
                  {era.climax}
                </span>
              )}
              <div style={{fontFamily: MONO, fontSize: 74, fontWeight: 900, color: era.up ? UP_RED : DOWN_GREEN, lineHeight: 1}}>
                {era.price.toLocaleString('en-US', {minimumFractionDigits: 2})}
              </div>
              <div style={{fontFamily: MONO, fontSize: 22, color: era.up ? UP_RED : DOWN_GREEN, marginTop: 8}}>
                {era.chg}
              </div>
            </div>
          </div>

          {/* K-Line Candlestick Chart Panel */}
          <div
            style={{
              height: 670,
              borderRadius: 16,
              backgroundColor: '#0E1219',
              border: '1.5px solid #1E2532',
              padding: '28px 24px',
              boxSizing: 'border-box',
              position: 'relative',
            }}
          >
            {/* Headline Annotation inside Chart */}
            <div style={{position: 'absolute', left: 32, top: 26, padding: '8px 18px', borderRadius: 8, backgroundColor: 'rgba(239, 68, 68, 0.16)', border: '1.5px solid rgba(239, 68, 68, 0.5)', fontSize: 22, fontWeight: 800, color: '#FCA5A5'}}>
              {era.headline}
            </div>

            <svg width={920} height={580} viewBox="0 0 920 580" style={{marginTop: 40}}>
              {/* Horizontal dashed price gridlines */}
              {[100, 220, 340, 460].map((y) => (
                <line key={y} x1={0} y1={y} x2={920} y2={y} stroke="#1E293B" strokeWidth={1.2} strokeDasharray="6 6" />
              ))}

              {/* Moving average curve */}
              {visibleCandles > 2 && (
                <polyline
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth={2.5}
                  opacity={0.75}
                  points={CANDLES.slice(0, visibleCandles)
                    .map((c, idx) => `${24 + idx * 25},${520 - c.close * 4.5}`)
                    .join(' ')}
                />
              )}

              {/* Candlesticks */}
              {CANDLES.slice(0, visibleCandles).map((c, idx) => {
                const x = 24 + idx * 25;
                const col = c.up ? UP_RED : DOWN_GREEN;
                const yHigh = 520 - c.high * 4.5;
                const yLow = 520 - c.low * 4.5;
                const yTop = 520 - Math.max(c.open, c.close) * 4.5;
                const h = Math.max(10, Math.abs(c.close - c.open) * 4.5);
                return (
                  <g key={idx}>
                    <line x1={x} y1={yHigh} x2={x} y2={yLow} stroke={col} strokeWidth={2.5} />
                    <rect x={x - 7} y={yTop} width={14} height={h} rx={2} fill={col} />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Current Phase & Milestone Event Log */}
          <div>
            <div style={{fontSize: 18, color: '#64748B', marginBottom: 8}}>当前阶段</div>
            <div style={{fontSize: 48, fontWeight: 900, color: '#F8FAFC', marginBottom: 26}}>
              {era.stage}{' '}
              <span style={{fontSize: 22, color: '#64748B', fontWeight: 600}}>· 埃隆·马斯克</span>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
              {era.events.map((ev) => (
                <div key={ev.title} style={{display: 'flex', gap: 24, padding: '20px 24px', borderRadius: 14, backgroundColor: '#12161F', border: '1.5px solid #1E2532'}}>
                  <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#F59E0B'}}>{ev.yr}</div>
                  <div>
                    <div style={{fontSize: 28, fontWeight: 900, color: '#F8FAFC'}}>{ev.title}</div>
                    <div style={{fontSize: 20, color: '#94A3B8', marginTop: 6}}>{ev.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
