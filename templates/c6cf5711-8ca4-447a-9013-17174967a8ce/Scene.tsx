import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 徐汇vs长宁：110倍动迁投入的最终对比（互动结语卡）
 * 1080×1920 / 30fps / 210 frames (7.0s)
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const NUM_FONT = '"DIN Alternate", "Bahnschrift", "Helvetica Neue", Arial, sans-serif';

const easeOut = (f: number, s: number, e: number) =>
  interpolate(f, [s, e], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const codesIn = easeOut(f, 0, 12);
  const titleIn = easeOut(f, 12, 24);
  const vsSp = spring({
    frame: Math.max(0, f - 14),
    fps,
    config: {damping: 12, stiffness: 190, mass: 0.65},
  });
  const vsAlpha = interpolate(f, [14, 19], [0, 1], CLAMP);

  const quoteIn = easeOut(f, 76, 90);
  const inputIn = easeOut(f, 156, 170);

  // District blocks slide slightly inward toward VS badge around frames 10..24
  const slideIn = easeOut(f, 8, 24);
  const leftX = interpolate(slideIn, [0, 1], [105, 190]);
  const rightX = interpolate(slideIn, [0, 1], [735, 650]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F2F0ED',
        color: '#1C1B18',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Top Question */}
      <div
        style={{
          position: 'absolute',
          top: 500,
          left: 0,
          width: 1080,
          textAlign: 'center',
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: 1.5,
          opacity: titleIn,
          transform: `translateY(${((1 - titleIn) * 14).toFixed(1)}px)`,
        }}
      >
        你更看好谁？
      </div>

      {/* Left: 310104 徐汇 */}
      <div
        style={{
          position: 'absolute',
          left: leftX,
          top: 660,
          width: 240,
          textAlign: 'center',
          opacity: codesIn,
        }}
      >
        <div
          style={{
            fontFamily: NUM_FONT,
            fontSize: 74,
            fontWeight: 700,
            color: '#B4830E',
            letterSpacing: 1,
          }}
        >
          310104
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 32,
            fontWeight: 700,
            color: '#B4830E',
            letterSpacing: 3,
          }}
        >
          徐汇
        </div>
      </div>

      {/* Center VS Circle */}
      {f >= 14 && (
        <div
          style={{
            position: 'absolute',
            left: 482,
            top: 662,
            width: 116,
            height: 116,
            borderRadius: 58,
            backgroundColor: '#23221F',
            color: '#F7F6F3',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: NUM_FONT,
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: 1,
            opacity: vsAlpha,
            transform: `scale(${vsSp.toFixed(4)})`,
          }}
        >
          VS
        </div>
      )}

      {/* Right: 310105 长宁 */}
      <div
        style={{
          position: 'absolute',
          left: rightX,
          top: 660,
          width: 240,
          textAlign: 'center',
          opacity: codesIn,
        }}
      >
        <div
          style={{
            fontFamily: NUM_FONT,
            fontSize: 74,
            fontWeight: 700,
            color: '#3C6D8A',
            letterSpacing: 1,
          }}
        >
          310105
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 32,
            fontWeight: 700,
            color: '#3C6D8A',
            letterSpacing: 3,
          }}
        >
          长宁
        </div>
      </div>

      {/* Mid-lower punchline */}
      {quoteIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 892,
            left: 0,
            width: 1080,
            textAlign: 'center',
            opacity: quoteIn,
            transform: `translateY(${((1 - quoteIn) * 14).toFixed(1)}px)`,
          }}
        >
          <div style={{fontSize: 28, fontWeight: 500, color: '#787772', marginBottom: 14}}>
            或者，你就是
          </div>
          <div style={{fontSize: 42, fontWeight: 800, color: '#22211E', letterSpacing: 1}}>
            4 年前还敢生娃的勇士
          </div>
        </div>
      )}

      {/* Bottom comment prompt pill */}
      {inputIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 220,
            top: 1080,
            width: 640,
            height: 82,
            borderRadius: 41,
            backgroundColor: '#FAF9F7',
            border: '2px solid #DEDCD7',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 38,
            boxSizing: 'border-box',
            fontSize: 28,
            color: '#9C9B95',
            opacity: inputIn,
            transform: `translateY(${((1 - inputIn) * 14).toFixed(1)}px)`,
          }}
        >
          评论区期待你的分享 ...
        </div>
      )}

      {/* Signature */}
      <div
        style={{
          position: 'absolute',
          right: 52,
          bottom: 120,
          fontSize: 25,
          fontWeight: 600,
          color: '#6E6D68',
          letterSpacing: 1,
        }}
      >
        李昂的理想家
      </div>
    </AbsoluteFill>
  );
};
