import type { Mesh, Vec } from './mesh';
import { blini, charlotte, oladyi, syrniki } from './pastryBreakfast';
import { bakedApple, krupenik, vatrushka, zapekanka } from './pastryOven';
import {
  carrotCutlets,
  golubtsy,
  meatballs,
  patties,
  pelmeni,
} from './pastrySavory';
import {
  type Slice,
  around,
  CRUST,
  dot,
  frame,
  GREEN,
  HONEY,
  skin,
  sprout,
  VANILLA,
} from './pastrySurface';

const bun = (m: Mesh, center: Vec, angle: number, cut: boolean) => {
  const f = frame(center, angle);
  // The forward pastry has a slanted cross-section so its filling remains visible from above.
  const seam = (x: number, y: number, z: number) =>
    f(x - (cut ? Math.max(0, x + 0.098) * 1.39 * y : 0), y, z);

  skin(
    m,
    22,
    [
      [0, -0.655, CRUST],
      [0.145, -0.572, HONEY],
      [0.25, -0.417, HONEY],
      [0.304, -0.18, HONEY],
      [0.322, 0.039, HONEY],
      [0.303, 0.249, HONEY],
      ...(cut
        ? ([
            [0.296, 0.346, CRUST],
            [0.25, 0.354, VANILLA],
            [0.187, 0.358, VANILLA],
            [0.176, 0.363, 0xb85719],
            [0.156, 0.373, 0xe89c28],
            [0, 0.375, 0xffbf4b],
          ] as Slice[])
        : ([
            [0.226, 0.468, HONEY],
            [0.136, 0.59, HONEY],
            [0, 0.657, CRUST],
          ] as Slice[])),
    ],
    (a, r, x) => seam(x, r * 0.88 * Math.cos(a), r * Math.sin(a)),
    (layer, j, color) => {
      if (j < 6 || j > 16 || (cut && layer > 6)) {
        return color;
      }

      return j === 6 || j === 16 ? 0xdf7322 : 0xb94f1c;
    },
  );
  const stop = cut ? 3 : 6;

  for (let i = -6; i < stop; i++) {
    const x = i * 0.072;
    const h = 0.281 - 0.28 * x * x;
    const side = i % 2 === 0 ? 1 : -1;

    m.rod(
      CRUST,
      seam(x, h, 0.025 + side * 0.048),
      seam(x + 0.072, 0.281 - 0.28 * (x + 0.072) ** 2, 0.025 - side * 0.048),
      0.018,
    );
  }
  if (!cut) {
    return;
  }
  around(10, (a, i) => {
    const y = 0.097 * Math.sin(a),
      z = 0.111 * Math.cos(a);

    m.ball(
      i % 4 === 0 ? VANILLA : 0xe79826,
      seam(0.38, y, z),
      [0.023, 0.052, 0.054],
      [i, angle, -0.419],
      8,
    );
  });
  for (const side of [-1, 1]) {
    const x = 0.4,
      y = 0.019 * side,
      z = 0.057 * side;

    m.ball(
      GREEN,
      seam(x, y, z),
      [0.035, 0.112, 0.067],
      [-0.747 * side, angle, 0.118],
      10,
    );
    m.ball(
      0xcbe857,
      seam(x + 0.022, y, z),
      [0.03, 0.099, 0.057],
      [-0.747 * side, angle, 0.118],
      10,
    );
    m.rod(
      0x548d31,
      seam(0.446, y - 0.079, z - 0.035 * side),
      seam(0.446, y + 0.09, z + 0.045 * side),
      0.01,
    );
  }
};

const pirogi = (m: Mesh) => {
  bun(m, [0.047, 0.266, -0.352], -0.108, false);
  bun(m, [-0.085, 0.269, 0.339], -0.773, true);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      dot(
        m,
        CRUST,
        [
          side * (0.57 + i * 0.049),
          0.024,
          -side * (0.268 + 0.081 * Math.sin(i * 3.47)),
        ],
        0.041,
        0.025,
        i,
        0.023,
      );
    }
  }
};

const fishPie = (m: Mesh) => {
  const angle = 0.518;
  const f = frame([0, 0, 0], angle);

  skin(
    m,
    52,
    [
      [0, 0, CRUST],
      [0.82, 0, 0xad4617],
      [0.955, 0.073, CRUST],
      [0.994, 0.19, 0xcf5e1c],
      [1, 0.253, 0xf18422],
      [0.941, 0.328, HONEY],
      [0.811, 0.384, 0xffbb4a],
      [0.733, 0.376, HONEY],
      [0.654, 0.341, 0xb84d11],
      [0.625, 0.307, VANILLA],
      [0, 0.29, VANILLA],
    ],
    (a, t, h) => {
      const x = t * Math.sin(a);
      const y = h - 0.097 * x * x * t;

      return f(0.907 * x, y, t * 0.496 * Math.cos(a) * (1 - 0.462 * x * x));
    },
  );
  // Undulating pale bands run across one whole salmon fillet.
  const salmon = 0xf76030;

  skin(
    m,
    16,
    [
      [0, -0.423, salmon],
      [0.149, -0.316, salmon],
      [0.186, -0.234, salmon],
      [0.198, -0.181, VANILLA],
      [0.201, -0.16, VANILLA],
      [0.21, -0.135, salmon],
      [0.217, -0.04, salmon],
      [0.22, 0.014, VANILLA],
      [0.22, 0.034, VANILLA],
      [0.218, 0.059, salmon],
      [0.198, 0.138, salmon],
      [0.182, 0.192, VANILLA],
      [0.175, 0.212, VANILLA],
      [0.161, 0.235, salmon],
      [0.119, 0.32, salmon],
      [0, 0.401, salmon],
    ],
    (a, r, h) => {
      const z = r * Math.sin(a);

      return f(
        h + 0.39 * z + 0.285 * r * Math.cos(a),
        0.326 + 0.687 * r * Math.cos(a),
        z,
      );
    },
  );
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const d = 0.624 + i * 0.064;

      m.rod(
        CRUST,
        f(side * (d - 0.032), 0.367 - 0.079 * d * d, -0.071),
        f(side * (d + 0.034), 0.367 - 0.119 * d * d, 0.082),
        0.016,
      );
    }
    sprout(m, f(side * 0.311, 0.387, 0.086 * side), 0.521, -side * 0.203);
    dot(
      m,
      VANILLA,
      f(side * 0.273, 0.378, 0.359 * side),
      0.104,
      0.022,
      angle - side * 0.24,
      0.013,
    );
  }
};

export const specialties: Record<string, (m: Mesh) => void> = {
  blini,
  syrniki,
  charlotte,
  zapekanka,
  oladyi,
  pelmeni,
  patties,
  pirogi,
  vatrushka,
  bakedApple,
  krupenik,
  golubtsy,
  carrotCutlets,
  fishPie,
  meatballs,
};
