import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 机械劳动与创意
 * 1920×1080 / 60fps / 900 frames (15.0s)
 *
 * Deep obsidian-emerald motion explainer:
 * Act 1 (0..225): "模板化的流程" — four workflow nodes (Aroll -> Broll -> 精剪 -> 输出) connect in sequence.
 * Act 2 (225..620): "AI 处理重复的机械劳动" — live timeline clips perform "去重" (deduplicate),
 *   "压缩停顿" (ripple-close gaps), and "排列素材" (auto-align B-roll under A-roll).
 * Act 3 (620..900): Climax typography — "一条好作品的核心" crowned with radiant neon-green "你的创意".
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const SANS = '"PingFang SC", "Hiragino Sans GB", "Inter", "Microsoft YaHei", sans-serif';
const SERIF = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, serif';
const LIME = '#8AE834';

const WaveformClip: React.FC<{
  x: number;
  w: number;
  opacity?: number;
  muted?: boolean;
}> = ({x, w, opacity = 1, muted = false}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: 18,
      width: w,
      height: 78,
      borderRadius: 12,
      backgroundColor: muted ? 'rgba(92, 114, 84, 0.35)' : LIME,
      border: muted ? '2px dashed rgba(138, 232, 52, 0.4)' : '2px solid #C2FF7D',
      boxShadow: muted ? 'none' : '0 0 26px rgba(138, 232, 52, 0.32)',
      opacity,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      padding: '0 10px',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}
  >
    {Array.from({length: Math.max(6, Math.floor(w / 14))}, (_, i) => {
      const h = 14 + Math.abs(Math.sin(i * 1.37) * 34);
      return (
        <div
          key={i}
          style={{
            width: 3,
            height: h,
            borderRadius: 2,
            backgroundColor: muted ? 'rgba(200,220,190,0.4)' : 'rgba(16, 40, 8, 0.65)',
          }}
        />
      );
    })}
  </div>
);

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const act1Op = interpolate(f, [196, 224], [1, 0], CLAMP);
  const act2Op =
    interpolate(f, [218, 246], [0, 1], CLAMP) * interpolate(f, [590, 625], [1, 0], CLAMP);
  const act3Op = interpolate(f, [620, 668], [0, 1], CLAMP);

  // Act 2 step progressions
  const dedupFade = interpolate(f, [290, 340], [1, 0], CLAMP);
  const compressP = interpolate(f, [375, 455], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const brollIn = interpolate(f, [485, 540], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  const subLabel =
    f < 365 ? '去重' : f < 475 ? '压缩停顿' : '排列素材';

  const coreGlow = interpolate(f, [650, 745], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 72% 62% at 50% 42%, #13280B 0%, #070E05 56%, #030503 100%)',
        overflow: 'hidden',
        fontFamily: SANS,
        color: '#F1F5EE',
      }}
    >
      {/* ================= ACT 1: 模板化的流程 ================= */}
      {act1Op > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: act1Op,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 170,
              fontSize: 44,
              fontFamily: SERIF,
              fontWeight: 700,
              letterSpacing: 4,
              color: '#E5EFE0',
            }}
          >
            模板化的流程
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 40}}>
            {[
              {label: 'Aroll', activeAt: 10},
              {label: 'Broll', activeAt: 52},
              {label: '精剪', activeAt: 96},
              {label: '输出', activeAt: 138},
            ].map((node, idx) => {
              const sp = spring({
                frame: Math.max(0, f - node.activeAt),
                fps,
                config: {damping: 14, stiffness: 130},
              });
              const settled = f > 120;
              return (
                <React.Fragment key={node.label}>
                  <div
                    style={{
                      width: 248,
                      height: 178,
                      borderRadius: 34,
                      backgroundColor:
                        settled
                          ? '#F5F7F3'
                          : idx < 2
                            ? LIME
                            : '#3E463C',
                      color: settled || idx < 2 ? '#14200E' : '#94A390',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 44,
                      fontFamily: idx < 2 ? SERIF : SANS,
                      fontWeight: 700,
                      boxShadow: settled
                        ? '0 22px 48px rgba(0, 0, 0, 0.45)'
                        : idx < 2
                          ? '0 0 38px rgba(138, 232, 52, 0.35)'
                          : 'none',
                      transform: `scale(${(0.75 + sp * 0.25).toFixed(3)})`,
                      opacity: interpolate(f - node.activeAt, [0, 16], [0, 1], CLAMP),
                    }}
                  >
                    {node.label}
                  </div>
                  {idx < 3 && (
                    <div
                      style={{
                        fontSize: 34,
                        color: '#6E8F5E',
                        opacity: interpolate(f - (node.activeAt + 22), [0, 14], [0, 1], CLAMP),
                      }}
                    >
                      →
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 2: AI 处理重复的机械劳动 ================= */}
      {act2Op > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: act2Op,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{position: 'absolute', top: 165, textAlign: 'center'}}>
            <div style={{fontSize: 36, fontFamily: SERIF, color: '#D3E2CD', letterSpacing: 2}}>
              AI 处理重复的机械劳动
            </div>
            <div
              style={{
                fontSize: 48,
                fontWeight: 800,
                color: LIME,
                marginTop: 18,
                letterSpacing: 4,
              }}
            >
              {subLabel}
            </div>
          </div>

          {/* Minimal Dark NLE Timeline Container */}
          <div
            style={{
              width: 1320,
              height: 230,
              borderRadius: 24,
              backgroundColor: 'rgba(10, 16, 10, 0.84)',
              border: '1.5px solid rgba(138, 232, 52, 0.24)',
              position: 'relative',
              marginTop: 95,
              padding: 18,
              boxSizing: 'border-box',
              boxShadow: '0 30px 70px rgba(0, 0, 0, 0.65)',
            }}
          >
            {/* A-roll Clips: Deduplicate & Ripple Compress */}
            <WaveformClip x={interpolate(compressP, [0, 1], [48, 260])} w={190} />
            {/* Duplicate clip removed in step 1 */}
            {dedupFade > 0.02 && (
              <WaveformClip x={266} w={135} opacity={dedupFade} muted />
            )}
            <WaveformClip x={interpolate(compressP, [0, 1], [435, 456])} w={205} />
            <WaveformClip x={interpolate(compressP, [0, 1], [728, 667])} w={195} />
            <WaveformClip x={interpolate(compressP, [0, 1], [1005, 868])} w={188} />

            {/* Auto-aligned B-roll clips appearing underneath in step 3 */}
            {brollIn > 0.01 && (
              <>
                <div
                  style={{
                    position: 'absolute',
                    left: 456,
                    top: 118,
                    width: 240,
                    height: 58,
                    borderRadius: 10,
                    backgroundColor: '#E8EEE4',
                    color: '#182414',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    fontWeight: 700,
                    opacity: brollIn,
                    transform: `translateY(${((1 - brollIn) * 26).toFixed(1)}px)`,
                  }}
                >
                  B-roll · 镜头 01
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: 718,
                    top: 118,
                    width: 270,
                    height: 58,
                    borderRadius: 10,
                    backgroundColor: '#E8EEE4',
                    color: '#182414',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    fontWeight: 700,
                    opacity: brollIn,
                    transform: `translateY(${((1 - brollIn) * 26).toFixed(1)}px)`,
                  }}
                >
                  B-roll · 镜头 02
                </div>
              </>
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* ================= ACT 3: 一条好作品的核心 — 你的创意 ================= */}
      {act3Op > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: act3Op,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{textAlign: 'center'}}>
            <div
              style={{
                fontSize: 42,
                fontFamily: SERIF,
                color: '#E5EFE0',
                letterSpacing: 4,
                marginBottom: 24,
              }}
            >
              一条好作品的核心
            </div>
            <div
              style={{
                fontSize: 144,
                fontWeight: 900,
                fontStyle: 'italic',
                letterSpacing: 12,
                color: LIME,
                opacity: 0.25 + coreGlow * 0.75,
                textShadow: `0 0 ${(coreGlow * 54).toFixed(1)}px rgba(138, 232, 52, 0.75)`,
                transform: `scale(${(0.92 + coreGlow * 0.08).toFixed(3)})`,
              }}
            >
              你的创意
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
