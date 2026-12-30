import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * 文件自动归类
 * 1920×1080 / 30fps / 180 frames (6.0s)
 *
 * macOS Finder window centered on a dark espresso desktop (#32281E). Nine scattered
 * document files first align into a clean 3×3 grid as three sky-blue folders
 * ("Documents", "Media", "Data") pop up along the bottom, then neatly fly into
 * their matching category folders.
 */

const CLAMP = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", sans-serif';

interface FileItem {
  name: string;
  ext: string;
  badgeColor: string;
  sx: number;
  sy: number;
  col: number;
  row: number;
  folderIdx: number; // 0, 1, or 2
}

const FILES: FileItem[] = [
  {name: 'brief.pdf', ext: 'PDF', badgeColor: '#E5484D', sx: 460, sy: 110, col: 0, row: 0, folderIdx: 0},
  {name: 'notes.docx', ext: 'DOC', badgeColor: '#3B82F6', sx: 685, sy: 72, col: 1, row: 0, folderIdx: 0},
  {name: 'hero.png', ext: 'PNG', badgeColor: '#10B981', sx: 590, sy: 195, col: 2, row: 0, folderIdx: 1},
  {name: 'budget.xlsx', ext: 'XLS', badgeColor: '#22C55E', sx: 760, sy: 175, col: 0, row: 1, folderIdx: 2},
  {name: 'clip.mp4', ext: 'MP4', badgeColor: '#8B5CF6', sx: 515, sy: 292, col: 1, row: 1, folderIdx: 1},
  {name: 'report.pdf', ext: 'PDF', badgeColor: '#E5484D', sx: 710, sy: 280, col: 2, row: 1, folderIdx: 0},
  {name: 'metrics.csv', ext: 'CSV', badgeColor: '#F59E0B', sx: 365, sy: 345, col: 0, row: 2, folderIdx: 2},
  {name: 'cover.jpg', ext: 'JPG', badgeColor: '#10B981', sx: 605, sy: 372, col: 1, row: 2, folderIdx: 1},
  {name: 'users.json', ext: 'JSON', badgeColor: '#6366F1', sx: 795, sy: 355, col: 2, row: 2, folderIdx: 2},
];

const FOLDERS = [
  {label: 'Documents', x: 215},
  {label: 'Media', x: 525},
  {label: 'Data', x: 835},
];

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Stage 1 (frames 12..36): 3 blue category folders pop up at the bottom of the Finder canvas
  // Stage 2 (frames 34..68): scattered files align into an orderly 3×3 grid
  // Stage 3 (frames 94..132): files fly down into their respective folders and vanish

  const alignP = interpolate(f, [34, 68], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#32281E',
        fontFamily: FONT,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Centered macOS Finder window */}
      <div
        style={{
          position: 'absolute',
          left: 340,
          top: 150,
          width: 1240,
          height: 780,
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255,255,255,0.12)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top window titlebar */}
        <div
          style={{
            height: 46,
            backgroundColor: '#F6F5F7',
            borderBottom: '1px solid #E5E4E8',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            position: 'relative',
          }}
        >
          <div style={{display: 'flex', gap: 8}}>
            <span style={{width: 12, height: 12, borderRadius: 6, backgroundColor: '#FF5F57'}} />
            <span style={{width: 12, height: 12, borderRadius: 6, backgroundColor: '#FEBC2E'}} />
            <span style={{width: 12, height: 12, borderRadius: 6, backgroundColor: '#28C840'}} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              textAlign: 'center',
              fontSize: 14,
              fontWeight: 600,
              color: '#4A494D',
            }}
          >
            Downloads
          </div>
        </div>

        {/* Window body: Sidebar + Main Workspace */}
        <div style={{flex: 1, display: 'flex', position: 'relative'}}>
          {/* Left Finder Sidebar */}
          <div
            style={{
              width: 196,
              backgroundColor: '#F3F2F7',
              borderRight: '1px solid #E6E5EA',
              padding: '18px 12px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{fontSize: 11, fontWeight: 600, color: '#9A999E', paddingLeft: 10}}>
              Favorites
            </div>
            {['AirDrop', 'Recents', 'Desktop', 'Documents', 'Downloads'].map((item) => {
              const active = item === 'Downloads';
              return (
                <div
                  key={item}
                  style={{
                    padding: '7px 10px',
                    borderRadius: 7,
                    backgroundColor: active ? '#257AFD' : 'transparent',
                    color: active ? '#FFFFFF' : '#4A494F',
                    fontSize: 13,
                    fontWeight: active ? 600 : 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 2,
                      backgroundColor: active ? '#FFFFFF' : '#65A4FE',
                      opacity: 0.88,
                    }}
                  />
                  {item}
                </div>
              );
            })}
          </div>

          {/* Right Finder Canvas (1044 x 734) */}
          <div style={{flex: 1, position: 'relative', backgroundColor: '#FFFFFF'}}>
            {/* Document files */}
            {FILES.map((file, idx) => {
              const gx = 225 + file.col * 310;
              const gy = 88 + file.row * 138;
              const baseX = interpolate(alignP, [0, 1], [file.sx, gx]);
              const baseY = interpolate(alignP, [0, 1], [file.sy, gy]);

              const flyStart = 96 + idx * 2.2;
              const flyP = interpolate(f, [flyStart, flyStart + 22], [0, 1], {
                ...CLAMP,
                easing: Easing.inOut(Easing.cubic),
              });
              const targetFolder = FOLDERS[file.folderIdx];
              const curX = interpolate(flyP, [0, 1], [baseX, targetFolder.x + 12]);
              const curY = interpolate(flyP, [0, 1], [baseY, 580]);
              const fileScale = interpolate(flyP, [0, 0.7, 1], [1, 0.72, 0.15], CLAMP);
              const fileOpacity = interpolate(flyP, [0, 0.82, 1], [1, 0.9, 0], CLAMP);

              if (fileOpacity <= 0.01) return null;

              return (
                <div
                  key={file.name}
                  style={{
                    position: 'absolute',
                    left: curX,
                    top: curY,
                    width: 72,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    opacity: fileOpacity,
                    transform: `scale(${fileScale.toFixed(3)})`,
                  }}
                >
                  {/* folded-corner document icon */}
                  <svg width={52} height={64} viewBox="0 0 52 64">
                    <path
                      d="M 6 2 H 36 L 48 14 V 60 Q 48 62 46 62 H 6 Q 4 62 4 60 V 4 Q 4 2 6 2 Z"
                      fill="#FAFBFD"
                      stroke="#D5D9E2"
                      strokeWidth={1.8}
                    />
                    <path d="M 36 2 V 14 H 48" fill="#EBEEF5" stroke="#D5D9E2" strokeWidth={1.4} />
                    <rect x={11} y={24} width={28} height={14} rx={3} fill={file.badgeColor} />
                    <text
                      x={25}
                      y={34}
                      textAnchor="middle"
                      fontSize={9.5}
                      fontWeight={800}
                      fill="#FFFFFF"
                    >
                      {file.ext}
                    </text>
                    <rect x={12} y={44} width={26} height={2.5} rx={1} fill="#D5D9E2" />
                    <rect x={12} y={50} width={18} height={2.5} rx={1} fill="#E1E4EC" />
                  </svg>
                  <span
                    style={{
                      marginTop: 4,
                      fontSize: 11,
                      color: '#5B5B62',
                      fontWeight: 500,
                    }}
                  >
                    {file.name}
                  </span>
                </div>
              );
            })}

            {/* Three bottom macOS blue folders */}
            {FOLDERS.map((fd, i) => {
              const enterFrame = 12 + i * 7;
              const pop = spring({
                frame: Math.max(0, f - enterFrame),
                fps,
                config: {damping: 13, stiffness: 200, mass: 0.7},
              });
              const alpha = interpolate(f, [enterFrame, enterFrame + 6], [0, 1], CLAMP);
              // Gentle gulp bounce when files land around frames 116..134
              const receivePulse = interpolate(
                f,
                [112 + i * 4, 118 + i * 4, 126 + i * 4],
                [1, 1.1, 1],
                CLAMP,
              );

              return (
                <div
                  key={fd.label}
                  style={{
                    position: 'absolute',
                    left: fd.x,
                    top: 562,
                    width: 96,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    opacity: alpha,
                    transform: `scale(${(pop * receivePulse).toFixed(4)})`,
                  }}
                >
                  <svg width={84} height={68} viewBox="0 0 84 68">
                    <defs>
                      <linearGradient id={`mac-fld-${i}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6DC4FF" />
                        <stop offset="100%" stopColor="#2894F4" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 4 10 Q 4 5 9 5 H 30 L 37 12 H 75 Q 80 12 80 17 V 58 Q 80 63 75 63 H 9 Q 4 63 4 58 Z"
                      fill="#2384DF"
                    />
                    <rect
                      x={4}
                      y={17}
                      width={76}
                      height={46}
                      rx={6}
                      fill={`url(#mac-fld-${i})`}
                    />
                  </svg>
                  <span
                    style={{
                      marginTop: 5,
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: '#3A3A40',
                    }}
                  >
                    {fd.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
