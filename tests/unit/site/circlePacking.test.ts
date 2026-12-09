import { describe, expect, it, vi } from 'vitest';
import { createPackedData } from '../../../site/demos/circle-packing';

vi.mock('@antv/g6-lite', () => ({ Graph: class {} }));
// Data conversion does not need the website's control-panel dependencies.
vi.mock('../../../site/demos/demo-panel.ts', () => ({
  createDemoPanel: vi.fn(),
}));

describe('circle packing demo data', () => {
  it('maps external layout output to existing coordinates and application style data', async () => {
    const data = await createPackedData(true);
    expect(data.nodes).toHaveLength(13);
    expect(data.edges).toEqual([]);
    const root = data.nodes.find((node) => node.id === 'company')!;
    expect(root).toMatchObject({ x: 320, y: 320, data: { diameter: 640 } });
    const leaves = data.nodes.filter((node) => node.data?.depth === 2);
    const areaPerWeight = Number(leaves[0].data?.diameter) ** 2 / Number(leaves[0].data?.value);
    for (const leaf of leaves) {
      expect(Number(leaf.data?.diameter) ** 2 / Number(leaf.data?.value)).toBeCloseTo(
        areaPerWeight,
      );
    }
    for (const node of data.nodes) {
      expect(node).not.toHaveProperty('size');
      expect(node).not.toHaveProperty('parentId');
      expect(Number.isFinite(node.x)).toBe(true);
      expect(Number.isFinite(node.y)).toBe(true);
      expect(node.data?.diameter).toBeGreaterThan(0);
      if (!node.data?.parentId) continue;
      const parent = data.nodes.find((item) => item.id === node.data?.parentId)!;
      expect(
        Math.hypot(node.x! - parent.x!, node.y! - parent.y!) + Number(node.data?.diameter) / 2,
      ).toBeLessThanOrEqual(Number(parent.data?.diameter) / 2 + 1e-6);
    }
  });

  it('recomputes equal areas and restores the weighted geometry', async () => {
    const weighted = await createPackedData(true);
    const equal = await createPackedData(false);
    const leaves = equal.nodes.filter((node) => node.data?.depth === 2);
    expect(leaves).toHaveLength(9);
    for (const node of leaves) {
      expect(node.data?.diameter).toBeCloseTo(Number(leaves[0].data?.diameter));
    }
    expect(await createPackedData(true)).toEqual(weighted);
  });

  it('returns fresh business data for every graph instance', async () => {
    const original = await createPackedData(true);
    const modified = await createPackedData(true);
    modified.nodes[0].x = -100;
    modified.nodes[0].data!.diameter = 0;
    modified.nodes[4].data!.value = -100;
    expect(await createPackedData(true)).toEqual(original);
  });
});
