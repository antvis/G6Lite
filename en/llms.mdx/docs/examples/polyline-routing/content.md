# Polyline orthogonal routing (/en/docs/examples/polyline-routing)





Connect a left-to-right flow with rounded orthogonal polylines.

## Try it

Zoom and pan to inspect rounded orthogonal routes at endpoint boundaries. This is not a global obstacle-avoidance algorithm. Refresh restores the initial view.

## Data

Five rectangle nodes are connected by rounded orthogonal polylines.

## Complete runnable code

```ts
/**
 * Demo: orthogonal polyline edges with rounded corners.
 */
import { Graph } from '@antv/g6-lite';
import { DagreLayout } from '@antv/layout';

export async function run(container: string | HTMLElement) {
  const graph = new Graph({
    autoFit: true,
    container,
    data: {
      nodes: [
        { id: 'request', data: { label: '请求' } },
        { id: 'auth', data: { label: '鉴权' } },
        { id: 'cache', data: { label: '缓存' } },
        { id: 'service', data: { label: '服务' } },
        { id: 'db', data: { label: '数据库' } },
      ],
      edges: [
        { source: 'request', target: 'auth' },
        { source: 'auth', target: 'cache' },
        { source: 'auth', target: 'service' },
        { source: 'service', target: 'db' },
        { source: 'cache', target: 'db' },
      ],
    },
    node: {
      type: 'rect',
      style: {
        fill: '#5B8FF9',
        width: 88,
        height: 36,
        borderRadius: 8,
        label: (node) => String(node.data?.label ?? node.id),
        labelPlacement: 'center',
        labelColor: '#fff',
      },
    },
    edge: {
      type: 'polyline',
      style: {
        stroke: '#8C8C8C',
        lineWidth: 1.5,
        endArrow: true,
        radius: 12,
        router: 'orth',
      },
    },
    layout: { type: DagreLayout, rankdir: 'LR', nodesep: 28, ranksep: 72, nodeSize: [88, 36] },
    behaviors: ['zoom-canvas', 'drag-canvas'],
  });
  await graph.render();
  return graph;
}
```


## Related documentation

- [Polyline routing](/en/docs/guides/edge#polyline-routing)
- [Edge reference](/en/docs/api/options#options-edge)