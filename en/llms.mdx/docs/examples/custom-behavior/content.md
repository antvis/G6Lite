# Register a custom interaction (/en/docs/examples/custom-behavior)





Register a behavior that selects a clicked node and clears selection on the canvas.

## Try it

Click a node to select it, or click empty canvas to clear the selection.

## Data

Four flow nodes are selected by the custom pin-node behavior.

## Complete runnable code

```ts
/**
 * Demo: register a behavior that selects the clicked node.
 */
import {
  Graph,
  register,
  type BehaviorExtension,
  type BehaviorOptions,
  type ExtensionContext,
} from '@antv/g6-lite';
import { DagreLayout } from '@antv/layout';

const PIN_BEHAVIOR = 'pin-node' as const;

type PinBehaviorOptions = BehaviorOptions<typeof PIN_BEHAVIOR>;

function createPinBehavior(): BehaviorExtension<PinBehaviorOptions> {
  let context: ExtensionContext | undefined;
  return {
    init(nextContext) {
      context = nextContext;
    },
    getEvents() {
      return {
        'node:click': ({ nodeId }) => {
          if (!context) return;
          const stateMap = Object.fromEntries(
            context.data.getNodeIds().map((id) => [id, id === nodeId ? ['selected'] : []]),
          );
          context.state.setAll(stateMap);
        },
        'canvas:click': () => {
          if (!context) return;
          const stateMap = Object.fromEntries(context.data.getNodeIds().map((id) => [id, []]));
          context.state.setAll(stateMap);
        },
      };
    },
    destroy() {
      context = undefined;
    },
  };
}

register('behavior', PIN_BEHAVIOR, () => createPinBehavior());

export async function run(container: string | HTMLElement) {
  const graph = new Graph({
    autoFit: true,
    container,
    data: {
      nodes: [
        { id: 'inbox', data: { label: '收件箱' } },
        { id: 'draft', data: { label: '草稿' } },
        { id: 'sent', data: { label: '已发送' } },
        { id: 'archive', data: { label: '归档' } },
      ],
      edges: [
        { source: 'inbox', target: 'draft' },
        { source: 'draft', target: 'sent' },
        { source: 'sent', target: 'archive' },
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
    edge: { style: { endArrow: true } },
    layout: { type: DagreLayout, rankdir: 'LR', nodesep: 24, ranksep: 70, nodeSize: [88, 36] },
    behaviors: ['zoom-canvas', 'drag-canvas', { type: PIN_BEHAVIOR } satisfies PinBehaviorOptions],
  });
  await graph.render();
  return graph;
}
```


## Related documentation

- [Custom interactions](/en/docs/guides/custom-behavior)
- [Behavior reference](/en/docs/api/options#options-behaviors)