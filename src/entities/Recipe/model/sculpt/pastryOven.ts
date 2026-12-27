import type { Mesh } from './mesh';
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

const JAM = 0xdd243b;

const grainsOnEdge = (
  m: Mesh,
  point: ReturnType<typeof frame>,
  width: number,
  depth: number,
  pale: boolean,
) => {
  const grains = pale ? 9 : 22;
  const r = pale ? 0.033 : 0.048;
  const angle = pale ? -0.78 : 0.29;
  const shade = (i: number) =>
    pale ? 0xdb8b21 : i % 3 === 0 ? 0xffdf7c : 0x9d391c;

  for (const side of [-1, 1]) {
    for (let i = 0; i < grains; i++) {
      const x = 0.81 * Math.sin(i * 2.365);
      const y = 0.272 + 0.125 * Math.sin(i * 7.57);

      m.ball(
        shade(i),
        point(x * width, y, side * depth * 0.98),
        [r, 0.022, 0.023],
        [0, angle, 0.4 * i],
        6,
      );
      if (i % 4 !== 0) {
        m.ball(
          shade(i),
          point(side * width * 0.977, y, x * depth),
          [0.019, 0.024, r],
          [i * 0.65, angle, 0],
          6,
        );
      }
    }
  }
};

const casserole = (m: Mesh, pale: boolean) => {
  const center = pale ? 0xffde85 : 0xe9a456;
  const point = frame([0, 0, 0], pale ? -0.78 : 0.29);
  const width = pale ? 0.547 : 0.618,
    depth = pale ? 0.447 : 0.33;
  const edge = (angle: number) =>
    Math.sign(Math.sin(angle)) * Math.pow(Math.abs(Math.sin(angle)), 0.17);

  skin(
    m,
    36,
    [
      [0, 0, CRUST],
      [1, 0.002, 0xb34615],
      [1, 0.076, CRUST],
      [0.98, 0.089, center],
      [1, 0.455, center],
      [1.016, 0.479, CRUST],
      [1.01, 0.57, HONEY],
      [0.97, 0.59, pale ? 0xffc550 : HONEY],
      [0, 0.6, pale ? 0xffc550 : HONEY],
    ],
    (a, t, h) =>
      point(width * t * edge(a), h, depth * t * edge(a + Math.PI / 2)),
  );
  grainsOnEdge(m, point, width, depth, pale);

  return point;
};

export const zapekanka = (m: Mesh) => {
  const f = casserole(m, true);

  // The compote folds over the front edge with lobes of different lengths.
  skin(
    m,
    40,
    [
      [0, 0.589, JAM],
      [0.89, 0.584, JAM],
      [1, 0.603, 0xa72328],
      [0.98, 0.633, JAM],
      [0.74, 0.65, 0xee2a3d],
      [0, 0.667, JAM],
    ],
    (a, t, h) => {
      const d = t * (1 + 0.047 * Math.sin(5 * a) + 0.027 * Math.cos(a * 7));

      return f(d * 0.406 * Math.sin(a), h, d * 0.381 * Math.cos(a) + 0.11);
    },
  );
  for (const side of [-1, 1]) {
    const y = side === 1 ? 0.227 : 0.297;

    skin(
      m,
      12,
      [
        [0, y, JAM],
        [0.052, y + 0.022, 0xd51a30],
        [0.056, y + 0.078, JAM],
        [0.047, 0.475, JAM],
        [0.093, 0.568, JAM],
        [0.102, 0.604, JAM],
        [0.077, 0.63, 0xee2a3d],
        [0, 0.645, 0xee2a3d],
      ],
      (a, r, h) => {
        const w = Math.min(1, Math.max(0, (h - 0.51) * 8));

        return f(
          0.139 * side + r * Math.sin(a),
          h,
          0.448 - 0.102 * w + r * (0.61 + 0.84 * w) * Math.cos(a),
        );
      },
    );
    m.ball(
      0xff9785,
      f(0.138 * side - 0.022, y + 0.059, 0.481),
      [0.012, 0.03, 0.008],
      [0, -0.78, 0],
      6,
    );
  }
  strawberry(m, f(0, 0.788, -0.018), 1.1);
  berry(m, f(-0.234, 0.756, 0.103), 0.13);
  berry(m, f(0.256, 0.75, 0.097), 0.118);
  sprout(m, f(-0.06, 0.821, -0.14), 0.81);
};

export const krupenik = (m: Mesh) => {
  const f = casserole(m, false);

  around(14, (a, i) => {
    dot(
      m,
      i % 3 === 0 ? VANILLA : CRUST,
      f(0.51 * Math.sin(a), 0.592, 0.241 * Math.cos(a)),
      0.03,
      0.053,
      i * 0.75,
    );
  });
  dollop(m, f(0.141, 0.592, -0.018), 0.266);
  m.box(
    0xffd12a,
    f(-0.192, 0.643, 0.117),
    [0.128, 0.054, 0.107],
    [0, 0.054, 0],
    0.46,
  );
  dot(m, VANILLA, f(-0.237, 0.695, 0.05), 0.058, 0.009, 1.66);
};

export const vatrushka = (m: Mesh) => {
  skin(
    m,
    52,
    [
      [0, 0, CRUST],
      [0.65, 0, 0x923715],
      [0.772, 0.086, CRUST],
      [0.798, 0.179, 0xe47519],
      [0.802, 0.238, HONEY],
      [0.75, 0.338, 0xffac3c],
      [0.682, 0.393, HONEY],
      [0.611, 0.411, 0xffb92f],
      [0.545, 0.389, HONEY],
      [0.491, 0.311, CRUST],
      [0.487, 0.303, 0xd77725],
      [0.456, 0.321, VANILLA],
      [0.382, 0.339, VANILLA],
      [0, 0.358, 0xfff1bc],
    ],
    (a, d, h) => {
      const t = d * (1 + 0.013 * Math.sin(8 * a) + 0.006 * Math.cos(13 * a));

      return [
        t * Math.sin(a),
        h + t * 0.018 * Math.cos(5 * a),
        t * Math.cos(a),
      ];
    },
  );
  around(12, (a, i) => {
    const r = 0.652;

    dot(
      m,
      i === 9 ? VANILLA : CRUST,
      [r * Math.sin(a), 0.41 + 0.01 * Math.cos(5 * a), r * Math.cos(a)],
      0.022,
      0.069,
      a + 1.24,
      0.013,
    );
    const t = 0.374 + 0.019 * Math.cos(i * 2.3);

    dot(
      m,
      i % 3 ? 0xe7a344 : CREAM,
      [t * Math.sin(a), 0.34 + 0.006 * Math.cos(5 * a), t * Math.cos(a)],
      0.019,
      0.056,
      a + i,
      0.013,
    );
  });
  berry(m, [0.005, 0.452, 0.122], 0.12, true);
  berry(m, [0.15, 0.458, -0.06], 0.113, true);
  berry(m, [-0.097, 0.457, -0.097], 0.119, true);
  sprout(m, [0, 0.512, -0.021], 1.14);
};

export const bakedApple = (m: Mesh) => {
  skin(
    m,
    48,
    [
      [0, 0.088, 0xb42114],
      [0.234, 0.036, 0xaa2015],
      [0.381, 0.034, 0xc41c0e],
      [0.54, 0.172, 0xd92615],
      [0.653, 0.433, RED],
      [0.663, 0.6, 0xff4324],
      [0.598, 0.787, 0xff3926],
      [0.51, 0.854, 0xff691d],
      [0.426, 0.846, HONEY],
      [0.381, 0.778, HONEY],
      [0, 0.768, HONEY],
    ],
    (a, d, h) => {
      const t = d * (1 + 0.047 * Math.cos(5 * a) + 0.013 * Math.sin(3 * a));

      return [
        t * Math.sin(a),
        h -
          0.043 * Math.cos(5 * a) * (h < 0.25 ? d / 0.53 : 0) +
          0.017 * d * Math.sin(5 * a),
        t * Math.cos(a),
      ];
    },
  );
  dollop(m, [0.005, 0.781, 0], 0.385);
  berry(m, [-0.177, 0.971, 0.239], 0.123, true);
  berry(m, [0.091, 0.988, 0.217], 0.13, true);
  sprout(m, [-0.051, 1.057, 0.115], 1.19);
};
