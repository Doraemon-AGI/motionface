import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Claude Code 镜像窗
 * 1920×1080 / 30fps / 210 frames (7.0s)
 *
 * Warm paper terminal window (#F4EFE7) framed by a dark espresso border (#292019),
 * depicting a live Claude Code CLI session typing a Chinese video storyboard task,
 * reading drafts, summarizing 12 cut points, and exporting storyboard-plan.json.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const MONO = '"JetBrains Mono", "SF Mono", "Menlo", "PingFang SC", monospace';

const USER_CMD =
  '把最近三期的 AI 视频讲稿汇总，整理成一个分镜草案，导出 storyboard-plan.json';

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const typedLen =
    f < 8
      ? 0
      : Math.min(USER_CMD.length, Math.floor(interpolate(f, [8, 86], [0, USER_CMD.length], CLAMP)));
  const cmdShown = USER_CMD.slice(0, typedLen);
  const typingDone = f >= 90;

  const step1In = interpolate(f, [96, 104], [0, 1], {...CLAMP, easing: Easing.out(Easing.quad)});
  const step2In = interpolate(f, [122, 132], [0, 1], {...CLAMP, easing: Easing.out(Easing.quad)});
  const step3In = interpolate(f, [148, 156], [0, 1], {...CLAMP, easing: Easing.out(Easing.quad)});
  const step4In = interpolate(f, [174, 184], [0, 1], {...CLAMP, easing: Easing.out(Easing.quad)});

  const progressPct = Math.round(interpolate(f, [92, 182], [18, 64], CLAMP));
  const caretBlink = Math.floor(f / 8) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#292019',
        padding: '44px 48px',
        boxSizing: 'border-box',
        fontFamily: MONO,
        userSelect: 'none',
      }}
    >
      {/* Cream terminal window */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 16,
          backgroundColor: '#F4EFE7',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.42)',
          padding: '22px 38px 26px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#2B2520',
        }}
      >
        <div>
          {/* Window traffic lights */}
          <div style={{display: 'flex', gap: 9, marginBottom: 24}}>
            <span style={{width: 12, height: 12, borderRadius: 6, backgroundColor: '#E56B5F'}} />
            <span style={{width: 12, height: 12, borderRadius: 6, backgroundColor: '#E5B55C'}} />
            <span style={{width: 12, height: 12, borderRadius: 6, backgroundColor: '#69B867'}} />
          </div>

          {/* Claude Code ASCII mascot banner */}
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 34}}>
            {/* Pixel mascot */}
            <svg width={68} height={54} viewBox="0 0 68 54">
              <rect x={12} y={8} width={44} height={28} rx={4} fill="#D97757" />
              <rect x={6} y={18} width={8} height={12} fill="#D97757" />
              <rect x={54} y={18} width={8} height={12} fill="#D97757" />
              <rect x={22} y={17} width={6} height={8} fill="#292019" />
              <rect x={40} y={17} width={6} height={8} fill="#292019" />
              <rect x={16} y={36} width={7} height={10} fill="#D97757" />
              <rect x={27} y={36} width={7} height={10} fill="#D97757" />
              <rect x={38} y={36} width={7} height={10} fill="#D97757" />
              <rect x={49} y={36} width={7} height={10} fill="#D97757" />
            </svg>
            <div style={{fontSize: 16, lineHeight: 1.55}}>
              <div>
                <strong style={{color: '#1E1915'}}>Claude Code</strong>{' '}
                <span style={{color: '#857C73'}}>v2.1.104</span>
              </div>
              <div style={{color: '#7A7168'}}>Opus 4.6 (with high effort) · Claude Max</div>
              <div style={{color: '#958C82'}}>~/Workspace/video-workflow</div>
            </div>
          </div>

          {/* User prompt line */}
          <div
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: '#1F1A16',
              display: 'flex',
              alignItems: 'center',
              marginBottom: 24,
            }}
          >
            <span style={{color: '#D97757', marginRight: 12}}>❯</span>
            <span>{cmdShown}</span>
            {!typingDone && caretBlink && (
              <span
                style={{
                  display: 'inline-block',
                  width: 10,
                  height: 22,
                  backgroundColor: '#2B2520',
                  marginLeft: 3,
                }}
              />
            )}
          </div>

          {/* Tool execution & assistant logs */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 18, fontSize: 18.5}}>
            {step1In > 0.01 && (
              <div style={{opacity: step1In}}>
                <div>
                  <span style={{color: '#4B8B5A', marginRight: 10}}>●</span>
                  <strong>Read</strong>
                  <span style={{color: '#6E665E'}}>(drafts/episodes.md)</span>
                </div>
                <div style={{color: '#8D847B', paddingLeft: 24, marginTop: 4, fontSize: 16}}>
                  ⎿ &nbsp;Read 248 lines across 3 episode scripts
                </div>
              </div>
            )}

            {step2In > 0.01 && (
              <div style={{opacity: step2In}}>
                <span style={{color: '#2B2520', marginRight: 10}}>●</span>
                <span>完成 12 个切分点，附带一句镜头意图，正在导出。</span>
              </div>
            )}

            {step3In > 0.01 && (
              <div style={{opacity: step3In}}>
                <div>
                  <span style={{color: '#4B8B5A', marginRight: 10}}>●</span>
                  <strong>Write</strong>
                  <span style={{color: '#6E665E'}}>(storyboard-plan.json)</span>
                </div>
                <div style={{color: '#8D847B', paddingLeft: 24, marginTop: 4, fontSize: 16}}>
                  ⎿ &nbsp;Wrote 96 lines to storyboard-plan.json
                </div>
              </div>
            )}

            {step4In > 0.01 && (
              <div style={{opacity: step4In}}>
                <span style={{color: '#2B2520', marginRight: 10}}>●</span>
                <span>分镜导出了，可直接进审校流程。</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom prompt & status bar */}
        <div>
          {step4In > 0.5 && (
            <div
              style={{
                fontSize: 19,
                color: '#1F1A16',
                marginBottom: 18,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span style={{color: '#D97757', marginRight: 10}}>❯</span>
              {caretBlink && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 10,
                    height: 21,
                    backgroundColor: '#2B2520',
                  }}
                />
              )}
            </div>
          )}

          <div
            style={{
              paddingTop: 14,
              borderTop: '1px solid #E2DBD0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 14,
              color: '#7E756C',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <span style={{color: '#438A53', fontWeight: 600}}>video-workflow (main)</span>
              <span>Opus 4.6</span>
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <span>ctx</span>
                <div
                  style={{
                    width: 96,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#DED7CC',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${progressPct}%`,
                      height: '100%',
                      backgroundColor: '#56A366',
                    }}
                  />
                </div>
                <span style={{color: '#438A53'}}>{progressPct}%</span>
              </div>
            </div>
            <span>⏵⏵ bypass permissions on (shift+tab to cycle)</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
