import type { Mesh, Vec } from './mesh';

const TAU = 2 * Math.PI;

export const CREAM = 0xfffcf4;
export const VANILLA = 0xffebae;
export const CRUST = 0xd4671f;
export const HONEY = 0xffab29;
export const RED = 0xeb322b;
export const LEAF = 0x37a251;
export const GREEN = 0x10623e;

export const around = (count: number, draw: (a: number, i: number) => void) => {
  for (let i = 0; i < count; i++) {
    draw((i * TAU) / count, i);
  }
};

export const frame = ([x, y, z]: Vec, yaw: number) => {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);

  return (u: number, v: number, w: number): Vec => [
    x + u * c + w * s,
    y + v,
    z - u * s + w * c,
  ];
};

export type Slice = [radius: number, height: number, color: number];

const setNormal = (
  v: number[],
  p: number,
  left: number,
  right: number,
  lo: number,
  hi: number,
) => {
  const dx = v[right] - v[left],
    dy = v[right + 1] - v[left + 1],
    dz = v[right + 2] - v[left + 2];
  const ex = v[hi] - v[lo],
    ey = v[hi + 1] - v[lo + 1],
    ez = v[hi + 2] - v[lo + 2];
  const nx = dy * ez - dz * ey,
    ny = dz * ex - dx * ez,
    nz = dx * ey - dy * ex;
  const len = Math.sqrt(nx * nx + ny * ny + nz * nz);

  if (len > 1e-10) {
    v[p * 7 + 3] = nx / len;
    v[p * 7 + 4] = ny / len;
    v[p * 7 + 5] = nz / len;
  } else if (p * 7 === lo) {
    v[p * 7 + 4] = -1;
  }
};

const linkContour = (
  mesh: Mesh,
  rows: Slice[],
  i: number,
  first: number,
  steps: number,
) => {
  const row = first + i * steps;
  const hasLower = i > 0 && rows[i - 1][0] > 0;
  const hasUpper = i > 0 && rows[i][0] > 0;
  const previous = i > 0 ? -steps : 0;
  const following = i < rows.length - 1 ? steps : 0;

  for (let j = 0; j < steps; j++) {
    const p = row + j;
    const next = row + ((j + 1) % steps);
    const left = row + ((j + steps - 1) % steps);

    setNormal(
      mesh.coords,
      p,
      left * 7,
      next * 7,
      (p + previous) * 7,
      (p + following) * 7,
    );
    if (hasLower) {
      mesh.faces.push(p - steps, next - steps, p);
    }
    if (hasUpper) {
      mesh.faces.push(p, next - steps, next);
    }
  }
};

// Stacked contours can vary around the rim. Reuse the seam vertices and
// derive lighting normals from adjacent contours once, at model construction.
export const skin = (
  mesh: Mesh,
  steps: number,
  rows: Slice[],
  vertex: (a: number, r: number, h: number) => Vec,
  shade?: (layer: number, segment: number, color: number) => number,
) => {
  const v = mesh.coords,
    first = v.length / 7;

  for (const [layer, [r, h, color]] of rows.entries()) {
    for (let i = 0; i < steps; i++) {
      const [x, y, z] = vertex((TAU * i) / steps, r, h);

      v.push(x, y, z, 0, 1, 0, shade ? shade(layer, i, color) : color);
    }
  }
  for (let layer = 0; layer < rows.length; layer++) {
    linkContour(mesh, rows, layer, first, steps);
  }
};

export const dot = (
  m: Mesh,
  color: number,
  center: Vec,
  rx: number,
  rz: number,
  yaw: number,
  height = 0.009,
) => {
  m.ball(color, center, [rx, height, rz], [0, yaw, 0], 6);
};

export const blob = (m: Mesh, color: number, y: number, r: number) => {
  skin(
    m,
    36,
    [
      [0.9, y - 0.024, color],
      [1, y, color],
      [0.96, y + 0.014, color],
      [0, y + 0.024, color],
    ],
    (a, t, h) => {
      const radius =
        r * t * (1 + 0.043 * Math.sin(5 * a) + 0.027 * Math.cos(9 * a));

      return [radius * Math.sin(a), h, radius * Math.cos(a)];
    },
  );
};

export const sprout = (m: Mesh, [x, y, z]: Vec, size = 1, angle = 0) => {
  for (const sign of [-1, 1]) {
    const f = frame([x, y, z], angle - sign * 1.04);
    const leaf = (w: number, t: number, d: number) =>
      f(
        size * w,
        size * t * (sign < 0 ? 0.29 : 0.21) + size * d,
        -size * t * 0.28,
      );

    skin(
      m,
      8,
      [
        [0, 0, GREEN],
        [0.087, 0.26, GREEN],
        [0.102, 0.53, LEAF],
        [0.064, 0.8, LEAF],
        [0, 1, LEAF],
      ],
      (a, r, h) => leaf(r * Math.sin(a), h, r * 0.27 * Math.cos(a)),
    );
    m.rod(GREEN, leaf(0, 0.01, 0.006), leaf(0, 0.86, 0.033), 0.009 * size);
  }
};

export const dollop = (m: Mesh, [x, y, z]: Vec, size: number) => {
  skin(
    m,
    32,
    [
      [0, 0, CREAM],
      [0.88, 0, 0xaecaf3],
      [1, 0.22, CREAM],
      [0.94, 0.37, CREAM],
      [0.72, 0.47, 0xc0dcff],
      [0.78, 0.6, CREAM],
      [0.65, 0.78, CREAM],
      [0.28, 0.94, CREAM],
      [0.17, 1.08, CREAM],
      [0, 1.21, CREAM],
    ],
    (a, r, h) => {
      const radius = r * (1 + 0.081 * Math.sin(5 * a - 4.8 * h)) * size;

      return [
        x + radius * Math.sin(a) + size * 0.22 * h * h,
        y + size * h * 0.79 + radius * 0.075 * Math.cos(a - 4 * h),
        z + radius * Math.cos(a) - size * 0.08 * h,
      ];
    },
  );
};

export const berry = (m: Mesh, [x, y, z]: Vec, r: number, red = false) => {
  const color = red ? 0xc41647 : 0x3c51be,
    dark = red ? 0x750531 : 0x101b5b;

  skin(
    m,
    12,
    [
      [0, -1, dark],
      [0.7, -0.76, dark],
      [1, 0, color],
      [0.87, 0.55, color],
      [0.54, 0.81, color],
      [0.32, 0.86, dark],
      [0, 0.78, dark],
    ],
    (a, t, h) => {
      const w = t * Math.sin(a),
        d = t * Math.cos(a);

      return [
        x + r * w,
        y + r * (h * 0.8 - d * 0.6),
        z + r * (h * 0.6 + d * 0.8),
      ];
    },
  );
  m.ball(
    red ? 0xffb5c5 : 0xb4dcff,
    [x - r * 0.55, y + r * 0.71, z + r * 0.31],
    [r * 0.24, r * 0.1, r * 0.145],
    [-0.25, 0, 0.47],
    8,
  );
};

export const strawberry = (m: Mesh, [x, y, z]: Vec, s = 1) => {
  const f = (u: number, v: number, w: number): Vec => [
    x + s * (u + 0.19 * v),
    y + s * v,
    z + s * (w - 0.2 * v),
  ];

  skin(
    m,
    16,
    [
      [0, -0.18, 0xa91a22],
      [0.061, -0.153, 0xc91824],
      [0.14, -0.045, RED],
      [0.17, 0.058, RED],
      [0.13, 0.14, RED],
      [0.09, 0.15, RED],
      [0, 0.131, RED],
    ],
    (a, r, h) => f(r * Math.sin(a), h, r * Math.cos(a)),
  );
  around(5, (a) => {
    m.ball(
      LEAF,
      f(0.062 * Math.sin(a), 0.141, 0.062 * Math.cos(a)),
      [0.04 * s, 0.02 * s, 0.091 * s],
      [0.25, a, 0],
      8,
    );
  });
  around(9, (a, i) => {
    const h = i % 2 ? 0.086 : 0.018;

    m.ball(
      0xffdf62,
      f(0.158 * Math.sin(a), h, 0.158 * Math.cos(a)),
      [0.012 * s, 0.022 * s, 0.012 * s],
      [0, a, 0.35],
      6,
    );
    if (i % 2 === 0) {
      m.ball(
        0xffdf62,
        f(0.121 * Math.sin(a), -0.073, 0.121 * Math.cos(a)),
        [0.012 * s, 0.02 * s, 0.012 * s],
        undefined,
        6,
      );
    }
  });
};
