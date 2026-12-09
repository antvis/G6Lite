# 圆形打包布局 Circle Packing (/docs/guides/layout-circle-packing)





## 概述 [#概述]

Circle Packing 把子节点的圆放在父节点的圆内，适合展示组织、目录、预算或分类数据的层级和占比。叶节点面积与权重成正比，半径与权重的平方根成正比；父圆还包含间距和空白，不宜直接比较父圆面积来推断汇总值。

Circle Packing 是外部布局，由 `@antv/layout` 计算圆心和直径。将计算结果作为节点坐标和样式数据传给 G6Lite 绘制，无需注册布局。

## 基本用法 [#基本用法]

使用前，需要在项目中单独安装提供该布局的 `@antv/layout`：

```bash
npm install @antv/layout@2.1.1
```

**G6Lite 版本要求：`@antv/g6-lite >= 0.1.1`。**

```ts
import { Graph, type GraphData } from '@antv/g6-lite';
import { CirclePackingLayout } from '@antv/layout';

const input = {
  // 先放父节点，再放子节点，让子圆绘制在父圆上方。
  nodes: [
    { id: 'root', parentId: null, data: { value: 0 } },
    { id: 'research', parentId: 'root', data: { value: 1 } },
    { id: 'engineering', parentId: 'root', data: { value: 4 } },
  ],
  edges: [],
};
const layout = new CirclePackingLayout({
  width: 600,
  height: 600,
  center: [300, 300],
  padding: 12,
  nodeValue: (node) => Number(node.data?.value ?? 0),
});
await layout.execute(input);

const originals = new Map(input.nodes.map((node) => [node.id, node]));
const nodes: GraphData['nodes'] = [];
layout.forEachNode(({ id, x, y, size }) => {
  const original = originals.get(String(id))!;
  nodes.push({
    id: original.id,
    x,
    y,
    data: { ...original.data, parentId: original.parentId, diameter: Number(size) },
  });
});
layout.destroy();

const graph = new Graph({
  container: '#container',
  data: { nodes, edges: [] },
  node: {
    type: 'circle',
    style: {
      size: (node) => Number(node.data?.diameter ?? 0),
      fill: (node) => node.id === 'root' ? '#e8efff' : '#5B8FF9',
      stroke: '#fff',
      strokeWidth: 2,
      label: (node) => node.id === 'root' ? false : node.id,
      labelPlacement: 'center',
    },
  },
  behaviors: ['zoom-canvas', 'drag-canvas'],
});

await graph.render();
graph.fitView({ padding: 32 });
```

布局输出的 `size` 是圆的**直径**。示例将它存为业务字段 `data.diameter`，再通过 `node.style.size` 读取；`x`、`y` 直接作为节点坐标。Graph 未配置布局，会使用这些已有坐标。上例 engineering 的面积是 research 的 4 倍，直径是 2 倍。

## 数据约定 [#数据约定]

* 布局输入的父子关系写在节点顶层的 `parentId`，连线不参与层级计算，`edges` 可以为空。示例在绘制数据的 `data.parentId` 中保留这项业务信息。
* 根节点省略 `parentId` 或设为 `null`。多个根会打包进一个不输出的虚拟根。
* 每个非根节点的 `parentId` 必须引用已有节点，且不能有环。无效层级会使布局报错。
* 只有叶节点贡献权重，内部节点的值会被忽略。`nodeValue` 回调读取原始输入节点，可以使用 `node.data`。

## 配置项 [#配置项]

| 参数               | 描述                                                    | 类型                                                 | 默认值                       |
| ---------------- | ----------------------------------------------------- | -------------------------------------------------- | ------------------------- |
| `padding`        | 同级圆之间、父圆与子圆之间的近似间距                                    | `number`                                           | `0`                       |
| `nodeValue`      | 叶节点权重，可用常量、表达式或读取原始节点的回调；`NodeData` 来自 `@antv/layout` | `number \| string \| ((node: NodeData) => number)` | `1`                       |
| `width`、`height` | 打包范围，圆形区域直径取较短边                                       | `number`                                           | 浏览器视口宽高，非浏览器环境为 `0`       |
| `center`         | 打包区域中心                                                | `[number, number]`                                 | `[width / 2, height / 2]` |

非正数和非有限权重按 `0` 处理；所有叶节点都没有正权重时，按叶节点数量计算。示例在主线程直接执行外部布局。

## 可运行示例 [#可运行示例]

<img alt="三个部门和九项业务的嵌套圆" src="__img0" />

[打开圆形打包图示例](/docs/examples/circle-packing)，切换「权重 / Weighted」和「等权 / Equal」比较面积编码。每次切换都重新执行 `CirclePackingLayout`，将结果转换为 GraphData，再通过 `graph.setData()` 更新画面，用 `graph.fitView()` 适配画布。

[布局总览](/docs/guides/layout-overview) · [布局通用配置项](/docs/guides/layout) · [布局配置参考](/docs/api/options#options-layout)
