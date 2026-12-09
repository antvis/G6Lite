import { CirclePackingLayout } from '@antv/layout';
import { describe, expect, it } from 'vitest';
import { runLayout } from '@src/layout/runLayout.js';
import { DataModel } from '@src/dataModel.js';
import { getRendererNodes } from '@src/renderer/renderData.js';
import { resolveTheme } from '@src/theme.js';
import type { GraphData } from '@src/types.js';

const data: GraphData = {
  nodes: [
    { id: 'root' },
    { id: 'small', parentId: 'root', data: { value: 1, label: 'Small' } },
    { id: 'large', parentId: 'root', data: { value: 4, label: 'Large' } },
  ],
  edges: [],
};

describe('circle packing layout integration', () => {
  it('preserves computed diameters, hierarchy and business data without mutating input', async () => {
    const input = structuredClone(data);
    const { nodes } = await runLayout(
      input,
      {
        type: CirclePackingLayout,
        padding: 8,
        nodeValue: (node: { data?: { value?: number } }) => node.data?.value ?? 0,
      },
      { width: 600, height: 400 },
    );
    expect(input).toEqual(data);
    const [root, small, large] = nodes;
    for (const node of nodes) {
      expect(Number.isFinite(node.x)).toBe(true);
      expect(Number.isFinite(node.y)).toBe(true);
      expect(node.size).toBeGreaterThan(0);
    }
    expect(root.x).toBeCloseTo(300);
    expect(root.y).toBeCloseTo(200);
    expect(Number(large.size) / Number(small.size)).toBeCloseTo(2);
    expect(small).toMatchObject({ parentId: 'root', data: { value: 1, label: 'Small' } });
    for (const child of [small, large]) {
      expect(
        Math.hypot(child.x - root.x, child.y - root.y) + Number(child.size) / 2,
      ).toBeLessThanOrEqual(Number(root.size) / 2 + 1e-6);
    }
    expect(Math.hypot(small.x - large.x, small.y - large.y)).toBeGreaterThan(
      (Number(small.size) + Number(large.size)) / 2,
    );
  });

  it('updates diameters when rerun with a different viewport', async () => {
    const first = await runLayout(data, { type: CirclePackingLayout }, { width: 400, height: 400 });
    const model = new DataModel({ theme: resolveTheme('light') });
    model.replaceData(first.nodes, []);
    expect(getRendererNodes(model.getNodes())[1]).toMatchObject({
      parentId: 'root',
      size: first.nodes[1].size,
    });
    expect(model.toData()).toEqual({ nodes: first.nodes, edges: [] });
    const second = await runLayout(
      model.toData(),
      { type: CirclePackingLayout },
      { width: 800, height: 800 },
    );
    first.nodes.forEach((node, index) => {
      expect(second.nodes[index].size).toBeCloseTo(Number(node.size) * 2);
    });
  });

  it('surfaces invalid parent references', async () => {
    await expect(
      runLayout(
        { nodes: [{ id: 'child', parentId: 'missing' }], edges: [] },
        { type: CirclePackingLayout },
        { width: 400, height: 400 },
      ),
    ).rejects.toThrow('Invalid or cyclic parentId');
  });
});
