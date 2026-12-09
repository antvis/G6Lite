# 快速上手 (/docs/getting-started/quick-start)





选择包管理器或 CDN 接入。下面的包管理器和 ESM CDN 完整示例都用 6 个节点和 7 条边创建同一张团队协作图。

* [包管理器](#包管理器)适合使用 Vite、Webpack 等构建工具的项目。安装后从 `@antv/g6-lite` 导入 `Graph`。
* [CDN](#cdn)适合直接在 HTML 中使用。可通过 ES 模块导入 `Graph`，也可加载 [UMD 脚本](#cdn-umd)后使用 `G6Lite.Graph`。

## 包管理器 [#包管理器]

### 安装 [#安装]

在使用 Vite、Webpack 等构建工具的项目中，选择一种包管理器安装：

<div className="quick-start-install">
  ```bash
  # npm
  npm install @antv/g6-lite@0.1.1
  ```

  ```bash
  # pnpm
  pnpm add @antv/g6-lite@0.1.1
  ```

  ```bash
  # Yarn
  yarn add @antv/g6-lite@0.1.1
  ```
</div>

### 创建关系图 [#创建关系图]

安装后，在页面中添加一个有明确宽高的容器：

```html
<div id="container" style="width: 100%; height: 360px"></div>
```

然后在 JavaScript 或 TypeScript 入口中创建关系图。容器需要先挂载到页面，`await` 应在 ES 模块或 `async` 函数中使用。

```ts
import { Graph } from '@antv/g6-lite';

const data = {
  nodes: [
    { id: 'Alice', data: { color: '#5B8FF9', size: 40 } },
    { id: 'Bob', data: { color: '#5B8FF9', size: 28 } },
    { id: 'Carol', data: { color: '#5B8FF9', size: 28 } },
    { id: 'David', data: { color: '#61DDAA', size: 40 } },
    { id: 'Eva', data: { color: '#61DDAA', size: 28 } },
    { id: 'Frank', data: { color: '#61DDAA', size: 28 } },
  ],
  edges: [
    { source: 'Alice', target: 'Bob' },
    { source: 'Alice', target: 'Carol' },
    { source: 'David', target: 'Eva' },
    { source: 'David', target: 'Frank' },
    { source: 'Alice', target: 'David' },
    { source: 'Bob', target: 'Eva' },
    { source: 'Carol', target: 'Frank' },
  ],
};

const graph = new Graph({
  container: '#container',
  data,
  node: {
    style: {
      size: (node) => Number(node.data?.size ?? 26),
      fill: (node) => String(node.data?.color ?? '#5B8FF9'),
      stroke: '#fff',
      strokeWidth: 2,
      label: (node) => node.id,
      labelPlacement: 'bottom',
      labelColor: '#334155',
    },
  },
  edge: { style: { stroke: '#CBD5E1', lineWidth: 1.5 } },
  layout: {
    type: 'd3-force',
    linkDistance: 100,
    nodeStrength: -400,
    collide: { radius: 32 },
  },
  behaviors: ['zoom-canvas', 'drag-canvas', 'drag-node', 'hover-highlight'],
});

try {
  await graph.render();
  graph.fitView({ padding: 48 });
} catch (error) {
  graph.destroy();
  throw error;
}
```

包中已包含 TypeScript 类型。

移除容器或卸载组件前，调用 `graph.destroy()` 释放资源。

## CDN [#cdn]

ESM CDN 通过模块脚本导入 `Graph`，并加载所选布局。使用普通 `<script>` 标签时，见下方的 [UMD 接入](#cdn-umd)。

```js
import { Graph } from 'https://esm.sh/@antv/g6-lite@0.1.1?bundle';
```

### 创建关系图 [#创建关系图-1]

将下面的 HTML 保存为 `index.html`，用浏览器打开。

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>G6Lite 团队协作关系图</title>
  </head>
  <body>
    <div id="container" style="height: 360px"></div>
    <script type="module">
      import { Graph } from 'https://esm.sh/@antv/g6-lite@0.1.1?bundle';

      const data = {
        nodes: [
          { id: 'Alice', data: { color: '#5B8FF9', size: 40 } },
          { id: 'Bob', data: { color: '#5B8FF9', size: 28 } },
          { id: 'Carol', data: { color: '#5B8FF9', size: 28 } },
          { id: 'David', data: { color: '#61DDAA', size: 40 } },
          { id: 'Eva', data: { color: '#61DDAA', size: 28 } },
          { id: 'Frank', data: { color: '#61DDAA', size: 28 } },
        ],
        edges: [
          { source: 'Alice', target: 'Bob' },
          { source: 'Alice', target: 'Carol' },
          { source: 'David', target: 'Eva' },
          { source: 'David', target: 'Frank' },
          { source: 'Alice', target: 'David' },
          { source: 'Bob', target: 'Eva' },
          { source: 'Carol', target: 'Frank' },
        ],
      };

      const graph = new Graph({
        container: '#container',
        data,
        node: {
          style: {
            size: (node) => Number(node.data?.size ?? 26),
            fill: (node) => String(node.data?.color ?? '#5B8FF9'),
            stroke: '#fff',
            strokeWidth: 2,
            label: (node) => node.id,
            labelPlacement: 'bottom',
            labelColor: '#334155',
          },
        },
        edge: { style: { stroke: '#CBD5E1', lineWidth: 1.5 } },
        layout: {
          type: 'd3-force',
          linkDistance: 100,
          nodeStrength: -400,
          collide: { radius: 32 },
        },
        behaviors: ['zoom-canvas', 'drag-canvas', 'drag-node', 'hover-highlight'],
      });

      graph.render().then(() => {
        graph.fitView({ padding: 48 });
      }).catch((error) => {
        graph.destroy();
        console.error(error);
      });
      window.addEventListener('pagehide', () => graph.destroy(), { once: true });
    </script>
  </body>
</html>
```

### 使用 UMD 脚本 [#cdn-umd]

UMD 主脚本包含运行依赖和内置布局，加载后通过 `G6Lite.Graph` 创建图。下面的 `0.1.1` 示例用内置的 `force` 绘制两个节点和一条边：

```html
<div id="container" style="width: 100%; height: 360px"></div>
<script src="https://cdn.jsdelivr.net/npm/@antv/g6-lite@0.1.1/dist/g6-lite.min.js"></script>
<script>
  const graph = new G6Lite.Graph({
    container: '#container',
    data: {
      nodes: [{ id: 'Alice' }, { id: 'Bob' }],
      edges: [{ source: 'Alice', target: 'Bob' }],
    },
    layout: { type: 'force', linkDistance: 80 },
    node: { style: { label: (node) => node.id } },
    behaviors: ['zoom-canvas', 'drag-canvas', 'drag-node'],
  });
  graph.render().catch((error) => {
    graph.destroy();
    console.error(error);
  });
  window.addEventListener('pagehide', () => graph.destroy(), { once: true });
</script>
```

ESM 接入支持通过构建工具按需加载布局，UMD 主脚本已内联内置布局。其他算法的接入方式随 G6Lite 版本变化，请查阅[布局总览](/docs/guides/layout-overview#builtin-and-external-layouts)。Worker 的部署要求见 [Worker 指南](/docs/guides/layout-worker)。

上面的独立 HTML 示例在 `pagehide` 时销毁图实例。浏览器从往返缓存恢复页面时，需要重新创建实例。

<span id="验证效果与清理" style="{ scrollMarginTop: '8rem' }" />

## 运行效果 [#运行效果]

包管理器和 ESM CDN 完整示例会生成下方的团队协作图，包含 6 个带标签的节点和 7 条边。拖动空白处可平移画布。

<QuickStartExample locale="zh" variant="network" />

图没有显示时，检查容器宽高、浏览器 WebGL 和控制台错误。

## 在前端框架中使用 [#在前端框架中使用]

在 React / Vue 中，通过 ref 获取真实 DOM，在客户端挂载后创建实例，并在组件卸载时调用 `graph.destroy()` 释放资源。

<Cards>
  <Card title="在 React 中使用" href="/docs/getting-started/react#在-react-中使用">
    在 effect 中挂载关系图，更新数据，并处理组件卸载。
  </Card>

  <Card title="在 Vue 中使用" href="/docs/getting-started/vue">
    通过模板 ref 和生命周期钩子管理图实例。
  </Card>
</Cards>
