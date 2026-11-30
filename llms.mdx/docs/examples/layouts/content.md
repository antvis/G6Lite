# 常用布局切换 (/docs/examples/layouts)





在同一份数据上切换 circular、force、grid 和 dagre。

## 如何体验

点击预览区布局按钮，比较四种布局结果。

## 数据说明

10 个节点和 11 条边组成的层级关系数据。

## 完整运行代码

```ts
// Local presentation helpers in this repository are used only for the example controls.
/**
 * Demo: 布局 — 同一数据切换 circular / force / grid / dagre
 */
import { Graph } from '@antv/g6-lite';
import { createDemoPanel } from './demo-panel.ts';
import { CircularLayout } from '@antv/layout';
import { GridLayout } from '@antv/layout';
import { DagreLayout } from '@antv/layout';

const data = {
  nodes: [
    { id: '0' }, { id: '1' }, { id: '2' }, { id: '3' }, { id: '4' },
    { id: '5' }, { id: '6' }, { id: '7' }, { id: '8' }, { id: '9' },
  ],
  edges: [
    { source: '0', target: '1' }, { source: '0', target: '2' }, { source: '1', target: '3' },
    { source: '2', target: '4' }, { source: '3', target: '5' }, { source: '4', target: '5' },
    { source: '5', target: '6' }, { source: '6', target: '7' }, { source: '6', target: '8' },
    { source: '7', target: '9' }, { source: '8', target: '9' },
  ],
};

const LAYOUTS = [
  { type: CircularLayout, radius: 180 },
  { type: 'force', linkDistance: 80 },
  { type: GridLayout, rows: 2, cols: 5 },
  { type: DagreLayout, rankdir: 'TB', nodesep: 30, ranksep: 40 },
] as const;

export async function run(container: string | HTMLElement) {
  let currentGraph: Graph | null = null;
  const wrapper = typeof container === 'string'
    ? document.querySelector<HTMLElement>(container)!
    : container;
  wrapper.replaceChildren();
  wrapper.style.cssText = 'position:relative;width:100%;height:100%;min-height:0;';

  const canvasParent = document.createElement('div');
  canvasParent.style.cssText = 'position:absolute;inset:0;';
  wrapper.appendChild(canvasParent);

  async function renderLayout(index: number) {
    currentGraph?.destroy();
    const layout = LAYOUTS[index];
    currentGraph = new Graph({
      autoFit: true,
      container: canvasParent,
      data,
      node: { type: 'circle', style: { size: 10 } },
      edge: { type: 'line', style: { endArrow: true } },
      layout: { ...layout },
      behaviors: ['zoom-canvas', 'drag-canvas', 'drag-node'],
      theme: 'light',
    });
    await currentGraph.render();
  }

  await renderLayout(0);

  const ui = createDemoPanel(wrapper);
  const labels = ['Circular', 'Force', 'Grid', 'Dagre'];
  ui.addChoice('布局', labels, labels[0], (value) => {
    void renderLayout(labels.indexOf(value));
  });

  return {
    getGraphs: () => currentGraph ? [currentGraph] : [],
    getData: () => currentGraph?.getData(),
    fitView: () => currentGraph?.fitView({ padding: 64 }),
    destroy: () => {
      currentGraph?.destroy();
      currentGraph = null;
      ui.destroy();
    },
  };
}
```


## 继续阅读

- [布局选择](/docs/guides/layout)
- [布局参考](/docs/api/options#options-layout)