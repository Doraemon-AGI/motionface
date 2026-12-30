import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 摄像机·光锥揭画（Camera Beam Reveal · HTML/SVG）
 * 1920×1080 / 60fps / 288 frames (4.8s)
 *
 * A royal-blue camera body bounds up and settles, catches its falling emerald lens
 * hood, and switches on a wide projection cone that dynamically reveals a 2×2
 * pastel media grid ("素材 1" .. "素材 4") as the camera sweeps across the stage.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';

const kf = (f: number, inp: number[], out: number[]) => interpolate(f, inp, out, CLAMP);

function poseAt(f: number) {
  // Royal-blue camera body center (cx, cy) and aim direction in degrees (0 = right, -90 = up)
  const cx = kf(
    f,
    [0, 4, 12, 24, 34, 42, 52, 64, 72, 92, 100, 108, 114, 124, 134, 146, 158, 168, 180, 194, 212, 224, 236, 248, 258, 268, 276, 286],
    [957, 957, 957, 942, 930, 976, 971, 958, 957, 957, 957, 957, 936, 680, 392, 378, 405, 675, 1272, 1372, 1405, 1216, 710, 635, 690, 1298, 1746, 2020],
  );
  const cy = kf(
    f,
    [0, 4, 12, 24, 34, 42, 52, 64, 72, 84, 96, 100, 106, 114, 124, 134, 146, 158, 168, 180, 194, 212, 224, 236, 248, 258, 268, 286],
    [1160, 888, 495, 223, 138, 128, 183, 357, 687, 694, 561, 555, 668, 666, 585, 496, 488, 392, 316, 211, 213, 220, 281, 512, 538, 536, 504, 504],
  );
  const deg = kf(
    f,
    [0, 24, 38, 48, 64, 72, 112, 124, 134, 148, 160, 170, 182, 194, 214, 226, 238, 256, 268, 286],
    [-90, -90, -135, -55, -90, -90, -90, -32, -16, -15, -8, 65, 138, 143, 145, 96, -18, -21, 0, 0],
  );
  return {cx, cy, deg};
}

export const Scene: React.FC = () => {
  const f = useCurrentFrame();

  const cur = poseAt(f);
  const prev1 = poseAt(Math.max(0, f - 1.8));
  const prev2 = poseAt(Math.max(0, f - 3.6));
  const speed = Math.hypot(cur.cx - prev1.cx, cur.cy - prev1.cy);
  const showTrail = speed > 18;

  // Falling emerald lens hood before docking at frame 102
  const lensAttached = f >= 102;
  const freeLensVisible = f >= 68 && f < 102;
  const freeLensY = interpolate(f, [68, 84, 90, 102], [-60, 142, 145, cur.cy - 98], {
    ...CLAMP,
    easing: Easing.inOut(Easing.quad),
  });

  // Projection cone activates at frame 102 and sweeps until exit
  const coneExpand = interpolate(f, [101, 106], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const coneFadeOut = interpolate(f, [270, 283], [1, 0], CLAMP);
  const coneActive = coneExpand * coneFadeOut;

  // Build cone triangle polygon in world coordinates from lens apex
  const rad = (cur.deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  // Lens apex sits 108px ahead of body center
  const apexX = cur.cx + cos * 108;
  const apexY = cur.cy + sin * 108;
  const reach = 2400 * coneExpand;
  const halfSpread = (36 * Math.PI) / 180;
  const p1x = apexX + Math.cos(rad - halfSpread) * reach;
  const p1y = apexY + Math.sin(rad - halfSpread) * reach;
  const p2x = apexX + Math.cos(rad + halfSpread) * reach;
  const p2y = apexY + Math.sin(rad + halfSpread) * reach;
  const conePoints = `${apexX.toFixed(1)},${apexY.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`;

  const renderCamera = (pose: {cx: number; cy: number; deg: number}, opacity: number, withLens: boolean) => (
    <g
      transform={`translate(${pose.cx.toFixed(1)} ${pose.cy.toFixed(1)}) rotate(${pose.deg.toFixed(2)})`}
      opacity={opacity}
    >
      {withLens && (
        <polygon points="74,-22 126,-50 126,50 74,22" fill="#008E62" />
      )}
      <rect
        x={-78}
        y={-106}
        width={156}
        height={212}
        rx={28}
        fill="#18329F"
      />
    </g>
  );

  const quadrants: Array<{
    label: string;
    x: number;
    y: number;
    w: number;
    h: number;
    bg: string;
    fg: string;
  }> = [
    {label: '素材 1', x: 0, y: 0, w: 953, h: 533, bg: '#C9C7D1', fg: '#1D37B8'},
    {label: '素材 2', x: 967, y: 0, w: 953, h: 533, bg: '#C2DCC3', fg: '#00885A'},
    {label: '素材 3', x: 0, y: 547, w: 953, h: 533, bg: '#C2DCC3', fg: '#00885A'},
    {label: '素材 4', x: 967, y: 547, w: 953, h: 533, bg: '#C9C7D1', fg: '#1D37B8'},
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F2E9D6',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
        <defs>
          <clipPath id="camera-beam-clip">
            <polygon points={conePoints} />
          </clipPath>
        </defs>

        {/* Revealed 2x2 media grid inside the camera's projection beam */}
        {coneActive > 0.01 && (
          <g clipPath="url(#camera-beam-clip)" opacity={coneFadeOut}>
            {quadrants.map((q) => (
              <g key={q.label}>
                <rect x={q.x} y={q.y} width={q.w} height={q.h} fill={q.bg} />
                <text
                  x={q.x + q.w * 0.5}
                  y={q.y + q.h * 0.54}
                  textAnchor="middle"
                  fill={q.fg}
                  fontSize={64}
                  fontWeight={700}
                  fontStyle="italic"
                  letterSpacing={2}
                >
                  {q.label}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Free-falling emerald lens hood prior to docking */}
        {freeLensVisible && (
          <g transform={`translate(957 ${freeLensY.toFixed(1)}) rotate(-90)`}>
            <polygon points="0,-22 52,-50 52,50 0,22" fill="#008E62" />
          </g>
        )}

        {/* Motion-blur ghost trails on fast camera sweeps */}
        {showTrail && f > 2 && renderCamera(prev2, 0.16, lensAttached)}
        {showTrail && f > 1 && renderCamera(prev1, 0.32, lensAttached)}

        {/* Main royal-blue camera + emerald lens */}
        {f >= 2 && renderCamera(cur, 1, lensAttached)}
      </svg>
    </AbsoluteFill>
  );
};
