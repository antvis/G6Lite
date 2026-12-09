# Circle packing (/en/docs/examples/circle-packing)





Show organizational hierarchy with nested circles and encode leaf weights as area.

## Try it

Switch between weighted and equal areas, then zoom, pan, or fit the hierarchy.

## Data

A fictional company with 3 departments, 9 activities, and 1 root: 13 circles linked by parentId, without edges.

## Complete runnable code

```ts
// Local presentation helpers in this repository are used only for the example controls.
import { Graph, type GraphData } from '@antv/g6-lite';
import { CirclePackingLayout } from '@antv/layout';
import { createDemoPanel } from './demo-panel.ts';

const COLORS = ['#5B8FF9', '#5AD8A6', '#F6BD16'];
const GROUP_FILLS = ['#e8efff', '#e4f7ef', '#fff5cf'];
const groups = [
  { id: 'product', name: 'Product', items: [['Research', 36], ['Design', 25], ['Content', 16]] },
  { id: 'engineering', name: 'Engineering', items: [['Core', 81], ['Services', 64], ['Quality', 25]] },
  { id: 'operations', name: 'Operations', items: [['Support', 36], ['Growth', 49], ['Analytics', 25]] },
] as const;

// Put ancestors before descendants so the smaller circles are drawn on top.
const source = {
  nodes: [
    { id: 'company', parentId: null, data: { label: 'Company', depth: 0 } },
    ...groups.map((group, branch) => ({
      id: group.id, parentId: 'company', data: { label: group.name, depth: 1, branch },
    })),
    ...groups.flatMap((group, branch) => group.items.map(([label, value]) => ({
      id: `${group.id}-${label}`, parentId: group.id, data: { label, value, depth: 2, branch },
    }))),
  ],
  edges: [],
};

export async function createPackedData(weighted: boolean): Promise<GraphData> {
  const layout = new CirclePackingLayout({
    width: 640,
    height: 640,
    center: [320, 320],
    padding: 12,
    nodeValue: (node) => weighted ? Number(node.data?.value ?? 0) : 1,
  });
  await layout.execute(source);
  const circles = new Map<string, { x: number; y: number; diameter: number }>();
  layout.forEachNode((node) => circles.set(String(node.id), {
    x: node.x, y: node.y, diameter: Number(node.size),
  }));
  layout.destroy();
  return {
    nodes: source.nodes.map(({ id, parentId, data }) => {
      const { x, y, diameter } = circles.get(id)!;
      return { id, x, y, data: { ...data, parentId, diameter } };
    }),
    edges: [],
  };
}

export async function run(container: string | HTMLElement) {
  let disposed = false;
  let generation = 0;
  const graph = new Graph({
    container,
    autoFit: true,
    data: await createPackedData(true),
    node: {
      type: 'circle',
      style: {
        size: (node) => Number(node.data?.diameter ?? 0),
        fill: (node) => {
          if (node.data?.depth === 0) return '#f1f5f9';
          const branch = Number(node.data?.branch ?? 0);
          return node.data?.depth === 1 ? GROUP_FILLS[branch] : COLORS[branch];
        },
        stroke: '#fff',
        strokeWidth: 2,
        label: (node) => node.data?.depth === 2 ? String(node.data.label) : false,
        labelPlacement: 'center',
        labelFontSize: 12,
        labelColor: '#1e293b',
      },
    },
    behaviors: ['zoom-canvas', 'drag-canvas'],
  });

  await graph.render();
  graph.fitView({ padding: 32 });

  const ui = createDemoPanel(container);
  ui.addChoice('面积 / Area', ['权重 / Weighted', '等权 / Equal'], '权重 / Weighted', async (choice) => {
    const token = ++generation;
    const data = await createPackedData(choice === '权重 / Weighted');
    if (disposed || token !== generation) return;
    await graph.setData(data, { fitView: false });
    if (disposed || token !== generation) return;
    graph.fitView({ padding: 32 });
    ui.setStatus(choice);
  });
  ui.setStatus('13 circles · 9 leaves\nProduct · Engineering · Operations');

  return {
    getGraphs: () => [graph],
    getData: () => graph.getData(),
    fitView: () => graph.fitView({ padding: 32 }),
    destroy: () => { disposed = true; generation++; ui.destroy(); graph.destroy(); },
  };
}
```


## Related documentation

- [Circle packing layout](/en/docs/guides/layout-circle-packing)
- [Layout reference](/en/docs/api/options#options-layout)