# Circle Packing layout (/en/docs/guides/layout-circle-packing)





## Overview [#overview]

Circle Packing places child circles inside their parent circles. Use it for organizational, directory, budget, or category hierarchies. Leaf area is proportional to weight, so radius is proportional to the square root of weight. Parent circles also include spacing and empty space; their areas do not directly represent aggregate values.

Circle Packing is an external layout. Use `@antv/layout` to compute circle centers and diameters, then pass the resulting coordinates and style data to G6Lite for rendering. No layout registration is required.

## Basic usage [#basic-usage]

Install `@antv/layout` separately in your project to use this layout:

```bash
npm install @antv/layout@2.1.1
```

**G6Lite requirement: `@antv/g6-lite >= 0.1.1`.**

```ts
import { Graph, type GraphData } from '@antv/g6-lite';
import { CirclePackingLayout } from '@antv/layout';

const input = {
  // Put ancestors first so child circles are drawn on top.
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

The output `size` is the circle's **diameter**. This example stores it in the application field `data.diameter` and reads it through `node.style.size`. Pass `x` and `y` directly as node coordinates. Graph has no layout configured, so it uses these existing positions. In this example, engineering has four times research's area and twice its diameter.

## Data requirements [#data-requirements]

* Define the layout input hierarchy with the top-level `parentId` field. Edges do not determine nesting, so `edges` may be empty. The example preserves this application information in the rendered nodes' `data.parentId`.
* Omit `parentId` or set it to `null` for roots. Multiple roots are packed into an implicit root that is not included in the output.
* Every non-root parent must exist, and the hierarchy must be acyclic. Invalid references or cycles cause the layout to reject.
* Only leaves contribute weight; internal-node values are ignored. The `nodeValue` callback receives the original input node and can read `node.data`.

## Options [#options]

| Option            | Description                                                                                                   | Type                                               | Default                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------- |
| `padding`         | Approximate spacing between siblings and between parent and child circles                                     | `number`                                           | `0`                                                   |
| `nodeValue`       | Leaf weight: a constant, expression, or callback reading the original node; `NodeData` is from `@antv/layout` | `number \| string \| ((node: NodeData) => number)` | `1`                                                   |
| `width`, `height` | Packing bounds; the shorter dimension determines the circular area's diameter                                 | `number`                                           | Browser viewport dimensions, or `0` outside a browser |
| `center`          | Packing center                                                                                                | `[number, number]`                                 | `[width / 2, height / 2]`                             |

Nonpositive and nonfinite weights count as `0`. When no leaf has positive weight, the layout falls back to leaf counts. This example executes the external layout directly on the main thread.

## Runnable example [#runnable-example]

<img alt="Nested circles for three departments and nine activities" src="__img0" />

[Open the circle packing example](/en/docs/examples/circle-packing) and switch between **Weighted** and **Equal** areas. Each switch executes `CirclePackingLayout`, converts the result to GraphData, and calls `graph.setData()` to update the view, followed by `graph.fitView()` to fit it.

[Layout overview](/en/docs/guides/layout-overview) · [Common layout options](/en/docs/guides/layout) · [Layout reference](/en/docs/api/options#options-layout)
