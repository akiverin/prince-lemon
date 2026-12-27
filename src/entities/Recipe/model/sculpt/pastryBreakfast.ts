import type { Mesh, Vec } from './mesh';
import {
  around,
  berry,
  CREAM,
  CRUST,
  dollop,
  dot,
  frame,
  HONEY,
  RED,
  skin,
  sprout,
  strawberry,
  VANILLA,
} from './pastrySurface';

const pancake = (
  m: Mesh,
  [x, y, z]: Vec,
  r: number,
  h: number,
  layer: number,
  exposed: boolean,
) => {
  const edge = exposed ? 0xf69320 : CRUST;
  const thin = h < 0.12;
  const shape = (a: number, t: number, v: number): Vec => {
    const d =
      r *
      t *
      (1 +
        0.022 * Math.sin(5 * a + layer) +
        0.014 * Math.cos(9 * a - layer * 1.8));

    return [
      x + d * Math.sin(a),
      y + h * v + d * 0.014 * Math.cos(4 * a + layer),
      z + d * Math.cos(a),
    ];
  };

  skin(
    m,
    thin ? 36 : 24,
    [
      [0, 0, CRUST],
      [0.92, 0, 0x872d16],
      [0.99, 0.23, thin ? 0x9f3516 : CRUST],
      [1, 0.47, thin ? 0xffba39 : 0xffce61],
      [0.97, 0.8, VANILLA],
      [0.88, 0.97, VANILLA],
      [0.81, 1.02, edge],
      [0.71, 1.035, 0xf39225],
      [0, 1.12, HONEY],
    ],
    shape,
  );
  if (!exposed) {
    return;
  }
  around(thin ? 26 : 9, (a, i) => {
    const t = 0.53 + 0.21 * Math.cos(3.35 * i);
    const p = shape(a, t, 1.128 - 0.115 * t);
    const s = (0.042 + 0.024 * (i % 3)) * r;

    dot(m, i % 4 === 0 ? CRUST : VANILLA, p, s, s * 0.62, a + i, 0.01);
  });
};

export const blini = (m: Mesh) => {
  for (let i = 0; i < 5; i++) {
    pancake(
      m,
      [Math.cos(i * 4.9) * 0.025, i * 0.101, -0.06 + Math.sin(i * 3.1) * 0.025],
      0.75,
      0.104,
      i,
      i === 4,
    );
  }
  dollop(m, [-0.068, 0.504, -0.052], 0.315);
  sprout(m, [-0.09, 0.711, -0.11], 1.22);
  strawberry(m, [0.015, 0.775, 0.049], 1.08);
  berry(m, [-0.304, 0.626, 0.132], 0.127);
  berry(m, [-0.122, 0.667, 0.227], 0.112);
  berry(m, [0.265, 0.634, 0.084], 0.133);
  strawberry(m, [0.332, 0.217, 0.634]);
  berry(m, [0.121, 0.111, 0.747], 0.107);
  berry(m, [0.493, 0.114, 0.519], 0.112);
};

export const syrniki = (m: Mesh) => {
  around(4, (a, i) => {
    const turn = a + 0.51;

    pancake(
      m,
      [0.47 * Math.sin(turn), 0, 0.47 * Math.cos(turn)],
      0.34,
      0.234,
      i,
      true,
    );
  });
  dollop(m, [-0.104, 0.198, -0.016], 0.31);
  sprout(m, [-0.075, 0.404, -0.097], 0.94);
  strawberry(m, [0.122, 0.373, 0.172]);
  berry(m, [-0.35, 0.352, -0.122], 0.12);
  berry(m, [-0.003, 0.327, 0.326], 0.107);
  berry(m, [0.537, 0.317, 0.011], 0.094);
};

const slice = (
  m: Mesh,
  center: Vec,
  r: number,
  angle: number,
  tilt: number,
) => {
  const f = frame(center, angle);
  const point = (x: number, y: number, z: number) =>
    f(
      r * x,
      r * (y * Math.cos(tilt) - z * Math.sin(tilt)),
      r * (z * Math.cos(tilt) + y * Math.sin(tilt)),
    );

  skin(
    m,
    24,
    [
      [0, -0.17, 0xb3161a],
      [0.89, -0.17, 0xaf1823],
      [1, -0.027, RED],
      [1, 0.109, RED],
      [0.919, 0.131, VANILLA],
      [0, 0.144, VANILLA],
    ],
    (a, w, h) => {
      const u = Math.sin(a);

      return point(
        u * w,
        h,
        w * (Math.cos(a) > 0 ? 0.64 * Math.cos(a) - 0.17 : -0.17),
      );
    },
  );
  m.ball(
    0x482c32,
    point(0.012, 0.153, 0.045),
    [r * 0.101, r * 0.031, r * 0.059],
    [tilt, angle, 0],
    8,
  );
};

export const oladyi = (m: Mesh) => {
  const stack = (x: number, z: number, count: number) => {
    for (let i = 0; i < count; i++) {
      pancake(
        m,
        [x + 0.019 * Math.cos(i * 2), i * 0.133, z + 0.022 * Math.sin(i * 2)],
        0.385,
        0.145,
        i,
        i === count - 1,
      );
    }
  };

  stack(-0.26, -0.357, 2);
  stack(-0.327, 0.318, 3);
  stack(0.365, -0.144, 2);
  slice(m, [0.233, 0.131, 0.568], 0.37, 0.16, 0.51);
  slice(m, [0.271, 0.263, 0.482], 0.361, -0.19, 0.47);
  sprout(m, [-0.24, 0.434, 0.09], 1.04, -0.3);
};

// The curved edge of the wedge follows the outside of the round cake.
const wedge = (a: number, t: number, h: number): Vec => {
  const sector = (a * 3) / (2 * Math.PI),
    k = sector % 1;
  const x =
    sector < 1
      ? 0.52 - 1.28 * k
      : sector < 2
        ? -0.76 + 0.99 * k
        : 0.23 + 0.29 * k + 0.164 * Math.sin(k * Math.PI);
  const z =
    sector < 1
      ? 0.355
      : sector < 2
        ? 0.355 - 0.969 * k
        : -0.614 + 0.969 * k - 0.058 * Math.sin(k * Math.PI);

  return [x * t, h, z * t];
};

export const charlotte = (m: Mesh) => {
  skin(
    m,
    36,
    [
      [0, 0, CRUST],
      [1, 0, 0xa4461b],
      [1, 0.066, CRUST],
      [0.991, 0.084, VANILLA],
      [0.992, 0.47, VANILLA],
      [1.016, 0.498, CRUST],
      [1.018, 0.545, 0xf39425],
      [0.918, 0.578, HONEY],
      [0, 0.62, HONEY],
    ],
    wedge,
    (layer, j, color) => {
      if (j <= 24 || (layer !== 3 && layer !== 4)) {
        return color;
      }

      return layer === 3 ? CRUST : HONEY;
    },
  );
  const apples = (p: Vec, angle: number, index: number) => {
    const f = frame(p, angle);
    const tilt = 0.14 * Math.cos(index * 4.6);

    m.ball(0xe97821, f(0, 0, 0), [0.116, 0.061, 0.012], [0, angle, tilt], 10);
    m.ball(
      0xffcd6b,
      f(0, 0.024, 0.009),
      [0.105, 0.041, 0.013],
      [0, angle, tilt],
      10,
    );
    m.ball(
      0xe98925,
      f(0.12, 0.112, 0),
      [0.031, 0.019, 0.02],
      [0, angle, 0.32],
      6,
    );
  };

  for (let i = 0; i < 4; i++) {
    const x = -0.574 + i * 0.301,
      y = 0.237 + 0.061 * Math.cos(i * 2.7);

    apples([x, y, 0.352], 0, i);
    apples([-0.62 + i * 0.229, y, 0.219 - i * 0.224], -2.37, i);
  }
  for (let i = 0; i < 3; i++) {
    slice(
      m,
      [-0.21 + i * 0.168, 0.622, 0.14 - i * 0.156],
      0.236 + i * 0.013,
      -0.67,
      0.17,
    );
  }
  sprout(m, [0.305, 0.671, -0.222], 0.88);
  slice(m, [0.216, 0.143, 0.57], 0.362, 0.04, 0.57);
  around(8, (a, i) => {
    const p = wedge(a * 0.53, 0.82, 0.59);

    dot(m, CREAM, p, 0.018, 0.032, a + i);
  });
  for (let i = 0; i < 4; i++) {
    dot(
      m,
      CRUST,
      [-0.55 + i * 0.086, 0.018, 0.466 + 0.074 * Math.sin(i * 5)],
      0.043,
      0.022,
      i,
      0.021,
    );
  }
};
