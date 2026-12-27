import type { Mesh, Vec } from './mesh';
import { milk } from './plates';

const PI = Math.PI;
const ORIGIN: Vec = [0, 0, 0];
const POINT_SIZE = 7;
const MINT = 0x199255;

// Tilt a complete slice around its own axis, keeping seeds, peel and cut face together.
const pose = (m: Mesh, p: Vec, tilt: number, yaw: number, draw: () => void) => {
  const data = m.coords,
    first = data.length,
    s = Math.sin(tilt),
    c = Math.cos(tilt),
    u = Math.sin(yaw),
    v = Math.cos(yaw);

  draw();
  for (let i = first; i < data.length; i += POINT_SIZE) {
    for (let k = i; k <= i + 3; k += 3) {
      const x = data[k],
        y = data[k + 1],
        z = data[k + 2],
        d = y * s + z * c;

      data[k] = x * v + d * u;
      data[k + 1] = y * c - z * s;
      data[k + 2] = d * v - x * u;
    }
    data[i] += p[0];
    data[i + 1] += p[1];
    data[i + 2] += p[2];
  }
};

// Six-sided, tapered sweep. The thin ribbons keep a silhouette from the side.
export const curl = (
  m: Mesh,
  color: number,
  n: number,
  point: (t: number) => Vec,
  width: number,
  height = width,
  pointed = false,
) => {
  let prev = point(0),
    current = prev;

  for (let i = 0; i <= n; i++) {
    const t = i / n,
      [x, y, z] = current,
      next = i < n ? point((i + 1) / n) : current;
    const dx = next[0] - prev[0],
      dy = next[1] - prev[1],
      dz = next[2] - prev[2];
    const l = Math.hypot(dx, dz) || 1,
      f = Math.hypot(l, dy);
    const scale = pointed
      ? Math.sin(PI * t) ** 0.78
      : Math.min(1, Math.sqrt(Math.min(t, 1 - t) * n * 1.6));
    const row = m.coords.length / POINT_SIZE;

    const vx = -dz / l,
      vz = dx / l,
      ux = (-dx * dy) / (l * f),
      uy = l / f,
      uz = (-dz * dy) / (l * f);

    for (let j = 0; j < 6; j++) {
      const a = (PI * j) / 3,
        sn = Math.sin(a),
        cs = Math.cos(a);
      const h = cs * height * scale,
        w = sn * width * scale;
      const weight = 1 / Math.hypot(cs * width, sn * height);
      const along = cs * width * weight,
        across = sn * height * weight;

      m.coords.push(
        x + vx * w + ux * h,
        y + uy * h,
        z + vz * w + uz * h,
        vx * across + ux * along,
        uy * along,
        vz * across + uz * along,
        color,
      );
      if (i) {
        const index = row + j,
          right = row + ((j + 1) % 6);

        m.faces.push(index - 6, index, right, right, right - 6, index - 6);
      }
    }
    prev = current;
    current = next;
  }
};

export const roundSlice = (
  m: Mesh,
  p: Vec,
  tomato: boolean,
  r = 0.235,
  tilt = 0.34,
  yaw = 0,
) => {
  pose(m, p, tilt, yaw, () => {
    const edge = tomato ? 0xce251a : 0x237742;
    const h = r * 0.23;

    m.lathe(
      edge,
      ORIGIN,
      [
        [0, -h],
        [r * 0.89, -h],
        [r, -h * 0.6],
        [r, h * 0.7],
        [r * 0.97, h],
        [r * 0.91, h],
      ],
      undefined,
      18,
    );
    m.lathe(
      tomato ? 0xff5425 : 0x9aca4b,
      ORIGIN,
      [
        [r * 0.94, h],
        [r * 0.89, h * 1.13],
        [r * 0.72, h * 1.13],
      ],
      undefined,
      18,
    );
    m.lathe(
      tomato ? 0xe42f15 : 0xf1ff9f,
      ORIGIN,
      [
        [r * 0.75, h * 1.1],
        [r * 0.68, h * 1.16],
        [0, h * 1.16],
      ],
      undefined,
      18,
    );
    for (let i = 0; i < 3; i++) {
      const a = (2 * PI * i) / 3 + 0.29;
      const radial = (angle: number, dist: number): Vec => [
        Math.sin(angle) * r * dist,
        h * 1.17,
        Math.cos(angle) * r * dist,
      ];

      if (tomato) {
        m.ball(
          0xff9063,
          radial(a, 0.32),
          [r * 0.105, r * 0.043, r * 0.43],
          [0, a, 0],
          8,
        );
        for (const b of [a + 0.72, a + 1.35]) {
          m.ball(
            0xffdf8d,
            radial(b, 0.48),
            [r * 0.065, r * 0.038, r * 0.145],
            [0, b, 0],
            6,
          );
        }
      } else {
        m.ball(
          0x79b833,
          radial(a, 0.356),
          [r * 0.085, r * 0.049, r * 0.194],
          [0, a, 0],
          8,
        );
      }
    }
  });
};

export const leaves = (m: Mesh, [x, y, z]: Vec, scale = 1, yaw = 0) => {
  m.ball(0x23623a, [x, y - 0.054, z], [0.026, 0.091, 0.022], undefined, 8);
  for (const d of [-1, 1]) {
    const a = yaw + d * 1.79;
    const path = (t: number): Vec => [
      x + Math.sin(a) * t * 0.48 * scale,
      y + (0.28 * t + 0.093 * Math.sin(PI * t)) * scale,
      z + Math.cos(a) * t * 0.48 * scale,
    ];

    curl(
      m,
      d === -1 ? MINT : 0x3eaf54,
      10,
      path,
      0.146 * scale,
      0.048 * scale,
      true,
    );
    curl(
      m,
      0x125440,
      7,
      (t) => {
        const u = t * 0.88,
          [px, py, pz] = path(u);

        return [px, py + scale * (0.052 * Math.sin(PI * u) ** 0.77), pz];
      },
      0.012 * scale,
    );
    const aSide = (u: number): Vec => {
      const [px, py, pz] = path(0.33 + 0.17 * u);

      return [
        px + 0.112 * u * Math.cos(a) * scale,
        py + (0.05 - 0.03 * u) * scale,
        pz - 0.112 * u * Math.sin(a) * scale,
      ];
    };

    curl(m, 0x23623a, 5, aSide, 0.009 * scale);
  }
};

export const dressing = (m: Mesh, p: Vec, r = 0.31) => {
  const [x, y, z] = p;

  m.ball(0xd0e3ff, p, [r * 1.06, 0.08, r * 1.03], undefined, 20);
  m.ball(milk, [x, y + 0.033, z], [r, 0.12, r], undefined, 20);
  curl(
    m,
    milk,
    31,
    (t) => {
      const a = t * 3.47 * PI,
        k = r * (0.86 - 0.853 * t);

      return [x + k * Math.sin(a), y + 0.081 + t * 0.094, z + k * Math.cos(a)];
    },
    0.067,
    0.044,
  );
  curl(
    m,
    0xb7d2f3,
    17,
    (t) => {
      const a = 1.33 + t * 4.283,
        k = r * (0.819 - 0.52 * t);

      return [x + k * Math.sin(a), y + 0.128 + t * 0.051, z + k * Math.cos(a)];
    },
    0.019,
    0.011,
    true,
  );
};

export const herb = (m: Mesh, [x, y, z]: Vec, yaw = 0, scale = 1) => {
  const stem = (t: number, side = 0): Vec => [
    x + scale * (Math.sin(yaw) * t * 0.145 + Math.cos(yaw) * side),
    y + t * scale * 0.41,
    z + scale * (Math.cos(yaw) * t * 0.145 - Math.sin(yaw) * side),
  ];

  m.rod(0x286438, stem(-0.213), stem(0.918), 0.026 * scale + 0.003);
  for (let i = 0; i < 3; i++) {
    for (const d of [-1, 1]) {
      curl(
        m,
        i === 1 ? 0x277736 : 0x489e42,
        5,
        (t) =>
          stem(
            0.19 + 0.217 * i + t * (0.35 + d * 0.044),
            (0.251 + d * 0.027 - 0.056 * i) * d * Math.sin(1.35 * t),
          ),
        0.048 * scale,
        0.032 * scale,
        true,
      );
    }
  }
};

export const cap = (m: Mesh, p: Vec, tilt: number, yaw: number, scale = 1) => {
  pose(m, p, tilt, yaw, () => {
    const lathe = (color: number, profile: [number, number][]) =>
      m.lathe(
        color,
        ORIGIN,
        profile.map(([r, y]) => [r * scale, y * scale]),
        undefined,
        14,
      );

    lathe(0xffdda0, [
      [0, -0.08],
      [0.096, -0.068],
      [0.108, 0.04],
      [0.073, 0.164],
      [0.091, 0.254],
      [0, 0.24],
    ]);
    lathe(0x7d3517, [
      [0, 0.247],
      [0.16, 0.242],
      [0.264, 0.206],
      [0.263, 0.25],
      [0, 0.25],
    ]);
    lathe(0xb5521d, [
      [0.237, 0.205],
      [0.279, 0.231],
      [0.277, 0.241],
      [0.22, 0.341],
      [0.126, 0.396],
      [0, 0.414],
    ]);
    curl(
      m,
      0xffbc73,
      7,
      (t) => {
        const a = 1.54 + t * 1.351;

        return [
          Math.cos(a) * 0.167 * scale,
          0.378 * scale,
          Math.sin(a) * 0.167 * scale,
        ];
      },
      0.022 * scale,
      0.021 * scale,
      true,
    );
  });
};

export const salmon = (m: Mesh, p: Vec) => {
  pose(m, p, 0.18, 0.52, () => {
    m.ball(0x334775, ORIGIN, [0.403, 0.141, 0.233], undefined, 20);
    m.ball(0xff7546, [0, 0.081, 0], [0.407, 0.174, 0.241], undefined, 20);
    for (const x of [-0.57, -0.03, 0.49]) {
      curl(
        m,
        0xfff3bf,
        12,
        (t) => {
          const a = (t - 0.5) * 3.11,
            k = x - 0.131 * Math.cos(a),
            r = Math.sqrt(1 - k * k);

          return [
            k * 0.407,
            0.081 + 0.172 * r * Math.cos(a),
            0.24 * r * Math.sin(a),
          ];
        },
        0.033,
      );
    }
  });
};

export const lemonRound = (m: Mesh, p: Vec, yaw: number) => {
  pose(m, p, 1.18, yaw, () => {
    m.lathe(
      0xffbf16,
      ORIGIN,
      [
        [0, -0.055],
        [0.326, -0.055],
        [0.342, -0.04],
        [0.342, 0.04],
        [0.326, 0.055],
        [0, 0.055],
      ],
      undefined,
      24,
    );
    for (const side of [-1, 1]) {
      const y = side * 0.056;

      m.lathe(
        0xfff6cf,
        ORIGIN,
        [
          [0.307, y],
          [0.276, y + side * 0.003],
          [0.001, y + side * 0.003],
        ],
        undefined,
        24,
      );
      m.lathe(
        0xffbd11,
        ORIGIN,
        [
          [0.27, y + side * 0.005],
          [0, y + side * 0.005],
        ],
        undefined,
        24,
      );
      for (let i = 0; i < 4; i++) {
        m.ball(
          0xfff7ce,
          [0, y + side * 0.005, 0],
          [0.018, 0.009, 0.29],
          [0, (PI * i) / 4, 0],
          8,
        );
      }
      for (const angle of [0.42, 4.26]) {
        m.ball(
          milk,
          [0.188 * Math.sin(angle), y + side * 0.006, 0.188 * Math.cos(angle)],
          [0.012, 0.013, 0.046],
          [0, angle, 0],
          7,
        );
      }
      m.ball(
        milk,
        [0, y + side * 0.006, 0],
        [0.043, 0.014, 0.043],
        undefined,
        8,
      );
    }
  });
};

const semicircle = (
  m: Mesh,
  color: number,
  span: number,
  depth: number,
  normal: number,
) => {
  const center = m.coords.length / POINT_SIZE;

  m.coords.push(0, depth, 0, 0, normal, 0, color);
  for (let i = 0; i <= 14; i++) {
    const a = (i * PI) / 14,
      k = center + i;

    m.coords.push(
      span * Math.cos(a),
      depth,
      span * Math.sin(a),
      0,
      normal,
      0,
      color,
    );
    if (i) {
      m.faces.push(center, k, k + 1);
    }
  }
};

const wedgeCut = (m: Mesh, r: number, h: number, color: number) => {
  const cut = m.coords.length / POINT_SIZE;

  for (const x of [-r, r]) {
    for (const y of [-h, h]) {
      m.coords.push(x, y, 0, 0, 0, -1, color);
    }
  }
  m.faces.push(cut, cut + 1, cut + 2, cut + 1, cut + 2, cut + 3);
};

// A half-moon has its own vertical cut and a curved strip of skin.
export const wedge = (
  m: Mesh,
  p: Vec,
  tomato: boolean,
  r: number,
  tilt: number,
  yaw: number,
) => {
  pose(m, p, tilt, yaw, () => {
    const edge = tomato ? 0xdf2411 : 0x287732,
      face = tomato ? 0xff5426 : 0xefff98;
    const h = r * 0.276;
    const offset = m.coords.length / POINT_SIZE;

    for (let i = 0; i <= 14; i++) {
      const a = (i * PI) / 14,
        x = Math.cos(a),
        z = Math.sin(a),
        k = offset + i * 2;

      for (const side of [-1, 1]) {
        m.coords.push(r * x, side * h, r * z, x, side * 0.124, z, edge);
      }
      if (i) {
        m.faces.push(k - 2, k - 1, k, k - 1, k, k + 1);
      }
    }
    for (const side of [-1, 1]) {
      semicircle(m, edge, r, h * side, side);
      semicircle(m, face, r * 0.854, (h + 0.004) * side, side);
      for (const a of [0.56, 1.57, 2.58]) {
        m.ball(
          tomato ? 0xffde85 : 0x7fbb3c,
          [
            r * Math.sin(a - PI / 2) * 0.521,
            (h + 0.006) * side,
            r * Math.sin(a) * 0.521,
          ],
          [0.018, 0.01, 0.046],
          [0, a - PI / 2, 0],
          7,
        );
      }
    }
    wedgeCut(m, r, h, tomato ? 0xffaa74 : 0xe8fe93);
  });
};
