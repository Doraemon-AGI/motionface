import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * PPT演讲及几个其他效果的微改动 (AI 智能体 · IT 工作台全流程)
 * 960×540 / 30fps / 3600 frames (120.0s)
 *
 * Warm hand-drawn neo-brutalist IT Agent workbench (#F7F4EA + 2.5px ink borders):
 * 1: Cover "AI 智能体，能帮 IT 做什么？" (数据整理 / 软件培训 / 内容物料).
 * 2: "从一句话需求开始" — prompt -> auto tool-call decomposition.
 * 3: "数据整理：从台账到洞察" — merges spreadsheets & outputs charts.
 * 4: "软件培训：从问题到教程" — builds "01 登录与通讯录" onboarding slides.
 * 5: "PPT 与视频：从简报到成品" — packages "IT工作汇报.pptx".
 * 6: "海报物料：从需求到效果图" — generates dark emerald "IT 担当者大会" poster.
 * 7: "先审核，再执行" — enterprise permission check & audit log safety gate.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const INK = '#26211B';
const PAPER = '#F7F4EA';

const NAV_ITEMS = ['对话与任务', '运营与数据', '培训与教程', '设计与物料', '审核与日志'];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 7 clean chapters across 3600 frames (~514 frames each)
  const ch = Math.min(6, Math.floor(f / 515));
  const lf = f - ch * 515;
  const sp = spring({frame: lf, fps, config: {damping: 14, stiffness: 135}});

  const titles = [
    {h: 'AI 智能体，能帮 IT 做什么？', sub: '企业 IT 担当的工作，常在表格、软件和内容制作之间切换。'},
    {h: '从一句话需求开始', sub: '例如：整理各部门设备台账，生成汇总和异常清单。'},
    {h: '数据整理：从台账到洞察', sub: '导入多份表格，统一格式，标记重复和缺失，再生成汇总图表。'},
    {h: '软件培训：从问题到教程', sub: '面对软件使用问题，它可以整理操作指南、自动生成培训 PPT。'},
    {h: 'PPT 与视频：从简报到成品', sub: '自动拆解汇报结构，一键产出 IT 工作汇报 PPT 与讲解视频。'},
    {h: '海报物料：从需求到效果图', sub: '一份设计，可以延展成海报、通知图和会场屏幕画面。'},
    {h: '先审核，再执行', sub: '真正落地，需要明确权限，保护企业数据，保留操作记录。'},
  ];

  const activeNav = Math.max(0, Math.min(4, ch - 1));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER,
        fontFamily: FONT,
        color: INK,
        padding: '20px 32px 54px',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Heading */}
      <div style={{fontSize: 26, fontWeight: 900, marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span>{titles[ch].h}</span>
        <span style={{fontSize: 14, color: '#78716C'}}>0{ch + 1} / 07</span>
      </div>

      {/* Main Content Area */}
      {ch === 0 ? (
        /* Cover Chapter: 3 Color Pillars */
        <div style={{display: 'flex', gap: 28, height: 390, alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 420, height: 340, borderRadius: 14, border: `3px solid ${INK}`, backgroundColor: '#1E293B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 112}}>
            🖥️
          </div>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
            {[
              {t: '数据整理', s: '表格 · 汇总与洞察', bg: '#FDE047'},
              {t: '软件培训', s: '步骤 · PPT 与教程', bg: '#93C5FD'},
              {t: '内容物料', s: '需求 · 视频与海报', bg: '#E5E7EB'},
            ].map((b) => (
              <div key={b.t} style={{borderRadius: 12, border: `3px solid ${INK}`, backgroundColor: b.bg, padding: '18px 24px', boxShadow: '5px 5px 0px #26211B'}}>
                <div style={{fontSize: 26, fontWeight: 900}}>{b.t}</div>
                <div style={{fontSize: 15, marginTop: 4}}>{b.s}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Interactive Left Workbench + Right AI Assistant Frame */
        <div style={{display: 'flex', gap: 18, height: 392}}>
          {/* Left Task Sidebar */}
          <div style={{width: 170, borderRadius: 12, border: `2.5px solid ${INK}`, backgroundColor: '#FFFDF7', padding: 14, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 10}}>
            <div style={{fontSize: 14, fontWeight: 900, marginBottom: 6}}>任务工作台</div>
            {NAV_ITEMS.map((item, idx) => (
              <div
                key={item}
                style={{
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: `2px solid ${INK}`,
                  backgroundColor: idx === activeNav ? '#FBBF24' : '#F8FAFC',
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                {item}
              </div>
            ))}
          </div>

          {/* Right AI Agent Canvas */}
          <div style={{flex: 1, borderRadius: 12, border: `2.5px solid ${INK}`, backgroundColor: '#FFFFFF', padding: 22, boxSizing: 'border-box', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div style={{fontSize: 15, fontWeight: 900, color: '#64748B'}}>AI 工作助手 ✦</div>

            {ch === 1 && (
              <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                <div style={{border: `2px solid ${INK}`, borderRadius: 10, padding: 16, backgroundColor: '#FEFCE8', fontSize: 18, fontWeight: 700}}>
                  整理各部门设备台账，生成汇总与异常清单。
                </div>
                <div style={{display: 'flex', gap: 12}}>
                  {['✓ 拆解 3 步任务', '✓ 统一字段与日期', '✓ 输出汇总与预警'].map((step) => (
                    <div key={step} style={{flex: 1, padding: '12px 10px', borderRadius: 8, border: `2px solid ${INK}`, backgroundColor: '#FEF08A', fontSize: 14, fontWeight: 800, textAlign: 'center'}}>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {ch === 2 && (
              <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
                <div style={{flex: 1, border: `2px solid ${INK}`, borderRadius: 10, padding: 14, backgroundColor: '#F8FAFC'}}>
                  <div style={{fontSize: 15, fontWeight: 900, marginBottom: 10}}>汇总设备台账 · 异常标注</div>
                  {[78, 92, 54, 86].map((w, i) => (
                    <div key={i} style={{height: 16, width: `${w}%`, backgroundColor: i === 2 ? '#F87171' : '#60A5FA', borderRadius: 4, marginBottom: 10}} />
                  ))}
                </div>
                <div style={{width: 220, height: 185, border: `2px solid ${INK}`, borderRadius: 10, backgroundColor: '#FFFBEB', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: 16, boxSizing: 'border-box'}}>
                  {[62, 110, 84, 134].map((h, i) => (
                    <div key={i} style={{width: 28, height: h, backgroundColor: i === 3 ? '#F59E0B' : '#3B82F6', borderRadius: 4}} />
                  ))}
                </div>
              </div>
            )}

            {ch === 3 && (
              <div style={{border: `2.5px solid ${INK}`, borderRadius: 12, padding: 20, backgroundColor: '#F0FDF4', transform: `scale(${sp.toFixed(3)})`}}>
                <div style={{fontSize: 22, fontWeight: 900, marginBottom: 14}}>01 登录与通讯录 · 新员工培训页</div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 10, fontSize: 16, fontWeight: 700}}>
                  <div>① 了解权限与适用范围</div>
                  <div>② 按步骤操作并观察结果</div>
                  <div>③ 遇到问题，联系 IT 支持</div>
                </div>
              </div>
            )}

            {ch === 4 && (
              <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                <div style={{display: 'flex', gap: 12}}>
                  {['✓ 读取工作流文档', '✓ 生成 8 页 PPT 大纲', '✓ 自动配音字幕'].map((p) => (
                    <div key={p} style={{flex: 1, padding: '10px 8px', border: `2px solid ${INK}`, borderRadius: 8, backgroundColor: '#FEF08A', fontSize: 13, fontWeight: 800, textAlign: 'center'}}>
                      {p}
                    </div>
                  ))}
                </div>
                <div style={{border: `2.5px solid ${INK}`, borderRadius: 12, padding: 18, backgroundColor: '#FFF7ED', display: 'flex', alignItems: 'center', gap: 18}}>
                  <div style={{padding: '10px 14px', borderRadius: 8, backgroundColor: '#EA580C', color: '#FFFFFF', fontWeight: 900}}>PPT</div>
                  <div style={{fontSize: 20, fontWeight: 900}}>IT工作汇报.pptx · 已生成可导出</div>
                </div>
              </div>
            )}

            {ch === 5 && (
              <div style={{height: 250, borderRadius: 12, border: `3px solid ${INK}`, background: 'linear-gradient(135deg, #064E3B 0%, #0F172A 100%)', color: '#FFFFFF', padding: 24, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                <div style={{fontSize: 14, color: '#6EE7B7', fontWeight: 800}}>VISUAL POSTER · AUTO GENERATED</div>
                <div style={{fontSize: 46, fontWeight: 900, letterSpacing: 4}}>IT 担当者大会</div>
                <div style={{padding: '6px 18px', borderRadius: 6, backgroundColor: '#FACC15', color: '#0F172A', alignSelf: 'flex-start', fontWeight: 900, fontSize: 15}}>
                  万众一心 · 智启企业数字化
                </div>
              </div>
            )}

            {ch === 6 && (
              <div style={{border: `2.5px solid ${INK}`, borderRadius: 12, padding: 22, backgroundColor: '#FEF9C3', display: 'flex', flexDirection: 'column', gap: 16}}>
                <div style={{fontSize: 20, fontWeight: 900}}>检查本次任务的权限与执行记录</div>
                <div style={{display: 'flex', gap: 14}}>
                  <span style={{padding: '8px 18px', borderRadius: 8, backgroundColor: '#22C55E', color: '#FFFFFF', fontWeight: 900}}>✓ 仅限只读权限</span>
                  <span style={{padding: '8px 18px', borderRadius: 8, backgroundColor: '#F59E0B', color: '#FFFFFF', fontWeight: 900}}>✓ 人工审批后执行</span>
                </div>
              </div>
            )}

            {/* Cute Little Orange Agent Helper in Bottom-Right */}
            <div style={{alignSelf: 'flex-end', fontSize: 34}}>🟧</div>
          </div>
        </div>
      )}

      {/* Bottom Dark Subtitle Strip */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 44,
          backgroundColor: '#2B241E',
          color: '#FAF6EE',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        {titles[ch].sub}
      </div>
    </AbsoluteFill>
  );
};
