# 性能对比 (/docs/metrics/performance)



本页记录 G6Lite、G6、Sigma.js 和 ECharts Graph 系列的首绘耗时与 UMD 文件体积。首绘使用同一份预置坐标数据。2026-11-13 的 G6Lite 首绘测试使用版本字段为 `0.1.0` 的本地开发构建。

原始记录未保存该开发构建的源码提交号或包完整性标识，因此这些结果仅对应当时的构建。正式包的首绘性能需要单独复测。下方 [UMD 文件体积](#umd-size)列出布局重构构建和已发布 CDN 产物的测量值。

<span id="常用图库选型对比" style="{ display: 'block', scrollMarginTop: '8rem' }" />

<span id="当前公开口径" style="{ display: 'block', scrollMarginTop: '8rem' }" />

## 首绘耗时 [#render-time]

表中是从创建图到渲染 API 完成后再经过两帧的中位耗时，单位为毫秒。本轮使用无头 Chromium，WebGL 由 SwiftShader 软件渲染。

| npm 包                               | 渲染器       | 1,000 节点 / 3,000 边（ms） | 5,000 节点 / 15,000 边（ms） |
| ----------------------------------- | --------- | ---------------------: | ----------------------: |
| `@antv/g6-lite` 开发构建（`0.1.0`）       | WebGL     |                  134.1 |                   146.1 |
| `@antv/g6@5.1.1`                    | Canvas 2D |                  297.4 |                 1,502.2 |
| `sigma@4.0.4` + `graphology@0.26.0` | WebGL 2   |                  466.1 |                   748.4 |
| `echarts@6.1.0`                     | Canvas 2D |                   56.6 |                   236.3 |

<span id="环境要求" style="{ display: 'block', scrollMarginTop: '8rem' }" />

<span id="如何进行数值对比" style="{ display: 'block', scrollMarginTop: '8rem' }" />

### 测试条件 [#benchmark-method]

* Apple M3 Pro，macOS（Darwin 25.2.0），无头 Chromium 151.0.7922.34。画布 900 × 600 CSS 像素，DPR 1。WebGL 渲染器为 `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (LLVM 10.0.0) (0x0000C0DE)), SwiftShader driver)`。
* 数据使用相同节点、边和固定坐标，绘制圆形节点与直线边，关闭标签和动画，不运行布局。每个规模下，每个库预热 3 次后交错测量 20 次，测完销毁实例。
* 库在计时前已加载。计时包含图实例和内部模型的创建、首次渲染与两次帧回调。Sigma.js 包含 Graphology 建图。该指标反映本场景的首绘等待，GPU 执行时间、布局和交互需分别测量。 [下载原始样本](/benchmarks/graph-performance.json)

本轮结果只适用于上述测试环境，不代表最低浏览器版本认证。各浏览器的能力版本参考与尚未覆盖的验收范围见[最低浏览器版本](/docs/compatibility/browser#最低浏览器版本)。

<span id="bundle-size" style="{ display: 'block', scrollMarginTop: '8rem' }" />

## UMD 文件体积 [#umd-size]

首页展示 [PR #75 的布局重构源码构建](https://github.com/antvis/G6Lite/commit/34bf8b6d8bdac3ee97f339e2f06314c279d7c865)。2026-11-30 构建后运行 `npm run size`，用 Node.js 的默认 gzip 设置测得 `dist/g6-lite.min.js` 为 &#x2A;*118,503 字节（118.5 kB）**，压缩前为 408.1 kB。该构建包含四种内置力导向布局和运行时依赖。其他布局可从 `@antv/layout` 按需导入。 [内置与外部布局](/docs/guides/layout-overview#builtin-and-external-layouts)

下表使用 `gzip -9` 测量已发布的 CDN 产物。G6Lite 使用 npm 上的 `@antv/g6-lite@0.1.0`，其他库使用 unpkg 上的 UMD 文件。1 kB = 1,000 字节。

| 库                                   | UMD 产物                                   | 压缩前（kB） | gzip 后（kB） |
| ----------------------------------- | ---------------------------------------- | ------: | ---------: |
| `@antv/g6-lite@0.1.0`               | `g6-lite.min.js`                         |   504.2 |      150.3 |
| `@antv/g6@5.1.1`                    | `g6.min.js`                              | 1,383.3 |      390.6 |
| `echarts@6.1.0`                     | `echarts.min.js`                         | 1,121.9 |      368.2 |
| `sigma@4.0.4` + `graphology@0.26.0` | `sigma.min.js` + `graphology.umd.min.js` |   466.7 |      117.6 |

### 复测 UMD 体积 [#umd-measurement]

从要测量的源码提交构建 G6Lite，再运行体积检查。

```bash
npm run build
npm run size
```

测量已发布产物时，下载表中对应版本的 UMD 文件，再用 `gzip -9 -c <文件路径> | wc -c` 获取字节数。

## 业务图怎么测 [#performance-tuning]

用真实数据和目标设备分别记录布局、首绘和交互。首屏慢先拆开布局与绘制，再评估 Worker。更新卡顿时，复用图实例，通过增量 API 更新数据或状态。缩放掉帧时，逐项对比标签、装饰和视口尺寸。反复挂载后检查销毁与监听清理。 [Worker 布局](/docs/guides/layout-worker) · [数据写入](/docs/api/graph#graph-data-mutations) · [标签策略](/docs/api/options#options-label)

**相关可运行示例**

* [200 节点](/docs/examples/large)
* [5000 节点与标签](/docs/examples/large-labeled)
* [AI Papers 大规模关系图](/docs/examples/real-dataset)
