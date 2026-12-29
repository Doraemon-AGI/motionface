# motionface

[motionface.cc](https://motionface.cc/) 的 Remotion 模板脚手架仓库：用代码写动效，渲染成视频，再绑定回广场的动效片段。

## 快速开始

```bash
npm install
npm run studio     # 打开 Remotion Studio 实时预览
npm run render     # 渲染成 out/motion.mp4
npm run typecheck  # 类型检查
```

## 目录

```
src/
  index.ts    # 入口，调用 registerRoot
  Root.tsx    # 注册 Composition（尺寸、时长、帧率在这里改）
  Motion.tsx  # 起始动效模板，替换成你的内容
remotion.config.ts
```

## 换成自己的模板

1. 编辑 `src/Motion.tsx`，或新增组件并在 `src/Root.tsx` 里注册新的 `Composition`。
2. `npm run studio` 预览，`npm run render` 导出视频。
3. 在 motionface.cc 对应片段页点「绑定仓库」，填入本仓库地址（仓库需保持公开）。
