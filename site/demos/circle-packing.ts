import { Graph, type GraphData, type GraphNode } from '@antv/g6-lite';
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
const data: GraphData = {
  nodes: [
    { id: 'company', data: { label: 'Company', depth: 0 } },
    ...groups.map((group, branch) => ({
      id: group.id, parentId: 'company', data: { label: group.name, depth: 1, branch },
    })),
    ...groups.flatMap((group, branch) => group.items.map(([label, value]) => ({
      id: `${group.id}-${label}`, parentId: group.id, data: { label, value, depth: 2, branch },
    }))),
  ],
  edges: [],
};

export async function run(container: string | HTMLElement) {
  const layout = (weighted: boolean) => ({
    type: CirclePackingLayout,
    width: 640,
    height: 640,
    padding: 12,
    nodeValue: (node: GraphNode) => weighted ? Number(node.data?.value ?? 0) : 1,
  });

  const graph = new Graph({
    container,
    autoFit: true,
    data,
    layout: layout(true),
    node: {
      type: 'circle',
      style: {
        size: (node) => Number(node.size ?? 0),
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
    graph.setLayout(layout(choice === '权重 / Weighted'));
    await graph.layout();
    graph.fitView({ padding: 32 });
    ui.setStatus(choice);
  });
  ui.setStatus('13 circles · 9 leaves\nProduct · Engineering · Operations');

  return {
    getGraphs: () => [graph],
    getData: () => graph.getData(),
    fitView: () => graph.fitView({ padding: 32 }),
    destroy: () => { ui.destroy(); graph.destroy(); },
  };
}
