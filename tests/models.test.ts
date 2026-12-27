import { Buffer } from 'node:buffer';

import { expect, it } from 'vitest';

import { RECIPES } from 'entities/Recipe/model/catalog';
import { buildModel } from 'entities/Recipe/model/sculpt/model';
import { Painter } from 'entities/Recipe/model/sculpt/paint';
import { PRODUCT_IDS } from 'entities/Recipe/model/types';

it('renders a distinct solid for every card, from either side, without hidden startup textures', () => {
  const ids = [...PRODUCT_IDS, ...RECIPES.map((recipe) => recipe.id)];
  const frontViews = new Set<string>();
  const size = 88;

  for (const id of ids) {
    const mesh = buildModel(id);

    expect(mesh.coords.length % 7, id).toBe(0);
    expect(mesh.coords.every(Number.isFinite), id).toBe(true);
    expect(
      mesh.faces.every((i) => i >= 0 && i * 7 < mesh.coords.length),
      id,
    ).toBe(true);
    const paint = new Painter(mesh, size);
    const pixels = new Uint8ClampedArray(size * size * 4);

    paint.draw(pixels, 0.28, 0.58);
    const front = Buffer.from(pixels).toString('base64');

    frontViews.add(front);
    expect(
      pixels.filter((v, i) => i % 4 === 3 && v === 255).length,
      id,
    ).toBeGreaterThan(340);
    paint.draw(pixels, 3.19, -0.34);
    expect(Buffer.from(pixels).toString('base64') !== front, id).toBe(true);
  }
  expect(frontViews.size).toBe(ids.length);
});
