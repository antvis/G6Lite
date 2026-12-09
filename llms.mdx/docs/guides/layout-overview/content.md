# 布局总览 (/docs/guides/layout-overview)





## 什么是布局 [#什么是布局]

布局决定节点怎么排。比如，流程图可以按步骤从左到右排，关系网可以让联系紧密的节点靠近。如果数据里已经有节点坐标，省略 `layout` 就会沿用 `x` 和 `y`。

## 选择布局 [#选择布局]

| 类型                                                     | 描述                           | 配置示例                                                                  |
| ------------------------------------------------------ | ---------------------------- | --------------------------------------------------------------------- |
| [`force`](/docs/guides/layout-force)                   | 让相连节点靠近，同时拉开节点间距。            | `{ type: 'force', linkDistance: 100 }`                                |
| [`d3-force`](/docs/guides/layout-d3-force)             | 用 D3 力模拟排列关系网络。              | `{ type: 'd3-force', linkDistance: 100 }`                             |
| [`force-atlas2`](/docs/guides/layout-force-atlas2)     | 用力模拟呈现网络中的群组。                | `{ type: 'force-atlas2', kr: 12, kg: 0.5 }`                           |
| [`fruchterman`](/docs/guides/layout-fruchterman)       | 用引力和斥力分布节点。                  | `{ type: 'fruchterman', gravity: 4 }`                                 |
| [`grid`](/docs/guides/layout-grid)                     | **外部。** 排成整齐的行列。             | `{ type: GridLayout, cols: 3 }`                                       |
| [`circular`](/docs/guides/layout-circular)             | **外部。** 沿圆周排列。               | `{ type: CircularLayout, radius: 100 }`                               |
| [`dagre`](/docs/guides/layout-dagre)                   | **外部。** 按流程或依赖关系分层。          | `{ type: DagreLayout, rankdir: 'LR', ranksep: 80 }`                   |
| [`concentric`](/docs/guides/layout-concentric)         | **外部。** 按节点度数排成同心圆。          | `{ type: ConcentricLayout, sortBy: 'degree' }`                        |
| [`radial`](/docs/guides/layout-radial)                 | **外部。** 围绕指定节点，按图上的距离分圈。     | `{ type: RadialLayout, focusNode: '0', unitRadius: 68 }`              |
| [`mds`](/docs/guides/layout-mds)                       | **外部。** 用平面上的距离表现节点在图中的远近。   | `{ type: MDSLayout, linkDistance: 80 }`                               |
| [`indented`](/docs/guides/layout-indented)             | **外部。** 把树排成逐层缩进的目录。         | `{ type: IndentedLayout, indent: 80, rowHeight: 40 }`                 |
| [`mindmap`](/docs/guides/layout-mindmap)               | **外部。** 把树排成脑图分支。            | `{ type: MindmapLayout, levelGap: 120, nodeGap: 30 }`                 |
| [`circle-packing`](/docs/guides/layout-circle-packing) | **外部。** 用嵌套圆展示层级，以叶节点面积表达权重。 | 用 `CirclePackingLayout` 计算圆心与直径，再传给 Graph 绘制。                         |
| [`fishbone`](/docs/guides/layout-fishbone)             | **外部。** 沿鱼骨主干展示分类和条目。        | `{ type: FishboneLayout, categoryGap: 180 }`                          |
| [`random`](/docs/guides/layout-random)                 | **外部。** 在指定范围内随机放置节点。        | `{ type: RandomLayout, width: 800, height: 600, center: [400, 300] }` |

表中的配置对象写在 `layout` 中。更多参数和效果见[布局通用配置项](/docs/guides/layout)。

## 内置与外部布局 [#builtin-and-external-layouts]

本页的外部布局类示例要求 `@antv/g6-lite >= 0.1.1`。从 `0.1.0` 升级时，将 `type: 'dagre'` 等非力导向布局字符串改为从 `@antv/layout` 导入的布局类。`@antv/g6-lite/layouts/*` 和 `g6-lite-layouts.min.js` 已移除，可选布局也改为从 `@antv/layout` 导入，无需注册。

G6Lite 只内置面向大规模图分析的四种力导向布局：`force`、`force-atlas2`、`d3-force`、`fruchterman`，直接用字符串指定即可。

在应用中安装 `@antv/layout`，再导入布局类并作为 `layout.type` 传入。

```bash
npm install @antv/layout@2.1.1
```

```ts
import { Graph } from '@antv/g6-lite';
import { DagreLayout } from '@antv/layout';

const graph = new Graph({
  container: '#container',
  data,
  layout: { type: DagreLayout, rankdir: 'LR', ranksep: 80 },
});
```

也可以省略配置对象，直接传布局类：`layout: DagreLayout`。

外部布局类由各自的实现负责计算。`layout.worker` 调度的是 G6Lite 的字符串内置布局。

## 其他布局 [#optional-layouts]

缩进树、思维导图、鱼骨图、放射布局、MDS 和随机布局同样属于外部布局，直接从 `@antv/layout` 导入对应布局类即可，无需注册。以放射布局为例：

```ts
import { RadialLayout } from '@antv/layout';

const layout = { type: RadialLayout, focusNode: '0', unitRadius: 68 };
```

## 配置与示例 [#配置与示例]

布局类型通过 `layout.type` 指定。下面用 Dagre 把三个步骤从左到右排列。

```ts
import { Graph } from '@antv/g6-lite';
import { DagreLayout } from '@antv/layout';

const graph = new Graph({
  container: '#container',
  data: {
    nodes: [{ id: '提交' }, { id: '审核' }, { id: '发布' }],
    edges: [
      { source: '提交', target: '审核' },
      { source: '审核', target: '发布' },
    ],
  },
  layout: { type: DagreLayout, rankdir: 'LR', ranksep: 80 },
  node: { style: { label: (node) => node.id } },
});

await graph.render();
```

切换下图的 **Layout**，可以比较同一份数据在网格、环形和 Dagre 布局中的效果。力导向布局见[关系网络布局](/docs/guides/layout-networks)。



```ts
const layouts: Record<string, LayoutConfig> = {
  grid: { type: GridLayout, rows: 2, cols: 3, width: 360, height: 160 },
  circular: { type: CircularLayout, radius: 100 },
  dagre: { type: DagreLayout, rankdir: 'LR', nodesep: 64, ranksep: 96, nodeSize: 28 },
};
```

**完整运行代码**

```ts
import { Graph, type FitViewOptions, type LayoutConfig } from '@antv/g6-lite';
import GUI from 'lil-gui';
import { GridLayout } from '@antv/layout';
import { CircularLayout } from '@antv/layout';
import { DagreLayout } from '@antv/layout';

export function getFitOptions(): FitViewOptions {
  return { padding: [56, 48, 76, 48] };
}

export async function run(container: HTMLElement) {
  // #region layout-options
  const layouts: Record<string, LayoutConfig> = {
    grid: { type: GridLayout, rows: 2, cols: 3, width: 360, height: 160 },
    circular: { type: CircularLayout, radius: 100 },
    dagre: { type: DagreLayout, rankdir: 'LR', nodesep: 64, ranksep: 96, nodeSize: 28 },
  };
  // #endregion layout-options
  const graph = new Graph({
    container,
    data: {
      nodes: ['A', 'B', 'C', 'D', 'E', 'F'].map((id) => ({ id })),
      edges: [
        { source: 'A', target: 'B' }, { source: 'A', target: 'C' },
        { source: 'B', target: 'D' }, { source: 'C', target: 'E' },
        { source: 'D', target: 'F' }, { source: 'E', target: 'F' },
      ],
    },
    layout: layouts.grid,
    node: { style: { size: 28, label: (node) => node.id, labelOffsetY: 8 } },
    behaviors: [],
    autoFit: getFitOptions(),
  });
  const ui = createDemoPanel(container);
  let generation = 0;
  const destroy = graph.destroy.bind(graph);
  graph.destroy = () => { generation++; ui.destroy(); destroy(); };
  try {
    await graph.render();
    ui.setStatus('grid ready');
    ui.addChoice('Layout', Object.keys(layouts), 'grid', async (value) => {
      const current = ++generation;
      ui.setStatus('Running…');
      graph.setLayout(layouts[value]);
      try {
        await graph.layout();
        if (current !== generation || graph.destroyed) return;
        graph.fitView(getFitOptions());
        ui.setStatus(`${value} ready`);
      } catch {
        if (current === generation && !graph.destroyed) ui.setStatus('Layout failed');
      }
    });
    return graph;
  } catch (error) {
    graph.destroy();
    throw error;
  }
}


export function createDemoPanel(container: string | HTMLElement, description = '') {
  const host = typeof container === 'string' ? document.querySelector<HTMLElement>(container)! : container;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';

  let gui: GUI | undefined;
  const getGui = () => {
    if (!gui) {
      gui = new GUI({ container: host, width: 160 });
      gui.domElement.classList.add('g6lite-demo-controls');
      gui.domElement.dataset.captureIgnore = '';
      Object.assign(gui.domElement.style, {
        position: 'absolute',
        top: '10px',
        right: '10px',
        zIndex: '30',
        maxWidth: 'calc(100% - 20px)',
        maxHeight: 'calc(100% - 20px)',
      });
    }
    return gui;
  };

  let status: HTMLDivElement | undefined;
  const setStatus = (message: string) => {
    if (!status) {
      status = document.createElement('div');
      status.setAttribute('role', 'status');
      status.dataset.role = 'status';
      status.dataset.captureIgnore = '';
      status.style.cssText =
        'position:absolute;left:12px;bottom:10px;z-index:20;max-width:min(28rem,calc(100% - 24px));color:#64748b;font:12px/1.45 system-ui,sans-serif;pointer-events:none;white-space:pre-wrap;';
      host.append(status);
    }
    status.textContent = message;
  };
  if (description) setStatus(description);

  return {
    get gui() {
      return getGui();
    },
    addAction(label: string, action: () => void, folder = getGui()) {
      return folder.add({ [label]: action }, label);
    },
    addChoice<T extends string>(
      label: string,
      choices: readonly T[] | Record<string, T>,
      value: T,
      onChange: (value: T) => void,
    ) {
      const options = Array.isArray(choices) ? [...choices] : choices;
      return getGui().add({ value }, 'value', options).name(label).onChange(onChange);
    },
    setStatus,
    destroy() {
      gui?.destroy();
      status?.remove();
    },
  };
}
```



参数和运行时更新方式见[布局通用配置项](/docs/guides/layout)。需要自己计算坐标时，见[自定义布局](/docs/guides/custom-layout)。
