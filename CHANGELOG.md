# Changelog

## 0.1.1

### Layouts

- Upgrade `@antv/layout` to `^2.1.1`.
- Accept external layout classes through `layout.type` or directly as `layout`, with public `LayoutConstructor` and `LayoutInstance` types.
- Keep four force-directed layouts built in: `force`, `force-atlas2`, `d3-force`, and `fruchterman`.
- Add bilingual Circle Packing documentation and an interactive weighted/equal-area example. The example executes `CirclePackingLayout` from `@antv/layout`, passes its positions to Graph, and maps its output diameter to `node.style.size` through `data.diameter`.

### Website and developer guides

- Load homepage showcase code on demand, preload hero graph resources, and reduce unnecessary navigation prefetching.
- Expand the G6Lite Skill with task guides and standalone/React templates.
- Update installation, CDN, and example dependencies to 0.1.1.

### Migrating from 0.1.0

Non-force layouts are now external. Install `@antv/layout` directly in your application:

```sh
npm install @antv/g6-lite@0.1.1 @antv/layout@^2.1.1
```

Replace string names such as `dagre`, `grid`, `circular`, and `concentric` with imported classes:

```ts
import { Graph } from '@antv/g6-lite';
import { DagreLayout } from '@antv/layout';

const graph = new Graph({
  container: '#container',
  data,
  // In 0.1.0: layout: { type: 'dagre', rankdir: 'LR' }
  layout: { type: DagreLayout, rankdir: 'LR' },
});
```

- The `@antv/g6-lite/layouts/*` entries and `g6-lite-layouts.min.js` have been removed. Import their layout classes from `@antv/layout` without registration. Custom registered layout extensions remain supported.
- In script-tag applications, load the AntV Layout UMD script and use classes such as `Layout.DagreLayout` with `G6Lite.Graph`.
- G6Lite's `layout.worker` option schedules built-in string layouts. Imported layout classes execute on the main thread.
- The four built-in force layout strings continue to work without importing an external class. Precomputed `x`/`y` coordinates continue to work when `layout` is omitted.

See the [layout overview](https://g6lite.antv.vision/en/docs/guides/layout-overview) and [Circle Packing guide](https://g6lite.antv.vision/en/docs/guides/layout-circle-packing) for complete examples.

Changes since 0.1.0: [#69](https://github.com/antvis/G6Lite/pull/69), [#70](https://github.com/antvis/G6Lite/pull/70), [#71](https://github.com/antvis/G6Lite/pull/71), [#72](https://github.com/antvis/G6Lite/pull/72), [#73](https://github.com/antvis/G6Lite/pull/73), [#75](https://github.com/antvis/G6Lite/pull/75), and [#78](https://github.com/antvis/G6Lite/pull/78).
