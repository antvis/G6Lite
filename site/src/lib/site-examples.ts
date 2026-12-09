import exampleDocumentation from '../../example-documentation.json';
import type { Locale } from './i18n';
import { localizedPath } from './i18n';

export type SiteExampleCategoryId =
  | 'getting-started'
  | 'data-and-state'
  | 'elements'
  | 'layouts'
  | 'interactions'
  | 'viewport'
  | 'extensions'
  | 'scenarios-and-performance';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface SiteExampleMetric {
  label: LocalizedText;
  value: string;
}

export interface SiteExampleDefinition {
  id: string;
  file: string;
  category: SiteExampleCategoryId;
  group: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  interaction: LocalizedText;
  dataDescription: LocalizedText;
  tags: string[];
  metrics: SiteExampleMetric[];
  documentation?: Array<{ title: LocalizedText; href: string }>;
}

export interface SiteExampleCategory {
  id: SiteExampleCategoryId;
  title: LocalizedText;
  description: LocalizedText;
}

export const siteExampleCategories: readonly SiteExampleCategory[] = [
  {
    id: 'getting-started',
    title: { zh: '快速开始', en: 'Getting started' },
    description: {
      zh: '从最小 Graph 配置开始，理解数据、布局和画布交互。',
      en: 'Start with the smallest Graph configuration and learn data, layout, and canvas navigation.',
    },
  },
  {
    id: 'data-and-state',
    title: { zh: '数据与状态', en: 'Data and state' },
    description: {
      zh: '覆盖数据增删改、元素查询、邻接关系、状态与可见性。',
      en: 'Explore data mutations, element queries, adjacency, states, and visibility.',
    },
  },
  {
    id: 'elements',
    title: { zh: '元素', en: 'Elements' },
    description: {
      zh: '配置节点、边、标签、箭头、平行边与 Combo 分组。',
      en: 'Configure nodes, edges, labels, arrows, parallel edges, and combos.',
    },
  },
  {
    id: 'layouts',
    title: { zh: '布局', en: 'Layouts' },
    description: {
      zh: '比较常用布局，并在运行时切换不同的图结构表达。',
      en: 'Compare common layouts and switch graph structure presentations at runtime.',
    },
  },
  {
    id: 'interactions',
    title: { zh: '交互', en: 'Interactions' },
    description: {
      zh: '组合提示、点选、框选、拉索选择和高亮行为。',
      en: 'Combine tooltips, click selection, brush selection, lasso selection, and highlighting.',
    },
  },
  {
    id: 'viewport',
    title: { zh: '视口', en: 'Viewport' },
    description: {
      zh: '控制缩放、聚焦、适配、画布尺寸与坐标转换。',
      en: 'Control zoom, focus, fit, canvas sizing, and coordinate conversion.',
    },
  },
  {
    id: 'extensions',
    title: { zh: '扩展', en: 'Extensions' },
    description: {
      zh: '通过公开注册与扩展 API 定制节点、边、布局、行为和插件。',
      en: 'Customize nodes, edges, layouts, behaviors, and plugins through public extension APIs.',
    },
  },
  {
    id: 'scenarios-and-performance',
    title: { zh: '场景与性能', en: 'Scenarios and performance' },
    description: {
      zh: '使用真实数据和大规模关系网络验证渲染与交互能力。',
      en: 'Validate rendering and interaction with realistic, large relationship networks.',
    },
  },
];

const exampleDefinitions: readonly SiteExampleDefinition[] = [
  {
    id: 'basic',
    documentation: [
      { title: { zh: '数据接入与更新', en: 'Data guide' }, href: '/docs/guides/data' },
      { title: { zh: '图数据字段', en: 'Data fields' }, href: '/docs/api/options#options-data' },
    ],
    file: 'basic.ts',
    category: 'getting-started',
    group: { zh: '基础图', en: 'Basic graph' },
    title: { zh: '最简关系图', en: 'Minimal graph' },
    description: {
      zh: '使用最少配置渲染一个可缩放、可拖拽的关系图。',
      en: 'Render a zoomable and draggable graph with minimal configuration.',
    },
    interaction: {
      zh: '滚轮缩放，拖拽画布查看不同区域。',
      en: 'Zoom with the wheel and drag the canvas to navigate.',
    },
    dataDescription: {
      zh: '5 个节点和 5 条边组成的最小闭环数据。',
      en: 'A minimal connected dataset with 5 nodes and 5 edges.',
    },
    tags: ['Graph', 'circular', 'zoom-canvas', 'drag-canvas'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '5' },
      { label: { zh: '边', en: 'Edges' }, value: '5' },
    ],
  },
  {
    id: 'default-theme',
    documentation: [
      { title: { zh: '主题指南', en: 'Theme guide' }, href: '/docs/guides/theme' },
      { title: { zh: '状态方法', en: 'State methods' }, href: '/docs/api/graph#graph-states' },
    ],
    file: 'default-theme.ts',
    category: 'getting-started',
    group: { zh: '默认体验', en: 'Default experience' },
    title: { zh: '默认主题与交互状态', en: 'Default themes and interaction states' },
    description: {
      zh: '并排检查 light、dark 预设主题，以及节点和边的默认状态表现。',
      en: 'Inspect the light and dark presets together with built-in node and edge states.',
    },
    interaction: {
      zh: '切换节点、边类型或单独查看某个主题，并使用平滑滚轮缩放。',
      en: 'Switch node and edge shapes, isolate one preset, and use smooth wheel zoom.',
    },
    dataDescription: {
      zh: '6 个节点与 6 条边分别承载 default、active、selected、highlight、inactive、disabled 状态。',
      en: 'Six nodes and six edges cover default, active, selected, highlight, inactive, and disabled states.',
    },
    tags: ['theme', 'light', 'dark', 'states', 'zoom sensitivity'],
    metrics: [
      { label: { zh: '主题', en: 'Themes' }, value: '2' },
      { label: { zh: '状态', en: 'States' }, value: '6' },
    ],
  },
  {
    id: 'data-mutations',
    documentation: [
      { title: { zh: '写入方法', en: 'Mutation methods' }, href: '/docs/api/graph#graph-data-mutations' },
      { title: { zh: '查询模型', en: 'Query models' }, href: '/docs/api/graph#graph-data' },
      { title: { zh: '数据接入与更新', en: 'Data ingestion and updates' }, href: '/docs/guides/data' },
    ],
    file: 'data-mutations.ts',
    category: 'data-and-state',
    group: { zh: '数据生命周期', en: 'Data lifecycle' },
    title: { zh: '节点与边增删改', en: 'Node and edge mutations' },
    description: {
      zh: '集中演示节点和边的单个、批量新增、更新和删除。',
      en: 'Demonstrate individual and batch node and edge additions, updates, and removals.',
    },
    interaction: {
      zh: '先 addNode 再 addEdge；节点数由 3 变为 4，边数由 2 变为 3。removeNode 同时移除关联边，重置恢复初始数据。',
      en: 'Choose addNode then addEdge: counts change from 3/2 to 4/3. removeNode also removes its adjacent edge; reset restores initial data.',
    },
    dataDescription: {
      zh: '在一份小型业务关系数据上持续执行增量更新。',
      en: 'Apply incremental updates to a small business relationship dataset.',
    },
    tags: ['addNode', 'updateNode', 'removeNode', 'data events'],
    metrics: [{ label: { zh: '操作类型', en: 'Operations' }, value: '6+' }],
  },
  {
    id: 'queries-and-states',
    documentation: [
      { title: { zh: '读取与邻接查询', en: 'Queries and adjacency' }, href: '/docs/api/graph#graph-data' },
      { title: { zh: '状态与显隐', en: 'States and visibility' }, href: '/docs/api/graph#graph-states' },
      { title: { zh: 'Combo 操作', en: 'Combo operations' }, href: '/docs/api/graph#graph-combo' },
    ],
    file: 'queries-and-states.ts',
    category: 'data-and-state',
    group: { zh: '查询与状态', en: 'Queries and states' },
    title: { zh: '查询、批量状态与可见性', en: 'Queries, batch states, and visibility' },
    description: {
      zh: '验证元素、邻接、状态查询，以及批量状态和可见性控制。',
      en: 'Inspect elements, adjacency, and states while controlling batch states and visibility.',
    },
    interaction: {
      zh: '查询 root 应得到 n1、n2 两个邻居和两条关联边。再对比批量增减、按指定 ID 替换状态、Combo 高亮与隐藏；未指定的 ID 保留原状态，全部清理恢复空状态。',
      en: 'Query root for neighbors n1/n2 and two adjacent edges. Compare batch toggles, replacing states for specified IDs, Combo highlighting and hiding. Unspecified IDs retain their states; clear restores empty states.',
    },
    dataDescription: {
      zh: '使用带邻接关系的数据验证 Graph 查询模型。',
      en: 'Use connected graph data to validate the Graph query model.',
    },
    tags: ['getNodeData', 'neighbors', 'batchSetState', 'visibility'],
    metrics: [{ label: { zh: '能力组', en: 'Capability groups' }, value: '4' }],
  },
  {
    id: 'set-data',
    documentation: [
      { title: { zh: '数据更新流程', en: 'Data updates' }, href: '/docs/guides/data' },
      { title: { zh: 'setData 契约', en: 'setData contract' }, href: '/docs/api/graph#graph-data-mutations-setdata' },
      { title: { zh: '视野保留', en: 'View preservation' }, href: '/docs/guides/viewport' },
    ],
    file: 'set-data.ts',
    category: 'data-and-state',
    group: { zh: '数据替换', en: 'Data replacement' },
    title: { zh: '全量替换数据', en: 'Replace graph data' },
    description: {
      zh: '用 setData 替换整图数据，并在替换后切换布局。',
      en: 'Replace the whole graph with setData, then switch layouts.',
    },
    interaction: {
      zh: '数据 A/B 分别显示 5/8 个节点。切换后再尝试布局、隐藏与聚焦；这是全量替换，不保留旧数据集的元素。',
      en: 'Data A/B show 5/8 nodes. Then try layout, hiding, and focus. Replacement does not retain elements from the previous dataset.',
    },
    dataDescription: {
      zh: '工具条会替换整份节点和边，再重新布局。',
      en: 'The toolbar replaces the nodes and edges, then runs layout again.',
    },
    tags: ['data.set', 'layout.runtime', 'state.visibility', 'viewport.focus'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '4' }],
  },
  {
    id: 'search-focus',
    file: 'search-focus.ts',
    category: 'data-and-state',
    group: { zh: '查询', en: 'Queries' },
    title: { zh: '搜索并聚焦', en: 'Search and focus' },
    description: {
      zh: '按名称搜索节点，高亮匹配项并把视口移过去。',
      en: 'Search nodes by name, highlight matches, and move the viewport to them.',
    },
    interaction: {
      zh: '输入名称片段，匹配节点会高亮并移入视口。',
      en: 'Type part of a name to highlight matches and bring them into view.',
    },
    dataDescription: {
      zh: '12 个带名称的节点，按名称片段匹配。',
      en: 'Twelve named nodes are matched by a name fragment.',
    },
    tags: ['query.node', 'state.highlight', 'viewport.focus'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '3' }],
  },
  {
    id: 'node-style',
    file: 'node-style.ts',
    category: 'elements',
    group: { zh: '节点', en: 'Nodes' },
    title: { zh: '节点数据映射样式', en: 'Data-driven node styles' },
    description: {
      zh: '按业务字段动态设置节点颜色、尺寸和高亮交互。',
      en: 'Map business fields to node colors, sizes, and highlight interactions.',
    },
    interaction: {
      zh: '悬停节点或边，观察关联高亮。',
      en: 'Hover nodes or edges to inspect relationship highlighting.',
    },
    dataDescription: {
      zh: 'cluster=a 映射蓝色，cluster=b 映射绿色。主节点 A 的 role 为 lead，尺寸为 36，其他节点为 24。',
      en: 'cluster=a maps to blue and cluster=b to green. The lead node A has size 36, and the other nodes have size 24.',
    },
    tags: ['node.style', 'data mapping', 'highlight-node'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '5' },
      { label: { zh: '分组', en: 'Clusters' }, value: '2' },
    ],
  },
  {
    id: 'shapes',
    file: 'shapes.ts',
    category: 'elements',
    group: { zh: '节点', en: 'Nodes' },
    title: { zh: '图形类型', en: 'Node shapes' },
    description: {
      zh: '并排查看圆形和矩形节点。',
      en: 'Compare circle and rectangle nodes side by side.',
    },
    interaction: {
      zh: '对比上下两张图里的圆形和矩形节点。',
      en: 'Compare circle and rectangle nodes in the two graphs.',
    },
    dataDescription: {
      zh: '两张小图分别使用圆形和矩形节点。',
      en: 'Two small graphs use circle and rectangle nodes.',
    },
    tags: ['node.circle', 'node.rect', 'edge.line'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '3' }],
  },
  {
    id: 'node-border',
    file: 'node-border.ts',
    category: 'elements',
    group: { zh: '节点', en: 'Nodes' },
    title: { zh: '节点边框与圆角', en: 'Node stroke and radius' },
    description: {
      zh: '调整描边、线宽和矩形圆角。',
      en: 'Adjust stroke, width, and rectangle corner radius.',
    },
    interaction: { zh: '查看不同描边宽度和圆角。', en: 'Inspect stroke widths and corner radii.' },
    dataDescription: {
      zh: '上图圆节点对比描边宽度与颜色；下图矩形对比 0、4、8、14 的圆角，数据按两个视图导出。',
      en: 'The upper circles compare stroke widths and colors; lower rectangles compare radii 0, 4, 8 and 14. Data is exported for both views.',
    },
    tags: ['node.stroke', 'node.border-radius'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'edge-arrows',
    file: 'edge-arrows.ts',
    category: 'elements',
    group: { zh: '边', en: 'Edges' },
    title: { zh: '边与箭头方向', en: 'Edge arrow directions' },
    description: {
      zh: '比较无箭头、单向、双向和粗边箭头。',
      en: 'Compare no-arrow, one-way, bidirectional, and wide-arrow edges.',
    },
    interaction: {
      zh: '直接对照不同边样式和方向表达。',
      en: 'Compare edge direction and width encodings side by side.',
    },
    dataDescription: {
      zh: '4 组边分别映射不同方向和宽度。',
      en: 'Four edge groups map different directions and widths.',
    },
    tags: ['edge.style', 'startArrow', 'endArrow'],
    metrics: [{ label: { zh: '箭头变体', en: 'Arrow variants' }, value: '4' }],
  },
  {
    id: 'edge-types',
    file: 'edge-types.ts',
    category: 'elements',
    group: { zh: '边', en: 'Edges' },
    title: { zh: '边类型', en: 'Edge types' },
    description: {
      zh: '对比实线、虚线和两种弧线曲率。',
      en: 'Compare solid lines, dashed lines and two arc curvatures.',
    },
    interaction: {
      zh: '上排对比实线与虚线，下排对比 curvature 0.3 与 0.6；适应画布或刷新后保留这两组对照。',
      en: 'Compare solid and dashed lines above, then curvature 0.3 and 0.6 below. Fit or refresh retains both comparisons.',
    },
    dataDescription: {
      zh: '两个视图各有 4 个节点、2 条边；下排两条边均为 arc，不是 cubic。',
      en: 'Two views each have 4 nodes and 2 edges. Both lower edges use arc, not cubic.',
    },
    tags: ['edge.line', 'edge.arc', 'edge.curvature', 'edge.dash'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '4' }],
  },
  {
    id: 'edge-colors',
    file: 'edge-colors.ts',
    category: 'elements',
    group: { zh: '边', en: 'Edges' },
    title: { zh: '边颜色', en: 'Edge colors' },
    description: {
      zh: '按业务分类给边映射颜色。',
      en: 'Map edge colors from a business category.',
    },
    interaction: {
      zh: '边颜色来自数据里的分类字段。',
      en: 'Edge color comes from a category field.',
    },
    dataDescription: {
      zh: '边颜色来自数据中的分类序号。',
      en: 'Edge color comes from a category index on the edge.',
    },
    tags: ['edge.color', 'edge.style-callback'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'edge-states',
    file: 'edge-states.ts',
    category: 'elements',
    group: { zh: '边', en: 'Edges' },
    title: { zh: '边状态与权重', en: 'Edge states and weight' },
    description: {
      zh: '用权重映射边宽，并查看边的状态样式。',
      en: 'Map edge width from weight and inspect edge state styles.',
    },
    interaction: { zh: '线宽随权重变化。', en: 'Line width follows the weight field.' },
    dataDescription: {
      zh: '边宽由权重字段决定。',
      en: 'Edge width is derived from a weight field.',
    },
    tags: ['edge.state', 'edge.style-callback'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'edge-hit-area',
    file: 'edge-hit-area.ts',
    category: 'elements',
    group: { zh: '边', en: 'Edges' },
    title: { zh: '交互热区', en: 'Hit area' },
    description: {
      zh: '保持细线外观，同时扩大直线、曲线和自环的拾取范围。',
      en: 'Keep a thin stroke while expanding the pick area of lines, curves, and loops.',
    },
    interaction: {
      zh: '把指针移近细边，确认热区比视觉线宽更大。',
      en: 'Move the pointer near a thin edge and see that the hit area is wider than the stroke.',
    },
    dataDescription: {
      zh: '视觉线宽保持很细，命中宽度单独加大。',
      en: 'The visible stroke stays thin while the hit width is larger.',
    },
    tags: ['edge.hit-area', 'edge.picking', 'edge.loop', 'edge.arrow'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '4' }],
  },
  {
    id: 'parallel-edges',
    file: 'parallel-edges.ts',
    category: 'elements',
    group: { zh: '边', en: 'Edges' },
    title: { zh: '平行边与反向边', en: 'Parallel and reverse edges' },
    description: {
      zh: '自动错开同源同目标的多条边、反向边和单边。',
      en: 'Separate same-direction parallel edges, reverse edges, and single edges automatically.',
    },
    interaction: {
      zh: '拖拽节点、悬停和点选边，观察曲线与标签变化。',
      en: 'Drag nodes, hover, and select edges to inspect curves and labels.',
    },
    dataDescription: {
      zh: '4 个节点和 7 条边，包含 6 条平行或反向边。',
      en: 'Four nodes and seven edges, including six parallel or reverse edges.',
    },
    tags: ['process-parallel-edges', 'edge labels', 'reverse edges'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '4' },
      { label: { zh: '边', en: 'Edges' }, value: '7' },
    ],
  },
  {
    id: 'edge-loops',
    file: 'edge-loops.ts',
    category: 'elements',
    group: { zh: '边', en: 'Edges' },
    title: { zh: '自环边', en: 'Self-loop edges' },
    description: {
      zh: '展示一个节点上的单条和多层嵌套自环。',
      en: 'Show one self-loop and several nested loops on a node.',
    },
    interaction: {
      zh: '观察单条自环和叠在一起的多层自环。',
      en: 'Inspect a single loop and several stacked loops.',
    },
    dataDescription: {
      zh: '三个节点分别带有 1、3、5 条自环。',
      en: 'Three nodes have 1, 3, and 5 self-loops.',
    },
    tags: ['edge.loop', 'edge.arrow'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'labels',
    file: 'labels.ts',
    category: 'elements',
    group: { zh: '标签', en: 'Labels' },
    title: { zh: '标签位置与图标', en: 'Label placement and icons' },
    description: {
      zh: '展示节点标签、边标签、图标，并在运行时切换位置。',
      en: 'Show node labels, edge labels, and icons, and change their placement at runtime.',
    },
    interaction: {
      zh: '在右上角面板将标签位置设为 left，再点击按钮切换节点图标和边标签。刷新可恢复默认配置。',
      en: 'Set the label position to left in the top-right panel, then use the buttons to toggle node icons and edge labels. Refresh to restore the defaults.',
    },
    dataDescription: {
      zh: '节点带图标和标签，边带可开关的标签。',
      en: 'Nodes have icons and labels. Edge labels can be toggled.',
    },
    tags: ['label.node', 'label.edge', 'label.icon', 'options.update'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '4' }],
  },
  {
    id: 'label-rendering-options',
    file: 'label-rendering-options.ts',
    category: 'elements',
    group: { zh: '标签', en: 'Labels' },
    title: { zh: '标签渲染策略', en: 'Label rendering policy' },
    description: {
      zh: '对比固定字号、低缩放持续绘制和关闭碰撞隐藏。',
      en: 'Compare fixed size, low-zoom drawing, and collision hiding.',
    },
    interaction: {
      zh: '首屏适应画布并自动避让标签。点 zoom 0.2 可观察默认策略隐藏文字，再切换「全部标签」查看关闭隐藏与避让的效果。',
      en: 'The preview starts fitted with label collision avoidance. Select zoom 0.2 to see the default policy hide labels, then switch to Show all labels to compare without hiding or collision avoidance.',
    },
    dataDescription: {
      zh: '同一张图在默认策略和全部显示之间切换。',
      en: 'The same graph switches between the default policy and showing every label.',
    },
    tags: [
      'label.options',
      'label.zoom-scaling',
      'label.low-zoom',
      'label.collision',
      'options.update',
    ],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '5' }],
  },
  {
    id: 'polyline-routing',
    file: 'polyline-routing.ts',
    category: 'elements',
    group: { zh: '边', en: 'Edges' },
    title: { zh: '折线与正交路由', en: 'Polyline orthogonal routing' },
    description: {
      zh: '用圆角正交折线连接从左到右的流程节点。',
      en: 'Connect a left-to-right flow with rounded orthogonal polylines.',
    },
    interaction: {
      zh: '缩放和平移，观察正交圆角折线连接端点边界；该路由不是全图避障算法，刷新恢复初始视野。',
      en: 'Zoom and pan to inspect rounded orthogonal routes at endpoint boundaries. This is not a global obstacle-avoidance algorithm. Refresh restores the initial view.',
    },
    dataDescription: {
      zh: '5 个矩形节点用正交圆角折线连接。',
      en: 'Five rectangle nodes are connected by rounded orthogonal polylines.',
    },
    tags: ['edge.polyline', 'edge.router'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'combo',
    documentation: [
      { title: { zh: 'Combo 指南', en: 'Combo guide' }, href: '/docs/guides/combo' },
      { title: { zh: 'Combo 方法', en: 'Combo methods' }, href: '/docs/api/graph#graph-combo' },
      { title: { zh: 'Combo 配置', en: 'Combo options' }, href: '/docs/api/options#options-combo' },
    ],
    file: 'combo.ts',
    category: 'elements',
    group: { zh: 'Combo', en: 'Combos' },
    title: { zh: 'Combo 分组容器', en: 'Combo containers' },
    description: {
      zh: '展示嵌套分组、折叠展开、运行时归组和数据导出。',
      en: 'Explore nested groups, collapse and expand, runtime regrouping, and data export.',
    },
    interaction: {
      zh: '点分组背景可折叠，点带节点数的摘要卡片可展开。用右上角按钮批量操作，在「更多」中调整节点归属、创建分组或导出数据。',
      en: 'Click a group background to collapse it, then click its summary with the node count to expand it. Use the preview controls for bulk actions, regrouping, combo creation, and data export.',
    },
    dataDescription: {
      zh: '10 个业务节点、9 条边和 4 个嵌套分组。',
      en: 'Ten business nodes, nine edges, and four nested groups.',
    },
    tags: ['combo', 'collapse', 'createCombo', 'getData'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '10' },
      { label: { zh: '分组', en: 'Combos' }, value: '4' },
    ],
  },
  {
    id: 'layouts',
    file: 'layouts.ts',
    category: 'layouts',
    group: { zh: '布局切换', en: 'Layout switching' },
    title: { zh: '常用布局切换', en: 'Common layout switching' },
    description: {
      zh: '在同一份数据上切换 circular、force、grid 和 dagre。',
      en: 'Switch between circular, force, grid, and dagre with the same data.',
    },
    interaction: {
      zh: '点击预览区布局按钮，比较四种布局结果。',
      en: 'Use the preview buttons to compare four layout results.',
    },
    dataDescription: {
      zh: '10 个节点和 11 条边组成的层级关系数据。',
      en: 'Hierarchical relationship data with 10 nodes and 11 edges.',
    },
    tags: ['setLayout', 'circular', 'force', 'grid', 'dagre'],
    metrics: [{ label: { zh: '布局', en: 'Layouts' }, value: '4' }],
  },
  {
    id: 'layout-gallery',
    file: 'layout-gallery.ts',
    category: 'layouts',
    group: { zh: '布局矩阵', en: 'Layout gallery' },
    title: { zh: '更多布局示例', en: 'More layout examples' },
    description: {
      zh: '比较 radial、concentric、ForceAtlas2、fruchterman、MDS 和 random。',
      en: 'Compare radial, concentric, ForceAtlas2, fruchterman, MDS, and random layouts.',
    },
    interaction: {
      zh: '从工具条选择布局，并观察同一数据的结构变化。',
      en: 'Choose layouts from the toolbar and inspect how the same data changes.',
    },
    dataDescription: {
      zh: '使用固定的小型网络横向比较 6 种布局。',
      en: 'Use a fixed small network to compare six layout algorithms.',
    },
    tags: ['radial', 'concentric', 'force-atlas2', 'fruchterman', 'mds'],
    metrics: [{ label: { zh: '布局', en: 'Layouts' }, value: '6' }],
  },
  {
    id: 'flowchart',
    file: 'flowchart.ts',
    category: 'layouts',
    group: { zh: '流程', en: 'Flows' },
    title: { zh: '流程图', en: 'Flowchart' },
    description: {
      zh: '用层级布局和折线边绘制决策流程。',
      en: 'Draw a decision flow with a hierarchical layout and polyline edges.',
    },
    interaction: { zh: '缩放和平移决策流程。', en: 'Zoom and pan the decision flow.' },
    dataDescription: {
      zh: '决策节点使用 dagre 和折线边。',
      en: 'Decision nodes use dagre and polyline edges.',
    },
    tags: ['layout.dagre', 'edge.polyline', 'label.node', 'label.edge'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '4' }],
  },
  {
    id: 'indented-tree',
    file: 'indented-tree.ts',
    category: 'layouts',
    group: { zh: '树', en: 'Trees' },
    title: { zh: '缩进树', en: 'Indented tree' },
    description: {
      zh: '用缩进布局展示目录结构。',
      en: 'Show a directory with the indented layout.',
    },
    interaction: {
      zh: '在样式模式和紧凑模式之间切换。',
      en: 'Switch between the styled and compact modes.',
    },
    dataDescription: {
      zh: '目录节点可以用缩进布局展开成树。',
      en: 'Directory nodes are placed with the indented layout.',
    },
    tags: ['layout.indented', 'label.canvas'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'layout-worker',
    file: 'layout-worker.ts',
    category: 'layouts',
    group: { zh: '布局运行', en: 'Layout runtime' },
    title: { zh: 'Worker 布局', en: 'Worker layout' },
    description: {
      zh: '请求 Worker 计算力导向布局，并展示返回的节点坐标。',
      en: 'Request a worker force layout and display the returned node positions.',
    },
    interaction: {
      zh: '等待力导向布局结束后再拖拽画布。',
      en: 'Pan the canvas after the force layout finishes.',
    },
    dataDescription: {
      zh: '80 个节点、79 条边，配置 worker: true 请求后台计算；是否真正使用 Worker 需在 Network/Performance 中确认，失败可能回退。',
      en: '80 nodes and 79 edges request background computation with worker: true. Verify actual worker execution in Network/Performance; failures may fall back.',
    },
    tags: ['layout.worker', 'layout.force'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'radial-tree',
    file: 'radial-tree.ts',
    category: 'layouts',
    group: { zh: '树', en: 'Trees' },
    title: { zh: '辐射树', en: 'Radial tree' },
    description: {
      zh: '用辐射布局把一棵主题树铺在中心节点周围。',
      en: 'Place a topic tree around a center node with the radial layout.',
    },
    interaction: {
      zh: '缩放查看中心主题和周围分支。',
      en: 'Zoom to inspect the center topic and its branches.',
    },
    dataDescription: {
      zh: '一棵 10 个节点的主题树围绕根节点排列。',
      en: 'A 10-node topic tree is arranged around its root.',
    },
    tags: ['layout.radial', 'label.node'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'dependency-graph',
    file: 'dependency-graph.ts',
    category: 'layouts',
    group: { zh: '流程', en: 'Flows' },
    title: { zh: '调用链', en: 'Call graph' },
    description: {
      zh: '用从左到右的层级布局展示服务之间的调用关系。',
      en: 'Show service calls with a left-to-right hierarchical layout.',
    },
    interaction: {
      zh: '悬停服务节点，查看上下游高亮。',
      en: 'Hover a service to highlight its neighbors.',
    },
    dataDescription: {
      zh: '服务节点按调用方向从左向右排列。',
      en: 'Service nodes are ordered from left to right by call direction.',
    },
    tags: ['layout.dagre', 'label.node', 'edge.arrow'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '3' }],
  },
  {
    id: 'relationship',
    documentation: [
      { title: { zh: '业务数据映射', en: 'Business data mapping' }, href: '/docs/guides/data' },
      { title: { zh: '节点映射', en: 'Node mapping' }, href: '/docs/guides/node' },
      { title: { zh: '边配置', en: 'Edge configuration' }, href: '/docs/guides/edge' },
    ],
    file: 'relationship.ts',
    category: 'scenarios-and-performance',
    group: { zh: '关系网络', en: 'Relationship networks' },
    title: { zh: '人物关系网络', en: 'Character relationship network' },
    description: {
      zh: '通过人物节点和关系标签，展示力导布局下的关联网络。',
      en: 'Explore a force-directed network with character nodes and relationship labels.',
    },
    interaction: {
      zh: '缩放或拖拽画布，悬停人物查看关联高亮；点击“适应画布”恢复全图。',
      en: 'Zoom or pan the canvas, hover characters to highlight connections, and fit the full graph.',
    },
    dataDescription: {
      zh: '哈利·波特角色关系示意：8 个人物节点与 10 条带标签的关系边。',
      en: 'An illustrative Harry Potter character network with 8 nodes and 10 labeled edges.',
    },
    tags: ['d3-force', 'label.node', 'label.edge', 'highlight-node'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '8' },
      { label: { zh: '边', en: 'Edges' }, value: '10' },
    ],
  },
  {
    id: 'org-chart',
    file: 'org-chart.ts',
    category: 'scenarios-and-performance',
    group: { zh: '层级图', en: 'Hierarchical graphs' },
    title: { zh: '组织架构图', en: 'Organization chart' },
    description: {
      zh: '使用层级布局、矩形节点和树形连线，展示组织与团队的上下级关系。',
      en: 'Show reporting relationships with hierarchical layout, rectangle nodes, and tree edges.',
    },
    interaction: {
      zh: '缩放或拖拽画布查看组织层级，使用“适应画布”还原完整结构。',
      en: 'Zoom or pan to inspect reporting levels and fit the complete structure.',
    },
    dataDescription: {
      zh: '虚构科技公司的组织示意：6 个岗位 / 团队节点与 5 条层级连线。',
      en: 'An illustrative technology company with 6 role or team nodes and 5 reporting edges.',
    },
    tags: ['dagre', 'node.rect', 'edge.polyline', 'label.node'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '6' },
      { label: { zh: '边', en: 'Edges' }, value: '5' },
    ],
  },
  {
    id: 'mindmap',
    file: 'mindmap.ts',
    category: 'layouts',
    group: { zh: '思维导图', en: 'Mind maps' },
    title: { zh: '思维导图', en: 'Mind map' },
    description: {
      zh: '围绕中心主题展开双向分支，用颜色和文字表达知识层级。',
      en: 'Organize knowledge around a central topic with two-sided, labeled, colored branches.',
    },
    interaction: {
      zh: '缩放或拖拽画布阅读各级主题；使用“适应画布”查看完整脑图。',
      en: 'Zoom or pan to read topic branches and fit the complete mind map.',
    },
    dataDescription: {
      zh: '台风形成因素示意：12 个主题节点与 11 条分支连线。',
      en: 'Illustrative typhoon formation factors with 12 topic nodes and 11 branch edges.',
    },
    tags: ['mindmap', 'node.rect', 'edge.cubic', 'label.canvas'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '12' },
      { label: { zh: '边', en: 'Edges' }, value: '11' },
    ],
  },
  {
    id: 'circle-packing',
    file: 'circle-packing.ts',
    category: 'layouts',
    group: { zh: '层级与占比', en: 'Hierarchy and proportions' },
    title: { zh: '圆形打包图', en: 'Circle packing' },
    description: {
      zh: '用嵌套圆展示组织层级，以叶节点面积表达业务权重。',
      en: 'Show organizational hierarchy with nested circles and encode leaf weights as area.',
    },
    interaction: {
      zh: '切换权重与等权面积，观察圆心和大小的平滑过渡；缩放、拖拽或适应画布查看完整层级。',
      en: 'Switch between weighted and equal areas to animate circle positions and sizes, then zoom, pan, or fit the hierarchy.',
    },
    dataDescription: {
      zh: '虚构公司的 3 个部门、9 项业务和 1 个根节点，共 13 个圆；父子关系由 parentId 定义，无连线。',
      en: 'A fictional company with 3 departments, 9 activities, and 1 root: 13 circles linked by parentId, without edges.',
    },
    tags: ['circle-packing', 'parentId', 'node.circle', 'node.size'],
    metrics: [
      { label: { zh: '圆', en: 'Circles' }, value: '13' },
      { label: { zh: '叶节点', en: 'Leaves' }, value: '9' },
    ],
  },
  {
    id: 'fishbone',
    file: 'fishbone.ts',
    category: 'layouts',
    group: { zh: '问题归因', en: 'Cause analysis' },
    title: { zh: '鱼骨图', en: 'Fishbone diagram' },
    description: {
      zh: '将问题、分类与原因组织成鱼骨结构，清晰呈现归因层级。',
      en: 'Organize a problem, categories, and contributing causes into a fishbone structure.',
    },
    interaction: {
      zh: '缩放或拖拽画布阅读各类原因；使用“适应画布”查看完整归因结构。',
      en: 'Zoom or pan to read contributing causes and fit the complete diagram.',
    },
    dataDescription: {
      zh: '盈利未达预期的归因示意：人员、设备、方法等 6 类原因，共 20 个节点与 19 条边。',
      en: 'Illustrative profit shortfall analysis across 6 categories, with 20 nodes and 19 edges.',
    },
    tags: ['fishbone', 'edge.router', 'node.rect', 'label.canvas'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '20' },
      { label: { zh: '分类', en: 'Categories' }, value: '6' },
    ],
  },
  {
    id: 'tooltip',
    file: 'tooltip.ts',
    category: 'interactions',
    group: { zh: '提示与高亮', en: 'Tooltip and highlighting' },
    title: { zh: 'Tooltip 浮层', en: 'Tooltip' },
    description: {
      zh: '悬停节点或边时展示自定义业务信息。',
      en: 'Show custom business information while hovering nodes or edges.',
    },
    interaction: {
      zh: '悬停节点查看角色，悬停边查看协作关系。',
      en: 'Hover nodes for roles and edges for relationship details.',
    },
    dataDescription: {
      zh: '5 名协作成员和 5 条业务关系。',
      en: 'Five collaborators and five business relationships.',
    },
    tags: ['tooltip', 'hover', 'highlight-node', 'highlight-edge'],
    metrics: [{ label: { zh: '提示类型', en: 'Tooltip targets' }, value: '2' }],
  },
  {
    id: 'hover',
    file: 'hover.ts',
    category: 'interactions',
    group: { zh: '悬停', en: 'Hover' },
    title: { zh: '悬停高亮', en: 'Hover highlight' },
    description: {
      zh: '悬停节点或边时高亮关联元素，并淡化其余元素。',
      en: 'Highlight related elements on hover and dim the rest.',
    },
    interaction: {
      zh: '悬停节点或边，关联元素保持清晰，其余元素变淡。',
      en: 'Hover a node or edge. Related elements stay clear and the rest dim.',
    },
    dataDescription: {
      zh: '星形关系图用于观察悬停后的淡化效果。',
      en: 'A hub-and-spoke graph shows the dimmed hover treatment.',
    },
    tags: ['behavior.hover-highlight', 'event.pointer'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'neighbor-highlight',
    documentation: [
      { title: { zh: '邻居查询', en: 'Neighbor queries' }, href: '/docs/api/graph#getneighbornodes' },
      { title: { zh: '高亮交互', en: 'Highlight interactions' }, href: '/docs/guides/behaviors' },
    ],
    file: 'neighbor-highlight.ts',
    category: 'interactions',
    group: { zh: '悬停', en: 'Hover' },
    title: { zh: '一度邻居高亮', en: 'One-hop highlight' },
    description: {
      zh: '悬停节点高亮邻居和连边，悬停边高亮两端节点。',
      en: 'Highlight a node with its neighbors, or an edge with its endpoints.',
    },
    interaction: { zh: '悬停节点或边。', en: 'Hover a node or an edge.' },
    dataDescription: {
      zh: 'hub 与两级分支共 7 个节点、7 条边，用于观察一度邻接高亮。',
      en: 'Seven nodes and seven edges form a hub with two branch levels for one-hop highlighting.',
    },
    tags: ['behavior.highlight-node', 'behavior.highlight-edge'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'selection-behaviors',
    documentation: [
      { title: { zh: '状态使用', en: 'Using states' }, href: '/docs/guides/states' },
      { title: { zh: '交互组合', en: 'Combine interactions' }, href: '/docs/guides/behaviors' },
    ],
    file: 'selection-behaviors.ts',
    category: 'interactions',
    group: { zh: '选择', en: 'Selection' },
    title: { zh: '点选、框选与拉索选择', en: 'Click, brush, and lasso selection' },
    description: {
      zh: '在同一示例中比较 click、brush 和 lasso 选择行为。',
      en: 'Compare click, brush, and lasso selection behaviors in one example.',
    },
    interaction: {
      zh: '三种方式同时生效：Shift+点击多选，Shift+拖拽框选，Ctrl/⌘+拖拽拉索。',
      en: 'All three work at once: Shift+click to multi-select, Shift+drag to brush, Ctrl/Cmd+drag to lasso.',
    },
    dataDescription: {
      zh: '规则分布的节点用于观察不同选择范围。',
      en: 'Regularly distributed nodes make different selection ranges easy to compare.',
    },
    tags: ['click-select', 'brush-select', 'lasso-select'],
    metrics: [{ label: { zh: '选择方式', en: 'Selection modes' }, value: '3' }],
  },
  {
    id: 'drag-node',
    file: 'drag-node.ts',
    category: 'interactions',
    group: { zh: '拖拽', en: 'Dragging' },
    title: { zh: '拖拽节点与 Combo', en: 'Drag nodes and combos' },
    description: {
      zh: '拖拽单个节点，或拖拽 Combo 背景带动其中的节点。',
      en: 'Drag a node, or drag a combo background to move its nodes.',
    },
    interaction: {
      zh: '拖拽节点改变位置，拖拽 Combo 空白处移动整组。',
      en: 'Drag a node to move it, or drag empty combo space to move the group.',
    },
    dataDescription: {
      zh: '一个 Combo 包住两个客户端节点，旁边是独立服务节点。',
      en: 'A combo contains two client nodes beside standalone service nodes.',
    },
    tags: ['behavior.drag-node', 'combo.drag'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'drag-edge',
    file: 'drag-edge.ts',
    category: 'interactions',
    group: { zh: '拖拽', en: 'Dragging' },
    title: { zh: '拖拽边端点', en: 'Drag edge endpoints' },
    description: {
      zh: '把边的端点拖到另一个节点上，完成重新连线。',
      en: 'Drag an edge endpoint onto another node to reconnect it.',
    },
    interaction: {
      zh: '按住 A → B 边上靠近 B 的圆点手柄，拖到 C 上松开。',
      en: 'Drag the round handle on the A → B edge near B and release it on C.',
    },
    dataDescription: {
      zh: '两条带端点的边可以拖到其他节点上。',
      en: 'Two edges can be dragged onto another node.',
    },
    tags: ['behavior.drag-edge', 'event.edge-drag', 'data.edge-update'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '3' }],
  },
  {
    id: 'event-log',
    file: 'event-log.ts',
    category: 'interactions',
    group: { zh: '事件', en: 'Events' },
    title: { zh: '事件面板', en: 'Event log' },
    description: {
      zh: '点击、拖拽和选择节点时，查看 Graph 发出的公开事件。',
      en: 'Inspect the public events emitted by click, drag, and selection.',
    },
    interaction: {
      zh: '点击或拖拽节点，左下角列出最近的事件。',
      en: 'Click or drag a node and read the latest events.',
    },
    dataDescription: {
      zh: '四个节点同时启用点击选择和拖拽。',
      en: 'Four nodes enable click selection and dragging together.',
    },
    tags: ['event.pointer', 'event.drag', 'event.selection'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '3' }],
  },
  {
    id: 'context-menu',
    file: 'context-menu.ts',
    category: 'interactions',
    group: { zh: '事件', en: 'Events' },
    title: { zh: '右键菜单', en: 'Context menu' },
    description: {
      zh: '在节点上打开右键菜单，执行聚焦或高亮。',
      en: 'Open a node context menu to focus or highlight it.',
    },
    interaction: {
      zh: '在节点上右键，选择聚焦或高亮。',
      en: 'Right-click a node, then focus or highlight it.',
    },
    dataDescription: {
      zh: '三个流程节点响应 node:contextmenu。',
      en: 'Three flow nodes listen for node:contextmenu.',
    },
    tags: ['event.contextmenu', 'viewport.focus', 'state.selected'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '3' }],
  },
  {
    id: 'viewport-controls',
    file: 'viewport-controls.ts',
    category: 'viewport',
    group: { zh: '画布与坐标', en: 'Canvas and coordinates' },
    title: { zh: '视口与坐标转换', en: 'Viewport and coordinate conversion' },
    description: {
      zh: '验证 camera、fit、zoom、focus、resize 和屏幕/图坐标互转。',
      en: 'Validate camera, fit, zoom, focus, resize, and screen/graph coordinate conversion.',
    },
    interaction: {
      zh: '通过工具条执行视口操作，并观察坐标与尺寸结果。',
      en: 'Run viewport operations from the toolbar and inspect coordinates and dimensions.',
    },
    dataDescription: {
      zh: '固定坐标节点用于验证视口和坐标 API。',
      en: 'Fixed-position nodes make viewport and coordinate APIs observable.',
    },
    tags: ['fitView', 'zoomTo', 'focusElement', 'resize', 'coordinates'],
    metrics: [{ label: { zh: '视口能力', en: 'Viewport capabilities' }, value: '5+' }],
  },
  {
    id: 'zoom-options',
    file: 'zoom-options.ts',
    category: 'viewport',
    group: { zh: '缩放', en: 'Zoom' },
    title: { zh: '缩放范围与灵敏度', en: 'Zoom range and sensitivity' },
    description: {
      zh: '把滚轮缩放限制在指定灵敏度和最小、最大比例之间。',
      en: 'Limit wheel zoom with sensitivity, minimum zoom, and maximum zoom.',
    },
    interaction: {
      zh: '滚动缩放，或把视口设到最小、1 倍和最大比例。',
      en: 'Zoom with the wheel, or jump to the minimum, 1x, and maximum zoom.',
    },
    dataDescription: {
      zh: '此预览以适应画布后的最大显示比例为 2 倍，滚轮可在 0.4 到 2 倍之间缩放。',
      en: 'This preview treats the largest fitted view as 2× and limits wheel zoom to 0.4×–2×.',
    },
    tags: ['behavior.zoom-canvas-options'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '1' }],
  },
  {
    id: 'extension-system',
    file: 'extension-system.ts',
    category: 'extensions',
    group: { zh: '公开扩展 API', en: 'Public extension APIs' },
    title: { zh: '扩展系统综合示例', en: 'Extension system showcase' },
    description: {
      zh: '组合验证 decoration、edge、layout、transform、behavior 和 plugin 扩展。',
      en: 'Combine decoration, edge, layout, transform, behavior, and plugin extensions.',
    },
    interaction: {
      zh: '点击节点切换大小，悬停 ··· 展开被收起的徽章。',
      en: 'Click a node to change its size, and hover ··· to expand hidden badges.',
    },
    dataDescription: {
      zh: '小型关系数据用于集中展示六类公开扩展点。',
      en: 'A small graph demonstrates six categories of public extension points.',
    },
    tags: ['register', 'decoration', 'layout extension', 'behavior', 'plugin'],
    metrics: [{ label: { zh: '扩展类型', en: 'Extension types' }, value: '6' }],
  },
  {
    id: 'breathing-node',
    file: 'breathing-node.ts',
    category: 'extensions',
    group: { zh: '节点扩展', en: 'Node extensions' },
    title: { zh: '呼吸节点', en: 'Breathing node' },
    description: {
      zh: '用内置 breathing-node 的呼吸效果对比选中、高亮和普通状态。',
      en: 'Compare selected, highlight and normal states with the built-in breathing-node effect.',
    },
    interaction: {
      zh: '切换选中和高亮，观察节点动画。',
      en: 'Toggle selected and highlight to see the node animation.',
    },
    dataDescription: {
      zh: '3 个内置 breathing-node 节点、2 条边，对比初始 selected、highlight 和普通状态。',
      en: '3 built-in breathing-node nodes and 2 edges compare initial selected, highlight and normal states.',
    },
    tags: ['extension.node', 'state.selected', 'state.highlight'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '3' }],
  },
  {
    id: 'custom-label-renderer',
    file: 'custom-label-renderer.ts',
    category: 'extensions',
    group: { zh: '标签扩展', en: 'Label extensions' },
    title: { zh: '自定义标签渲染', en: 'Custom label renderer' },
    description: {
      zh: '节点和边共用一个自定义 Label Renderer。',
      en: 'Share one custom label renderer between nodes and edges.',
    },
    interaction: {
      zh: '查看节点和边上的多行自定义标签。',
      en: 'Inspect the custom multiline labels on nodes and edges.',
    },
    dataDescription: {
      zh: '节点和边使用同一个多行标签渲染器。',
      en: 'Nodes and edges share one multiline label renderer.',
    },
    tags: ['extension.label', 'label.custom'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'custom-node-extension',
    file: 'g6-v5-compat.ts',
    category: 'extensions',
    group: { zh: '节点扩展', en: 'Node extensions' },
    title: { zh: '自定义节点与显式边 ID', en: 'Custom nodes and explicit edge IDs' },
    description: {
      zh: '注册自定义节点，并使用显式边 ID 与 Combo 状态。',
      en: 'Register a custom node and use explicit edge IDs with combo state.',
    },
    interaction: {
      zh: '点击边或 Combo，查看显式 ID 和状态。',
      en: 'Click an edge or combo to inspect its explicit ID and state.',
    },
    dataDescription: {
      zh: '自定义节点、显式边 ID 和 Combo 放在同一张图里。',
      en: 'A custom node, explicit edge IDs, and a combo share one graph.',
    },
    tags: ['extension.node', 'edge.explicit-id', 'combo.state'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '3' }],
  },
  {
    id: 'custom-behavior',
    file: 'custom-behavior.ts',
    category: 'extensions',
    group: { zh: '行为扩展', en: 'Behavior extensions' },
    title: { zh: '注册自定义交互', en: 'Register a custom interaction' },
    description: {
      zh: '注册一个 Behavior：点击节点时选中它，点击画布时清除。',
      en: 'Register a behavior that selects a clicked node and clears selection on the canvas.',
    },
    interaction: {
      zh: '点击节点选中它，点击空白画布清除选中。',
      en: 'Click a node to select it, or click empty canvas to clear the selection.',
    },
    dataDescription: {
      zh: '四个流程节点由自定义 pin-node Behavior 选中。',
      en: 'Four flow nodes are selected by the custom pin-node behavior.',
    },
    tags: ['extension.behavior'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '1' }],
  },
  {
    id: 'custom-layout',
    file: 'custom-layout.ts',
    category: 'extensions',
    group: { zh: '布局扩展', en: 'Layout extensions' },
    title: { zh: '自定义布局', en: 'Custom layout' },
    description: {
      zh: '注册一个把节点排成两行的布局扩展。',
      en: 'Register a layout extension that places nodes in two rows.',
    },
    interaction: {
      zh: '查看由自定义布局算出的两行坐标。',
      en: 'Inspect the two-row positions produced by the custom layout.',
    },
    dataDescription: {
      zh: '六个流程节点由 two-row 布局排成两行。',
      en: 'Six flow nodes are placed in two rows by the two-row layout.',
    },
    tags: ['extension.layout'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '1' }],
  },
  {
    id: 'decoration-badges',
    file: 'decoration-badges.ts',
    category: 'extensions',
    group: { zh: '装饰', en: 'Decorations' },
    title: { zh: '节点徽章', en: 'Node badges' },
    description: {
      zh: '在节点边界堆叠计数、状态和文本徽章。',
      en: 'Stack count, status, and text badges on a node boundary.',
    },
    interaction: {
      zh: '订单节点有 5 项，初始显示两项与溢出入口；悬停 ··· 展开全部 5 项，移开恢复。刷新后仍只有一套徽章。',
      en: 'Orders has 5 badges, initially two plus an overflow marker. Hover ··· to expand all 5; leave to collapse. Refresh keeps a single set of badges.',
    },
    dataDescription: {
      zh: '三个节点在边界上堆叠内置徽章。',
      en: 'Three nodes stack built-in badges on their boundary.',
    },
    tags: ['extension.decoration', 'decoration.badge'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'real-dataset',
    file: 'real-dataset.ts',
    category: 'scenarios-and-performance',
    group: { zh: '真实数据集', en: 'Real datasets' },
    title: { zh: 'AI Papers 大规模关系图', en: 'AI Papers large relationship graph' },
    description: {
      zh: '使用真实论文引用网络验证大图渲染和交互链路。',
      en: 'Validate large-graph rendering and interaction with a real paper citation network.',
    },
    interaction: {
      zh: '缩放、拖拽画布并悬停节点，观察大规模关系图的交互表现。',
      en: 'Zoom, pan, and hover nodes to inspect interaction on a large relationship graph.',
    },
    dataDescription: {
      zh: 'AI Papers 数据包含 8,798 个节点和 71,077 条边，复用预计算 ForceAtlas2 坐标。',
      en: 'The AI Papers dataset contains 8,798 nodes and 71,077 edges with precomputed ForceAtlas2 coordinates.',
    },
    tags: ['real dataset', 'large graph', 'WebGL', 'highlight-node'],
    metrics: [
      { label: { zh: '节点', en: 'Nodes' }, value: '8,798' },
      { label: { zh: '边', en: 'Edges' }, value: '71,077' },
    ],
  },
  {
    id: 'large',
    file: 'large.ts',
    category: 'scenarios-and-performance',
    group: { zh: '规模', en: 'Scale' },
    title: { zh: '200 节点', en: '200 nodes' },
    description: {
      zh: '用 200 个节点快速查看中等规模图的渲染和交互。',
      en: 'Inspect rendering and interaction on a 200-node graph.',
    },
    interaction: {
      zh: '缩放、拖拽，并悬停节点查看邻居高亮。',
      en: 'Zoom, pan, and hover a node to highlight its neighbors.',
    },
    dataDescription: {
      zh: '合成网络包含 200 个节点，每个节点约 4 条边。',
      en: 'The synthetic network has 200 nodes and about 4 edges each.',
    },
    tags: ['scale.synthetic-medium', 'graph.render'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
  {
    id: 'large-labeled',
    file: 'large-labeled.ts',
    category: 'scenarios-and-performance',
    group: { zh: '规模', en: 'Scale' },
    title: { zh: '5000 节点与标签', en: '5,000 labeled nodes' },
    description: {
      zh: '在 5000 个节点上绘制 Canvas 标签。',
      en: 'Draw canvas labels on a 5,000-node graph.',
    },
    interaction: {
      zh: '缩小查看全图，放大后再阅读节点标签。',
      en: 'Zoom out for the whole graph, then zoom in to read labels.',
    },
    dataDescription: {
      zh: '合成网络包含 5000 个节点、15000 条边；内置 Canvas 标签在低缩放隐藏并避让碰撞，放大后逐步阅读。',
      en: 'The synthetic network has 5,000 nodes and 15,000 edges. Built-in Canvas labels hide at low zoom and avoid collisions; zoom in to read them.',
    },
    tags: ['scale.synthetic-large', 'label.canvas'],
    metrics: [{ label: { zh: '能力', en: 'Capabilities' }, value: '2' }],
  },
];
const topicIndex: Record<string, { title: LocalizedText; href: string }> = exampleDocumentation.topics;
const exampleLinks: Record<string, string[]> = exampleDocumentation.examples;
export const siteExamples: readonly SiteExampleDefinition[] = exampleDefinitions.map((example) => ({
  ...example,
  documentation: example.documentation ?? exampleLinks[example.id]?.map((id) => topicIndex[id]),
}));
const exampleById = new Map(siteExamples.map((example) => [example.id, example]));

export function localizedText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function getSiteExample(id: string): SiteExampleDefinition | undefined {
  return exampleById.get(id);
}

export function getExamplesByCategory(category: SiteExampleCategoryId): SiteExampleDefinition[] {
  return siteExamples.filter((example) => example.category === category);
}

export function localizedExamplePath(id: string, locale: Locale): string {
  return localizedPath(`/docs/examples/${id}`, locale);
}
