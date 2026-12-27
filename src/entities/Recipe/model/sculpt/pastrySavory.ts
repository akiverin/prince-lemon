import type { Mesh, Vec } from './mesh';
import {
  around,
  blob,
  CREAM,
  dollop,
  dot,
  frame,
  GREEN,
  LEAF,
  skin,
  sprout,
  VANILLA,
} from './pastrySurface';

const dill = (m: Mesh, p: Vec, yaw: number) => {
  const f = frame(p, yaw);

  m.rod(GREEN, p, f(0, 0.222, -0.21), 0.018);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const h = i * 0.049;

      m.rod(
        i ? LEAF : GREEN,
        f(0, h, -h),
        f(side * (0.127 - h * 0.45), h + 0.095, -h - 0.079),
        0.017,
      );
    }
  }
};

const dumpling = (m: Mesh, center: Vec, yaw: number) => {
  const f = frame(center, yaw);

  // Pinch the front seam and lift both ears toward the centre of the fold.
  skin(
    m,
    22,
    [
      [0, 0.001, 0xe89f42],
      [0.73, 0.005, 0xe89f42],
      [0.96, 0.059, 0xffc767],
      [1, 0.132, VANILLA],
      [0.93, 0.178, VANILLA],
      [0.77, 0.193, 0xfff3cf],
      [0.705, 0.164, 0xc17e34],
      [0.65, 0.169, 0xf5c77a],
      [0.55, 0.222, 0xfff6d5],
      [0, 0.248, CREAM],
    ],
    (a, r, h) => {
      const u = Math.sin(a),
        v = Math.cos(a);
      const pinched = v > 0 ? Math.pow(v, 6) * r : 0;

      return f(
        0.264 * r * u,
        h + r * (0.024 * Math.sin(3 * a) - 0.054 * v) - 0.031 * pinched,
        0.247 * r * v - 0.069 * pinched + 0.018 * Math.sin(4 * a) * r,
      );
    },
  );
  for (const side of [-1, 1]) {
    m.ball(
      VANILLA,
      f(side * 0.089, 0.122, 0.13),
      [0.095, 0.055, 0.05],
      [0, yaw - side * 0.32, 0],
      10,
    );
  }
};

export const pelmeni = (m: Mesh) => {
  around(7, (a, i) => {
    const radius = 0.56 + 0.019 * Math.cos(i * 2.7);
    const x = radius * Math.sin(a - 0.21),
      z = radius * Math.cos(a - 0.21);

    dumpling(m, [x, 0.005, z], 0.41 * Math.cos(i * 4.29) - 0.17);
    if (i % 2 !== 0) {
      sprout(m, [x, 0.222, z], 0.386, 0.41 * Math.cos(a));
    }
  });
  dumpling(m, [0.018, 0.034, 0.02], -0.54);
  dollop(m, [-0.072, 0.22, 0.006], 0.312);
  dill(m, [-0.004, 0.457, 0.087], -0.33);
};

const cutlets = (m: Mesh, carrot: boolean) => {
  const color = carrot ? 0xff8621 : 0xbe5626;
  const dark = carrot ? 0xd93e0d : 0x782d11;
  const layout = frame([0, 0.049, 0], carrot ? -0.937 : 0.513);

  for (const i of [-1, 0, 1]) {
    const yaw = (carrot ? -0.937 : 0.513) + 0.069 * i;
    const f = frame(
      layout(i === 0 ? 0.092 : -0.018, i === 0 ? 0.065 : 0, 0.408 * i),
      yaw,
    );

    skin(
      m,
      26,
      [
        [0, 0, dark],
        [0.7, 0, dark],
        [0.94, 0.054, dark],
        [1, 0.135, dark],
        [0.987, 0.162, color],
        [0.882, 0.247, color],
        [0.61, 0.297, color],
        [0, 0.327, color],
      ],
      (a, r, h) => {
        const thickness =
          r * (1 + 0.024 * Math.sin(6 * a + i) + 0.021 * Math.cos(11 * a + i));

        return f(
          0.526 * thickness * Math.sin(a),
          h,
          0.259 * thickness * Math.cos(a),
        );
      },
    );
    around(12, (a, j) => {
      const d = 0.47 + 0.28 * Math.sin(j * 3.956);

      dot(
        m,
        j % 4 === 0 ? (carrot ? VANILLA : 0xffae52) : dark,
        f(
          0.527 * d * Math.sin(a),
          0.326 - 0.091 * d * d,
          0.256 * d * Math.cos(a),
        ),
        0.016,
        0.043,
        a + i,
        0.017,
      );
    });
  }
};

export const patties = (m: Mesh) => {
  skin(
    m,
    56,
    [
      [0, 0.003, GREEN],
      [0.94, 0.027, GREEN],
      [1, 0.068, GREEN],
      [0.95, 0.091, LEAF],
      [0, 0.083, 0x68bb42],
    ],
    (a, r, h) => {
      const t =
        r * (0.755 + 0.046 * Math.sin(9 * a) + 0.038 * Math.cos(14 * a));

      return [
        t * Math.sin(a),
        h + r * 0.026 * Math.sin(9 * a),
        t * Math.cos(a),
      ];
    },
  );
  for (const i of [0, 1]) {
    const f = frame(
      [-0.681 + 0.123 * i, 0.123 + 0.038 * i, 0.119 + 0.223 * i],
      -0.27,
    );

    skin(
      m,
      18,
      [
        [0, 0, GREEN],
        [0.213, 0, GREEN],
        [0.215, 0.063, GREEN],
        [0.187, 0.076, 0x91cf52],
        [0, 0.076, 0xe1ef7a],
      ],
      (a, r, h) =>
        f(r * Math.sin(a), h + 0.29 * r * Math.sin(a), r * Math.cos(a)),
    );
    around(6, (a) => {
      const dx = 0.131 * Math.sin(a);

      dot(
        m,
        CREAM,
        f(dx, 0.078 + dx * 0.29, 0.131 * Math.cos(a)),
        0.012,
        0.03,
        a - 0.27,
      );
    });
  }
  cutlets(m, false);
  dill(m, [-0.247, 0.307, 0.277], 0.22);
  dill(m, [-0.247, 0.307, 0.277], -1.19);
};

export const carrotCutlets = (m: Mesh) => {
  blob(m, 0xffde8a, 0.044, 0.79);
  cutlets(m, true);
  dollop(m, [-0.21, 0.343, -0.021], 0.25);
  sprout(m, [-0.189, 0.536, 0.063], 0.754, -0.26);
};

const wrap = (m: Mesh, center: Vec, yaw: number) => {
  const f = frame(center, yaw);
  const dark = 0x5ca13f,
    pale = 0xb3df63;

  skin(
    m,
    16,
    [
      [0, -0.545, dark],
      [0.687, -0.548, dark],
      [0.975, -0.483, dark],
      [1, -0.372, pale],
      [0.965, -0.34, GREEN],
      [1.058, -0.325, 0xd4e982],
      [1.048, 0.218, pale],
      [1.035, 0.316, 0xcdea72],
      [0.994, 0.332, GREEN],
      [0.988, 0.36, pale],
      [0.934, 0.48, dark],
      [0.628, 0.533, dark],
      [0, 0.539, dark],
    ],
    (a, t, h) => {
      const dx = Math.cos(a) * 0.045 * Math.sin(h * 6) + 0.02 * Math.sin(2 * a);

      return f(
        h + dx * (1 - Math.pow(Math.abs(h) / 0.55, 3)),
        0.228 * t * Math.cos(a),
        0.233 * t * Math.sin(a),
      );
    },
  );
  // Raised midrib and branches follow the curvature of the rolled leaf.
  m.rod(0x519b45, f(-0.308, 0.229, 0), f(0.327, 0.23, 0.033), 0.017);
  for (const s of [-1, 1]) {
    for (const i of [-1, 0, 1]) {
      const x = 0.164 * i;

      m.rod(
        0x519b45,
        f(x, 0.236, 0.015),
        f(x + s * 0.11, 0.212, s * 0.125),
        0.014,
      );
    }
  }
};

export const golubtsy = (m: Mesh) => {
  blob(m, 0xf44e24, 0.058, 0.803);
  const f = frame([0, 0.285, 0], 0.469);

  for (const i of [-1, 0, 1]) {
    wrap(
      m,
      f(i === 0 ? 0.094 : -0.033, i === 0 ? 0.11 : 0, i * 0.447),
      0.463 - 0.113 * i,
    );
  }
  dollop(m, [-0.088, 0.57, 0.122], 0.263);
  dill(m, [-0.059, 0.767, 0.178], -0.315);
  for (const i of [-1, 1]) {
    sprout(m, f(i * 0.161, 0.224, i * 0.446), 0.371, 0.77 * i);
  }
};

export const meatballs = (m: Mesh) => {
  blob(m, 0xff6435, 0.038, 0.793);
  for (let i = 0; i < 5; i++) {
    const angle = i * Math.PI * 0.5 + 0.487;
    const f = frame(
      i === 4
        ? [0, 0.506, 0.033]
        : [0.439 * Math.sin(angle), 0.292, 0.439 * Math.cos(angle)],
      angle,
    );

    skin(
      m,
      24,
      [
        [0, -0.261, 0x8c3414],
        [0.188, -0.217, 0x9a3a13],
        [0.284, -0.088, 0xa84219],
        [0.301, 0.034, 0xc65422],
        [0.247, 0.183, 0xd56126],
        [0.14, 0.258, 0xd56126],
        [0, 0.274, 0xcd5423],
      ],
      (a, r, h) => {
        const t =
          r * (1 + 0.064 * Math.sin(7 * a + i) + 0.041 * Math.cos(11 * a - i));

        return f(
          t * Math.sin(a),
          h + (0.019 * Math.cos(4 * a - i) * r) / 0.3,
          t * Math.cos(a),
        );
      },
    );
    around(11, (a, j) => {
      const d = 0.25 + 0.627 * Math.abs(Math.sin(j * 2.33 + i));
      const h = 0.265 * Math.sqrt(1 - d * d);

      m.ball(
        VANILLA,
        f(0.294 * d * Math.sin(a), h, 0.294 * d * Math.cos(a)),
        [0.022, 0.034, 0.054],
        [Math.asin(d), angle + a + 0.52, 0],
        6,
      );
    });
    if (i < 4) {
      sprout(m, f(0.04, 0.18, 0.209), 0.48, -0.17);
    }
  }
  sprout(m, [0.018, 0.758, 0.074], 1.08, -0.13);
};
