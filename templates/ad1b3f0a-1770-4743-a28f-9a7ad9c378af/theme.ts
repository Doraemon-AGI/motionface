export const C = {
  deskDark: '#1b1007',
  deskMid: '#3d2512',
  deskLight: '#5a381c',
  paper: '#f3e6cc',
  paperWarm: '#e8d5b0',
  paperEdge: '#c9b28a',
  ink: '#171512',
  navy: '#0d3a4b',
  teal: '#104743',
  tealLight: '#1d6b5b',
  moon: '#f5e9c8',
  accent: '#d9ff6a',
  red: '#c93b2b',
  gold: '#d89b3c',
  shadow: 'rgba(0,0,0,0.42)',
};

export type Caption = {from: number; to: number; text: string};

/** 字幕时间线（帧，30fps，总 1146 帧） */
export const CAPTIONS: Caption[] = [
  {from: 0, to: 135, text: '我通常不会给Omni模型直接写提示词'},
  {from: 135, to: 180, text: '而是反复和 Gemini 对话'},
  {from: 180, to: 270, text: '产生一套视频生成提示词'},
  {from: 270, to: 315, text: '例如我会从不同的角度进行约束'},
  {from: 315, to: 360, text: '例如世界观和故事背景层面'},
  {from: 360, to: 405, text: '这条片子的时间跨度'},
  {from: 405, to: 495, text: '每个镜头都有哪些特殊的时代背景'},
  {from: 495, to: 540, text: '不同的镜头分别应用'},
  {from: 540, to: 585, text: '什么样的画面风格'},
  {from: 585, to: 630, text: '同时剪辑节奏和声音'},
  {from: 630, to: 675, text: '设计也会一同定义'},
  {from: 675, to: 720, text: '跨模态的约束往往能让AI'},
  {from: 720, to: 810, text: '产出不同于平均水平的内容'},
  {from: 810, to: 855, text: '在内容不再稀缺的今天'},
  {from: 855, to: 1035, text: '足够多的约束意味着独特性'},
  {from: 1035, to: 1146, text: '也能让一条视频脱颖而出'},
];

export const TAGS = [
  {label: '世界观·故事', color: '#1d6b5b', icon: '◎'},
  {label: '时间跨度', color: '#b87a2a', icon: '⧗'},
  {label: '时代背景', color: '#c93b2b', icon: '▦'},
  {label: '画面风格', color: '#2b5470', icon: '✎'},
  {label: '节奏声音', color: '#6b4a7a', icon: '♫'},
];

export const SHOTS = [
  {year: '1925', title: '镜头 1', sky: ['#e8a45c', '#c45e3a'], ground: '#2b1a16', kind: 'train'},
  {year: '1965', title: '镜头 2', sky: ['#7fc4e8', '#2b6fa8'], ground: '#e8d9a8', kind: 'rocket'},
  {year: '1995', title: '镜头 3', sky: ['#2f6fb0', '#152f5c'], ground: '#10213e', kind: 'city'},
  {year: '2035', title: '镜头 4', sky: ['#244a5c', '#0b1d2a'], ground: '#122c33', kind: 'wind'},
];
