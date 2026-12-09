import 'server-only';
import { DagreLayout, FishboneLayout, MindmapLayout } from '@antv/layout';
import { codeToHtml } from 'shiki';

import type { LayoutConstructor } from '../../../../src/index.ts';
import type { Locale } from '@/lib/i18n';
import type { ShowcaseCode, ShowcaseId, ShowcaseTheme } from './showcase-catalog';
import { showcaseOptions } from './showcase-examples';

// Preserve package export names when the production build renames the classes.
const layoutExportNames = new Map<LayoutConstructor, string>([
  [DagreLayout, 'DagreLayout'],
  [FishboneLayout, 'FishboneLayout'],
  [MindmapLayout, 'MindmapLayout'],
]);

/** Highlight at build time; the browser receives one selected source and markup. */
export async function createShowcaseCode(
  id: ShowcaseId,
  locale: Locale,
  theme: ShowcaseTheme,
): Promise<ShowcaseCode> {
  const source = showcaseSource(id, locale, theme === 'dark');
  return { source, html: await codeToHtml(source, { lang: 'ts', theme: 'github-dark' }) };
}

export function showcaseSource(id: ShowcaseId, locale: Locale, dark = false): string {
  const { data, ...options } = showcaseOptions(id, locale, dark);
  const layoutType = typeof options.layout === 'object' ? options.layout.type : options.layout;
  const layoutClass = typeof layoutType === 'function' ? layoutExportNames.get(layoutType) : undefined;
  if (typeof layoutType === 'function' && !layoutClass) {
    throw new Error(`Missing layout export for homepage example ${id}`);
  }

  // These callbacks are self-contained; preserve them in the copied source.
  const callbacks: string[] = [];
  const config = JSON.stringify(
    options,
    (key, value) => {
      if (layoutClass && value === layoutType && (key === 'type' || key === 'layout')) {
        return '__showcase_layout_class__';
      }
      if (typeof value !== 'function') return value;
      const token = `__showcase_callback_${callbacks.length}__`;
      let source = value.toString();
      // LayoutConfig accepts arbitrary options, so supply the callback type
      // explicitly to contextually type the copied TypeScript parameters.
      if (key === 'getSide') {
        source = `(${source}) satisfies NonNullable<import('@antv/layout').MindmapLayoutOptions['getSide']>`;
      }
      callbacks.push(source);
      return token;
    },
    2,
  )
    .replace(/"__showcase_callback_(\d+)__"/g, (_match, index) => callbacks[Number(index)])
    .replace('"__showcase_layout_class__"', layoutClass ?? '')
    .slice(2, -2);
  const nodes = data.nodes.map((node) => `    ${JSON.stringify(node)}`).join(',\n');
  const edges = data.edges.map((edge) => `    ${JSON.stringify(edge)}`).join(',\n');
  const layoutRequirement = locale === 'zh'
    ? '// 需要支持布局类的 G6Lite 构建和 @antv/layout@^2.1.0。'
    : '// Requires a G6Lite build with layout class support and @antv/layout@^2.1.0.';
  const imports = layoutClass
    ? `${layoutRequirement}
import { Graph } from '@antv/g6-lite';
import { ${layoutClass} } from '@antv/layout';`
    : "import { Graph } from '@antv/g6-lite';";
  return `${imports}

// HTML: <div id="container" style="height: 360px"></div>
const data = {
  nodes: [
${nodes}
  ],
  edges: [
${edges}
  ],
};

const graph = new Graph({
  container: '#container',
  data,
${config}
});

await graph.render();
${
  id === 'relationship'
    ? `
let highlightedEdges: string[] = [];
const clearHighlight = () => {
  graph.batchSetState(highlightedEdges.map((id) => ({ id, state: 'highlight', value: false })));
  highlightedEdges = [];
};
graph.on('node:pointerover', ({ nodeId }) => {
  clearHighlight();
  highlightedEdges = graph.getEdges()
    .filter((edge) => edge.source === nodeId || edge.target === nodeId)
    .map((edge) => edge.id);
  graph.batchSetState(highlightedEdges.map((id) => ({ id, state: 'highlight', value: true })));
});
graph.on('node:pointerleave', clearHighlight);
`
    : ''
}

// ${locale === 'zh' ? '组件卸载时调用 graph.destroy()。' : 'Call graph.destroy() when the component unmounts.'}`;
}
