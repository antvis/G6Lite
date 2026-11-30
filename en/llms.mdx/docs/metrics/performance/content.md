# Performance comparison (/en/docs/metrics/performance)



This page records first-draw timings and UMD file sizes for G6Lite, G6, Sigma.js, and the ECharts Graph series. Each renderer receives the same precomputed positions in the first-draw test. The G6Lite timing from November 13, 2026 uses a local development build whose version field was `0.1.0`.

The original record did not retain a source commit or package integrity identifier for that development build, so these results apply only to that build. First-draw performance of the published package needs a separate measurement. See [UMD file sizes](#umd-size) for measurements of the layout-refactor build and published CDN files.

<span id="library-selection-comparison" style="{ display: 'block', scrollMarginTop: '8rem' }" />

<span id="selecting-a-graph-library" style="{ display: 'block', scrollMarginTop: '8rem' }" />

<span id="current-public-measurement-scope" style="{ display: 'block', scrollMarginTop: '8rem' }" />

## First-draw timing [#render-time]

The table shows the median time in milliseconds from graph creation through two animation frames after the render API completes. Headless Chromium uses the SwiftShader software renderer for WebGL in this run.

| npm package                                 | Renderer  | 1,000 nodes / 3,000 edges (ms) | 5,000 nodes / 15,000 edges (ms) |
| ------------------------------------------- | --------- | -----------------------------: | ------------------------------: |
| `@antv/g6-lite` development build (`0.1.0`) | WebGL     |                          134.1 |                           146.1 |
| `@antv/g6@5.1.1`                            | Canvas 2D |                          297.4 |                         1,502.2 |
| `sigma@4.0.4` + `graphology@0.26.0`         | WebGL 2   |                          466.1 |                           748.4 |
| `echarts@6.1.0`                             | Canvas 2D |                           56.6 |                           236.3 |

<span id="environment-requirements" style="{ display: 'block', scrollMarginTop: '8rem' }" />

<span id="how-to-compare-numbers" style="{ display: 'block', scrollMarginTop: '8rem' }" />

<span id="rules-for-numerical-comparisons" style="{ display: 'block', scrollMarginTop: '8rem' }" />

### Test conditions [#benchmark-method]

* Apple M3 Pro, macOS (Darwin 25.2.0), headless Chromium 151.0.7922.34. The canvas is 900 × 600 CSS pixels at DPR 1. The WebGL renderer reports `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (LLVM 10.0.0) (0x0000C0DE)), SwiftShader driver)`.
* Each library receives the same nodes, edges, and fixed positions. The graphs use circular nodes and straight edges, with labels and animation disabled and no layout run. For each size, each library warms up 3 times, then runs 20 interleaved samples. The instance is disposed after each sample.
* Libraries are loaded before timing. Samples cover instance and internal model creation, the first render, and two animation frame callbacks. Sigma.js includes building the Graphology graph. Measure GPU execution, layout, and interactions separately. [Download raw samples](/benchmarks/graph-performance.json)

These results apply only to the environment above and do not certify minimum supported browser versions. See [Minimum browser versions](/en/docs/compatibility/browser#minimum-browser-versions) for capability version references and the remaining acceptance scope.

<span id="bundle-size" style="{ display: 'block', scrollMarginTop: '8rem' }" />

## UMD file sizes [#umd-size]

The homepage shows the [source build for the layout refactor in PR #75](https://github.com/antvis/G6Lite/commit/34bf8b6d8bdac3ee97f339e2f06314c279d7c865). On November 30, 2026, `npm run size` measured `dist/g6-lite.min.js` at &#x2A;*118,503 bytes (118.5 kB)** with the default Node.js gzip settings. The minified file before compression was 408.1 kB. This build includes four built-in force-directed layouts and the runtime dependencies. Import other layouts as needed from `@antv/layout`. [Built-in and external layouts](/en/docs/guides/layout-overview#builtin-and-external-layouts)

The table below measures published CDN files with `gzip -9`. The G6Lite measurement uses the `@antv/g6-lite@0.1.0` npm package. The other libraries use their UMD files from unpkg. One kB is 1,000 bytes.

| Library                             | UMD bundle                               | Minified (kB) | gzip -9 (kB) |
| ----------------------------------- | ---------------------------------------- | ------------: | -----------: |
| `@antv/g6-lite@0.1.0`               | `g6-lite.min.js`                         |         504.2 |        150.3 |
| `@antv/g6@5.1.1`                    | `g6.min.js`                              |       1,383.3 |        390.6 |
| `echarts@6.1.0`                     | `echarts.min.js`                         |       1,121.9 |        368.2 |
| `sigma@4.0.4` + `graphology@0.26.0` | `sigma.min.js` + `graphology.umd.min.js` |         466.7 |        117.6 |

### Reproduce UMD size measurements [#umd-measurement]

Build G6Lite from the source commit you want to measure, then run the size check.

```bash
npm run build
npm run size
```

For published artifacts, download the UMD file for the version in the table and run `gzip -9 -c <file-path> | wc -c` to count bytes.

## Measuring your own graph [#performance-tuning]

Use production data and target devices to measure layout, first draw, and interactions separately. For a slow startup, isolate layout from drawing before assessing Worker execution. For slow updates, reuse the graph and update data or states incrementally. For frame drops during zoom, compare labels, decorations, and viewport size one at a time. Check disposal and listener cleanup after repeated mounts. [Worker layouts](/en/docs/guides/layout-worker) · [Data mutations](/en/docs/api/graph#graph-data-mutations) · [Label policy](/en/docs/api/options#options-label)

**Related runnable examples**

* [200 nodes](/en/docs/examples/large)
* [5000 nodes with labels](/en/docs/examples/large-labeled)
* [AI Papers large relationship graph](/en/docs/examples/real-dataset)
