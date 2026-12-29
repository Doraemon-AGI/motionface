# Motion Face · Remotion 复刻合集

一个公开仓库收录所有 Motion Face 动效片段的 Remotion 可编辑源码。每个片段一个独立目录 + 一个独立 Composition，共用同一份依赖，装一次即可渲染全部。

## 模板索引

| 动效片段 ID | 标题 | 目录 | 规格 |
|---|---|---|---|
| `ad1b3f0a-1770-4743-a28f-9a7ad9c378af` | 立体书：约束越多，作品越能脱颖而出 | `templates/ad1b3f0a-1770-4743-a28f-9a7ad9c378af/` | 1920×1080 / 30fps / 1146 帧（38.2s） |
| `4d16d9f6-2002-49f8-9b93-b7e3bb4b2c0e` | 六卡片 · 连续运镜空间画廊 | `templates/4d16d9f6-2002-49f8-9b93-b7e3bb4b2c0e/` | 1920×1080 / 60fps / 776 帧（13.0s） |
| `41c7c972-ab9f-42e2-8cd9-bd4382114bf1` | 一张卡拆成两类｜分类对比动效 | `templates/41c7c972-ab9f-42e2-8cd9-bd4382114bf1/` | 1280×720 / 30fps / 87 帧（2.9s） |
| `7f6a33d3-83e5-4c41-89fe-0910881e46c6` | 鱼眼畸变效果（Fisheye + 摩尔纹 + 暗角） | `templates/7f6a33d3-83e5-4c41-89fe-0910881e46c6/` | 1080×1102 / 30fps / 60 帧（2.0s） |
| `24c4cf6a-0746-47e5-8dfc-f1db46c13fad` | 画中画旋落交接 | `templates/24c4cf6a-0746-47e5-8dfc-f1db46c13fad/` | 1920×1080 / 30fps / 92 帧（3.05s） |
| `Motion` | 起始脚手架模板 | `src/Motion.tsx` | 1080×1920 / 30fps / 120 帧 |

## 快速开始

```sh
npm install
npm run studio     # Remotion Studio，左侧可切换任意 Composition
npm run typecheck  # 类型检查
```

## 渲染指定片段

Composition ID 与动效片段 ID 一致：

```sh
npx remotion render src/index.ts ad1b3f0a-1770-4743-a28f-9a7ad9c378af out/ad1b3f0a-1770-4743-a28f-9a7ad9c378af.mp4
```

渲染默认脚手架：

```sh
npm run render     # 输出 out/motion.mp4
```

## 新增模板

1. 在 `templates/<片段ID>/` 下放入 Remotion 组件；
2. 在 `src/Root.tsx` 里新增一个 `<Composition id="<片段ID>" ... />`；
3. 在上方索引表加一行。
