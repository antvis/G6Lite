import { Graph, type GraphData, type GraphNode } from '@antv/g6-lite';
import { CirclePackingLayout } from '@antv/layout';
import { createDemoPanel } from './demo-panel.ts';

const COLORS = ['#5AD8A6', '#F6BD16', '#5B8FF9'];
const GROUP_FILLS = ['#e4f7ef', '#fff5cf', '#e8efff'];
// Keep siblings in weight order so equal weights retain the same spatial order.
const groups = [
  { id: 'engineering', name: 'Engineering', items: [['Core', 81], ['Services', 64], ['Quality', 25]] },
  { id: 'operations', name: 'Operations', items: [['Growth', 49], ['Support', 36], ['Analytics', 25]] },
  { id: 'product', name: 'Product', items: [['Research', 36], ['Design', 25], ['Content', 16]] },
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
  let frame = 0;
  let generation = 0;
  let disposed = false;
  const renderedSize = (node: GraphNode) => Number(node.data?.animatedSize ?? node.size ?? 0);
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
        size: renderedSize,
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

  // Export the geometry currently on screen, including an interrupted transition.
  const getData = (): GraphData => {
    const current = graph.getData();
    return {
      ...current,
      nodes: current.nodes.map((node) => {
        const { animatedSize, ...data } = node.data ?? {};
        return { ...node, size: Number(animatedSize ?? node.size ?? 0), data };
      }),
    };
  };

  const ui = createDemoPanel(container);
  ui.addChoice('面积 / Area', ['权重 / Weighted', '等权 / Equal'], '权重 / Weighted', async (choice) => {
    const token = ++generation;
    cancelAnimationFrame(frame);
    frame = 0;
    const before = new Map(getData().nodes.map((node) => [node.id, node]));
    graph.setLayout(layout(choice === '权重 / Weighted'));
    await graph.layout();
    if (disposed || token !== generation) return;
    const target = graph.getData().nodes;

    const paint = (progress: number) => {
      const mix = (start: number, end: number) => progress === 1 ? end : start + (end - start) * progress;
      graph.updateNodePositions(target.map((node) => {
        const start = before.get(node.id) ?? node;
        return {
          id: node.id,
          x: mix(Number(start.x), Number(node.x)),
          y: mix(Number(start.y), Number(node.y)),
        };
      }));
      graph.updateNodeData(target.map((node) => ({
        id: node.id,
        data: {
          animatedSize: progress === 1
            ? undefined
            : mix(Number(before.get(node.id)?.size ?? node.size), Number(node.size)),
        },
      })));
    };
    const finish = () => {
      frame = 0;
      graph.fitView({ padding: 32 });
      ui.setStatus(choice);
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(1);
      finish();
      return;
    }

    // Restore the visible geometry before the new layout's scheduled render.
    paint(0);
    ui.setStatus('切换中 / Transitioning…');
    const startedAt = performance.now();
    const tick = (now: number) => {
      if (disposed || token !== generation) return;
      const t = Math.min(1, (now - startedAt) / 600);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      paint(eased);
      if (t < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
  });
  ui.setStatus('13 circles · 9 leaves\nProduct · Engineering · Operations');

  return {
    getGraphs: () => [graph],
    getData,
    fitView: () => graph.fitView({ padding: 32 }),
    destroy: () => {
      disposed = true;
      generation++;
      cancelAnimationFrame(frame);
      ui.destroy();
      graph.destroy();
    },
  };
}
