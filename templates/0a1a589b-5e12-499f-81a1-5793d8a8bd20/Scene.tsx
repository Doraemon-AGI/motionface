import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * AI 输入页(可换 AI)
 * 1920×1080 / 30fps / 180 frames (6.0s)
 *
 * Warm espresso canvas (#292019), coral sparkle + serif greeting "How can I help you today?",
 * rounded white prompt composer with model selector ("Claude Sonnet 4.5"), realistic typing
 * animation, and an incoming cursor clicking the coral send button.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const PROMPT_TEXT = "Let's design an interface for a new AI workbench";

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const uiEnter = interpolate(f, [0, 12], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  // Typing frames 16..102
  const typedCount =
    f < 16
      ? 0
      : f >= 126
        ? 0
        : Math.min(
            PROMPT_TEXT.length,
            Math.floor(interpolate(f, [16, 100], [0, PROMPT_TEXT.length], CLAMP)),
          );
  const shownText = PROMPT_TEXT.slice(0, typedCount);
  const caretOn = f < 126 && Math.floor(f / 9) % 2 === 0;

  // Cursor flies in from bottom-right (frames 98..122), clicks at frame 124, exits frames 134..156
  const cursorEnter = interpolate(f, [98, 122], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const cursorExit = interpolate(f, [134, 158], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorX =
    f <= 134
      ? interpolate(cursorEnter, [0, 1], [1540, 1304])
      : interpolate(cursorExit, [0, 1], [1304, 1960]);
  const cursorY =
    f <= 134
      ? interpolate(cursorEnter, [0, 1], [860, 628])
      : interpolate(cursorExit, [0, 1], [628, 490]);

  const clickScale = interpolate(f, [121, 125, 130], [1, 0.86, 1], CLAMP);
  const sentFlash = interpolate(f, [124, 128, 142], [0, 1, 0], CLAMP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#292019',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Greeting header */}
      <div
        style={{
          position: 'absolute',
          top: 356,
          left: 0,
          width: 1920,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          opacity: uiEnter,
          transform: `translateY(${((1 - uiEnter) * 12).toFixed(2)}px)`,
        }}
      >
        {/* Coral starburst icon */}
        <svg width={32} height={32} viewBox="0 0 32 32">
          <g fill="none" stroke="#D97253" strokeWidth={2.6} strokeLinecap="round">
            <line x1={16} y1={3} x2={16} y2={29} />
            <line x1={3} y1={16} x2={29} y2={16} />
            <line x1={6.8} y1={6.8} x2={25.2} y2={25.2} />
            <line x1={25.2} y1={6.8} x2={6.8} y2={25.2} />
          </g>
        </svg>
        <span
          style={{
            color: '#F3EFEA',
            fontSize: 42,
            fontWeight: 500,
            fontFamily: 'Georgia, "Noto Serif", serif',
            letterSpacing: -0.4,
          }}
        >
          How can I help you today?
        </span>
      </div>

      {/* Prompt Composer Box */}
      <div
        style={{
          position: 'absolute',
          left: 590,
          top: 472,
          width: 740,
          height: 186,
          borderRadius: 24,
          backgroundColor: '#FFFFFF',
          boxShadow: `0 18px 46px rgba(0, 0, 0, 0.28), 0 0 0 ${1 + sentFlash * 3}px rgba(217, 114, 83, ${(0.18 + sentFlash * 0.55).toFixed(2)})`,
          padding: '24px 26px 18px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: uiEnter,
          transform: `translateY(${((1 - uiEnter) * 16).toFixed(2)}px)`,
        }}
      >
        {/* Input text line */}
        <div
          style={{
            fontSize: 20,
            fontWeight: 450,
            color: shownText ? '#24211E' : '#A6A19B',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", sans-serif',
            display: 'flex',
            alignItems: 'center',
            minHeight: 28,
          }}
        >
          <span>{shownText}</span>
          {caretOn && (
            <span
              style={{
                display: 'inline-block',
                width: 2,
                height: 22,
                backgroundColor: '#D97253',
                marginLeft: 2,
              }}
            />
          )}
          {!shownText && f >= 127 && (
            <span style={{color: '#B5B0AA'}}>Reply to AI...</span>
          )}
        </div>

        {/* Bottom toolbar: quick tools + model selector + coral send button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            {['+', '⚙', '◷'].map((ic, idx) => (
              <div
                key={idx}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  border: '1px solid #E7E4DF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#7B7670',
                  fontSize: 15,
                  fontFamily: 'sans-serif',
                }}
              >
                {ic}
              </div>
            ))}
            <div
              style={{
                marginLeft: 6,
                padding: '5px 12px',
                borderRadius: 8,
                backgroundColor: '#F7F5F2',
                color: '#57534E',
                fontSize: 13.5,
                fontWeight: 500,
                fontFamily: '-apple-system, "Inter", sans-serif',
              }}
            >
              Claude Sonnet 4.5 ⌄
            </div>
          </div>

          {/* Coral send button */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: shownText || f >= 122 ? '#D97253' : '#E8B8A9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${clickScale.toFixed(3)})`,
            }}
          >
            <svg width={18} height={18} viewBox="0 0 18 18">
              <path
                d="M 9 14 V 4 M 4.5 8.5 L 9 4 L 13.5 8.5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Animated desktop pointer */}
      {f >= 98 && f <= 158 && (
        <svg
          width={44}
          height={44}
          viewBox="0 0 44 44"
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            transform: `scale(${clickScale.toFixed(3)})`,
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.38))',
            pointerEvents: 'none',
          }}
        >
          <path
            d="M 4 3 L 4 33 L 12.5 25.5 L 18.5 38 L 23.5 35.5 L 17.5 23.5 L 28.5 23.5 Z"
            fill="#FFFFFF"
            stroke="#1E1B18"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};
