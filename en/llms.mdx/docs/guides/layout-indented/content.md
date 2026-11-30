# Indented tree layout (/en/docs/guides/layout-indented)





## Overview [#overview]

List nodes in traversal order and indent them by depth.

## When to use it [#when-to-use-it]

Use it for file directories, navigation menus, and taxonomies.

## Basic usage [#basic-usage]

This is an external layout. Import its class from `@antv/layout` and pass it as `layout.type`; no registration is required. See [Built-in and external layouts](/en/docs/guides/layout-overview#builtin-and-external-layouts).

```ts
import { Graph } from '@antv/g6-lite';
import { IndentedLayout } from '@antv/layout';

const graph = new Graph({
  container,
  data,
  layout: { type: IndentedLayout },
});
```

## Options [#options]

| Option      | Description                                   | Type             | Default                     |
| ----------- | --------------------------------------------- | ---------------- | --------------------------- |
| `indent`    | Horizontal indent per level.                  | `number`         | `80`                        |
| `rowHeight` | Vertical distance between adjacent rows.      | `number`         | `40`                        |
| `direction` | `'LR'` indents right and `'RL'` indents left. | `'LR'` \| `'RL'` | `'LR'`                      |
| `rootId`    | Root node ID.                                 | `string`         | First node without a parent |

[Common layout options](/en/docs/guides/layout) · [Layout reference](/en/docs/api/options#config-tree-layout-fields)

## Code example [#code-example]

Define parent-child relationships as edges. Use the parent ID as `source` and the child ID as `target`.

Each level indents by 72. The `indented` router draws the directory-style connectors.



```ts
import { Graph, type GraphOptions, type LayoutConfig } from '@antv/g6-lite';

import { IndentedLayout } from '@antv/layout';

type ExampleOptions = Pick<GraphOptions, 'data' | 'node' | 'edge'>;

function tree(type: string): ExampleOptions {
  const edges = ['A', 'B', 'C', 'D'].flatMap((branch) => [
    { source: 'Root', target: branch },
    { source: branch, target: `${branch}1` },
    { source: branch, target: `${branch}2` },
  ]);
  return {
    data: {
      nodes: [{ id: 'Root' }, ...edges.map(({ target }) => ({ id: target }))],
      edges,
    },
    node: {
      style: {
        size: 16,
        label: (node) => node.id,
        labelPlacement: type === 'indented' ? 'right' : 'bottom',
      },
    },
    edge: type === 'indented'
      ? { type: 'polyline', style: { router: type, endArrow: false } }
      : { style: { endArrow: false } },
  };
}

async function render(container: HTMLElement, layout: LayoutConfig, options: ExampleOptions) {
  const graph = new Graph({
    container,
    ...options,
    layout,
    behaviors: ['drag-canvas', 'zoom-canvas'],
    autoFit: { padding: 36 },
  });
  try {
    await graph.render();
    return graph;
  } catch (error) {
    graph.destroy();
    throw error;
  }
}

export function run(container: HTMLElement) {
  const layout: LayoutConfig = { type: IndentedLayout, direction: 'LR', indent: 72, rowHeight: 30 };
  return render(container, layout, tree('indented'));
}
```



[Compare tree layouts](/en/docs/guides/layout-trees)
