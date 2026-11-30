# Minimal graph (/en/docs/examples/basic)





Render a zoomable and draggable graph with minimal configuration.

## Try it

Zoom with the wheel and drag the canvas to navigate.

## Data

A minimal connected dataset with 5 nodes and 5 edges.

## Complete runnable code

```ts
/**
 * Demo: 最简示例 — 少量节点边 + 环形布局
 */
import { Graph } from '@antv/g6-lite';
import { CircularLayout } from '@antv/layout';

export async function run(container: string | HTMLElement) {
  const graph = new Graph({
    autoFit: true,
    container,
    data: {
      nodes: [
        { id: '0' },
        { id: '1' },
        { id: '2' },
        { id: '3' },
        { id: '4' },
      ],
      edges: [
        { source: '0', target: '1' },
        { source: '0', target: '2' },
        { source: '1', target: '3' },
        { source: '2', target: '4' },
        { source: '3', target: '4' },
      ],
    },
    layout: { type: CircularLayout, radius: 150 },
    behaviors: ['zoom-canvas', 'drag-canvas'],
    theme: 'light',
  });
  await graph.render();
  return graph;
}
```


## Related documentation

- [Data guide](/en/docs/guides/data)
- [Data fields](/en/docs/api/options#options-data)