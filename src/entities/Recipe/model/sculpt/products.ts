import type { ProductId } from '../types';

import type { Mesh, Vec } from './mesh';

const WHITE = 0xfffef7;
const IVORY = 0xfff5ca;
const BLUE = 0x2555d7;
const NAVY = 0x112b54;
const GREEN = 0x46b964;
const DARK_GREEN = 0x147849;
const RED = 0xf44738;
const YELLOW = 0xffcc21;
const TAU = 2 * Math.PI;
const ZERO: Vec = [0, 0, 0];
const { sin, cos, sqrt } = Math;

// Transform one assembled part with all its surface details and normals.
const place = (m: Mesh, at: Vec, [x, y, z]: Vec, draw: () => void) => {
  const v = m.coords;
  const start = v.length;
  const a = cos(x),
    b = sin(x),
    c = cos(y),
    d = sin(y),
    e = cos(z),
    f = sin(z);

  draw();
  for (let i = start; i < v.length; i += 7) {
    for (let j = i; j <= i + 3; j += 3) {
      const up = a * v[j + 1] - b * v[j + 2],
        depth = b * v[j + 1] + a * v[j + 2],
        right = c * v[j] + d * depth;

      v[j + 2] = c * depth - d * v[j];
      v[j] = e * right - f * up;
      v[j + 1] = f * right + e * up;
    }
    v[i] += at[0];
    v[i + 1] += at[1];
    v[i + 2] += at[2];
  }
};

const circle = (
  count: number,
  draw: (angle: number, index: number) => void,
) => {
  for (let i = 0; i < count; i++) {
    draw((i * TAU) / count, i);
  }
};

const leaf = (
  m: Mesh,
  at: Vec,
  turn: Vec,
  length: number,
  width: number,
  color = GREEN,
  vein = DARK_GREEN,
  branches = false,
) => {
  place(m, at, turn, () => {
    const start = m.coords.length;

    m.lathe(
      color,
      ZERO,
      [
        [0, 0],
        [width * 0.68, length * 0.2],
        [width, length * 0.47],
        [width * 0.86, length * 0.69],
        [width * 0.45, length * 0.87],
        [0, length],
      ],
      ZERO,
      12,
    );
    for (let i = start; i < m.coords.length; i += 7) {
      const v = m.coords;
      const k = 1 / Math.hypot(v[i + 3], v[i + 4], v[i + 5] * 4);

      v[i + 2] *= 0.25;
      v[i + 3] *= k;
      v[i + 4] *= k;
      v[i + 5] *= k * 4;
    }
    m.rod(vein, [0, 0, 0], [0, length * 0.52, width * 0.255], width * 0.072);
    m.rod(
      vein,
      [0, length * 0.5, width * 0.255],
      [0, length * 0.9, width * 0.09],
      width * 0.065,
    );
    if (branches) {
      for (const side of [-1, 1]) {
        m.rod(
          vein,
          [0, length * 0.33, width * 0.214],
          [width * 0.73 * side, length * 0.52, width * 0.17],
          width * 0.058,
        );
        m.rod(
          vein,
          [0, length * 0.56, width * 0.236],
          [width * 0.57 * side, length * 0.71, width * 0.14],
          width * 0.058,
        );
      }
    }
  });
};

const rosette = (m: Mesh, at: Vec, radius: number) => {
  circle(6, (a, i) => {
    place(m, at, [0, a, 0], () => {
      m.ball(
        i % 2 ? GREEN : 0x22934d,
        [0, 0, radius * 0.43],
        [radius * 0.22, radius * 0.084, radius * 0.53],
        [i % 2 ? -0.26 : 0.08, 0, 0],
        12,
      );
    });
  });
  m.rod(
    DARK_GREEN,
    at,
    [at[0] - 0.192 * radius, at[1] + radius * 0.396, at[2] - 0.104 * radius],
    radius * 0.094,
  );
};

const bowl = (m: Mesh, curd: boolean) => {
  m.lathe(BLUE, ZERO, [
    [0, -0.84],
    [0.39, -0.84],
    [0.42, -0.79],
    [0.42, -0.7],
    [0.64, -0.61],
    [0.85, -0.42],
    [0.98, -0.17],
    [1, 0.04],
    [0.96, 0.1],
    [0, 0.1],
  ]);
  m.ring(0x19299d, [0, -0.75, 0], 0.39, 0.036);
  m.ring(WHITE, [0, 0.045, 0], 0.983, 0.043);
  if (curd) {
    m.lathe(WHITE, ZERO, [
      [0.974, -0.21],
      [1.01, -0.04],
      [1.01, 0.04],
    ]);
    circle(12, (a) => {
      const p: Vec = [sin(a) * 0.97, -0.201, cos(a) * 0.97];

      for (const side of [-1, 1]) {
        m.rod(
          BLUE,
          p,
          [sin(a + side * 0.26) * 1.004, 0.03, cos(a + side * 0.26) * 1.004],
          0.029,
        );
      }
      if (cos(6 * a) > 0.1) {
        m.rod(
          YELLOW,
          [sin(a) * 0.78, -0.51, cos(a) * 0.78],
          [sin(a) * 0.96, -0.26, cos(a) * 0.96],
          0.038,
        );
        m.rod(
          YELLOW,
          [sin(a - 0.13) * 0.893, -0.37, cos(a - 0.13) * 0.893],
          [sin(a + 0.13) * 0.893, -0.37, cos(a + 0.13) * 0.893],
          0.037,
        );
      }
    });
  } else {
    m.ring(WHITE, [0, -0.19, 0], 0.962, 0.025);
    circle(10, (a) => {
      m.rod(
        WHITE,
        [sin(a) * 0.76, -0.51, cos(a) * 0.76],
        [sin(a) * 0.89, -0.36, cos(a) * 0.89],
        0.03,
      );
    });
  }
  m.ball(WHITE, [0, 0, 0], [0.958, 0.61, 0.958], ZERO, 24);
  // A rounded heap, with separate grain silhouettes at its edge.
  const count = curd ? 59 : 82;

  for (let i = 0; i < count; i++) {
    const a = i * 2.39996,
      r = 0.846 * sqrt(i / count);
    const h = 0.617 * sqrt(1 - (r * r) / 0.92);
    const size = 1 + 0.17 * sin(22 * i);
    const hue = i % 5 === 0 ? 0xd4e5fb : WHITE;
    const radii: Vec = curd
      ? [0.14 * size, 0.104 * size, 0.132 * size]
      : [0.065, 0.055, 0.155 * size];

    place(m, [r * sin(a), h, r * cos(a)], [r * 0.81, a, 0], () => {
      m.ball(hue, ZERO, radii, [0, 0.92 * sin(i * 3), 0], 8);
    });
  }
};

const peas = (m: Mesh) => {
  const pile: Vec[] = [
    [-0.75, -0.17, -0.2],
    [-0.28, -0.17, -0.44],
    [0.32, -0.17, -0.43],
    [0.678, -0.17, -0.019],
    [0.35, -0.17, 0.42],
    [-0.27, -0.17, 0.59],
    [-0.72, -0.17, 0.27],
    [-0.41, 0.31, -0.1],
    [0.23, 0.31, -0.17],
    [-0.04, 0.3, 0.31],
    [0.153, 0.724, 0.083],
  ];

  pile.forEach((at, i) => {
    place(m, at, [0.32 * sin(i), i * 0.87, -0.88 + 0.48 * cos(i)], () => {
      m.lathe(
        i % 3 ? 0xffc45e : 0xfab04e,
        ZERO,
        [
          [0, -0.28],
          [0.17, -0.25],
          [0.27, -0.13],
          [0.298, 0.01],
          [0.25, 0.16],
          [0.116, 0.238],
          [0.035, 0.314],
          [0, 0.344],
        ],
        ZERO,
        16,
      );
      m.ball(
        0xc46c25,
        [0, 0.096, 0.262],
        [0.13, 0.022, 0.022],
        [0.36, 0, 0.22],
        10,
      );
      m.ball(
        IVORY,
        [-0.13, 0.092, 0.228],
        [0.034, 0.07, 0.014],
        [-0.44, -0.5, -0.33],
        10,
      );
    });
  });
};

const cucumber = (m: Mesh) => {
  place(m, ZERO, [0.54, -0.09, 0.82], () => {
    m.lathe(0x27a460, ZERO, [
      [0, -1.14],
      [0.29, -1.07],
      [0.47, -0.89],
      [0.53, -0.66],
      [0.558, 0.84],
      [0.54, 0.894],
      [0, 0.894],
    ]);
    circle(12, (a, i) => {
      const d = 0.54,
        y = -0.51 + 0.25 * sin(i);

      m.rod(
        i % 2 ? DARK_GREEN : 0x6fc761,
        [0.53 * sin(a), y, 0.53 * cos(a)],
        [d * sin(a), 0.78, d * cos(a)],
        i % 2 ? 0.037 : 0.022,
      );
      m.ball(
        0xb8dc77,
        [0.524 * sin(a), -0.645, 0.524 * cos(a)],
        [0.024, 0.027, 0.024],
        ZERO,
        8,
      );
    });
    m.lathe(0xb4e681, ZERO, [
      [0.48, 0.892],
      [0.485, 0.913],
      [0, 0.913],
    ]);
    m.ball(0xfffcc2, [0, 0.912, 0], [0.362, 0.026, 0.362]);
    circle(3, (a) => {
      for (const side of [-1, 1]) {
        m.ball(
          0x87ad37,
          [0.17 * sin(a + side * 0.21), 0.94, 0.17 * cos(a + side * 0.21)],
          [0.029, 0.01, 0.075],
          [0, a + side * 0.29, 0],
          10,
        );
      }
    });
  });
};

const lemon = (m: Mesh) => {
  place(m, [-0.445, -0.062, -0.322], [-0.09, -0.21, -0.762], () => {
    m.lathe(0xffda19, ZERO, [
      [0, -0.97],
      [0.105, -0.94],
      [0.152, -0.84],
      [0.36, -0.75],
      [0.61, -0.53],
      [0.72, -0.24],
      [0.734, 0.05],
      [0.693, 0.35],
      [0.54, 0.59],
      [0.32, 0.755],
      [0.1, 0.826],
      [0, 0.89],
    ]);
    m.rod(DARK_GREEN, [0, 0.83, 0], [-0.36, 1.01, 0], 0.038);
    leaf(
      m,
      [-0.27, 0.96, 0],
      [0.22, 0.17, -0.29],
      1.01,
      0.29,
      GREEN,
      DARK_GREEN,
      true,
    );
  });
  place(m, [0.31, 0.278, 1.056], [1.231, -0.474, 0.07], () => {
    m.lathe(0xffc21b, ZERO, [
      [0, -0.846],
      [0.104, -0.822],
      [0.16, -0.73],
      [0.35, -0.66],
      [0.553, -0.474],
      [0.68, -0.25],
      [0.714, -0.02],
      [0.692, 0.018],
      [0, 0.018],
    ]);
    m.lathe(IVORY, ZERO, [
      [0.615, 0.017],
      [0.6, 0.026],
      [0, 0.026],
    ]);
    m.lathe(0xffbf09, ZERO, [
      [0.54, 0.025],
      [0.534, 0.045],
      [0, 0.045],
    ]);
    circle(9, (a, i) => {
      m.rod(IVORY, [0, 0.045, 0], [0.55 * sin(a), 0.045, 0.55 * cos(a)], 0.019);
      if (i % 3 !== 0) {
        m.ball(
          0xffed94,
          [0.369 * sin(a + 0.32), 0.047, 0.369 * cos(a + 0.32)],
          [0.022, 0.011, 0.071],
          [0, a + 0.36, 0],
          10,
        );
      }
    });
    m.ball(IVORY, [0, 0.042, 0], [0.085, 0.02, 0.085]);
  });
};

const tomato = (m: Mesh) => {
  circle(5, (a, i) => {
    m.ball(
      i % 2 ? 0xff503b : 0xf94832,
      [0.316 * sin(a), 0, 0.316 * cos(a)],
      [0.747, 0.799, 0.76],
      [0, a, 0.025],
      24,
    );
  });
  rosette(m, [0, 0.78, 0], 0.75);
  m.ball(
    0xffe1a7,
    [-0.723, 0.431, 0.581],
    [0.064, 0.149, 0.023],
    [-0.534, -0.728, -0.193],
  );
  m.ball(
    0xffecc7,
    [-0.832, 0.246, 0.579],
    [0.043, 0.046, 0.027],
    [-0.276, -0.829, 0],
  );
};

const dairyCup = (m: Mesh, sour: boolean) => {
  const band = sour ? RED : BLUE;

  m.lathe(WHITE, ZERO, [
    [0, -0.93],
    [0.68, -0.93],
    [0.71, -0.9],
    [0.894, 0.557],
    [0.96, 0.61],
    [0.972, 0.685],
    [0.93, 0.734],
    [0, 0.734],
  ]);
  m.lathe(band, ZERO, [
    [0.76, -0.659],
    [0.89, 0.405],
  ]);
  m.ring(NAVY, [0, 0.41, 0], 0.888, 0.019);
  m.ring(NAVY, [0, -0.651, 0], 0.758, 0.019);
  m.ring(0xb6d8fa, [0, 0.694, 0], 0.94, 0.064);
  m.ring(WHITE, [0, 0.73, 0], 0.962, 0.026);
  m.ball(WHITE, [0, 0.718, 0], [0.81, 0.103, 0.81], ZERO, 24);
  const scale = sour ? 1 : 0.71;

  place(m, [0, 0.76, 0], [0, -0.22, 0], () => {
    m.ball(WHITE, ZERO, [0.54 * scale, 0.172, 0.54 * scale], [0, 0, 0.071], 24);
    m.ball(
      WHITE,
      [0, 0.154 * scale, 0],
      [0.406 * scale, 0.173, 0.406 * scale],
      [0, 0, -0.16],
      24,
    );
    m.ball(
      WHITE,
      [0.014, 0.29 * scale, 0],
      [0.294 * scale, 0.133, 0.294 * scale],
      [0, 0, 0.16],
    );
    m.ball(
      WHITE,
      [-0.02, 0.36 * scale, 0],
      [0.12, 0.22 * scale, 0.12],
      [0, 0, 0.52],
    );
  });
  place(m, ZERO, [0, -0.28, 0], () => {
    if (sour) {
      m.ball(WHITE, [0, -0.151, 0.807], [0.335, 0.12, 0.062]);
      m.ball(WHITE, [0, -0.046, 0.821], [0.249, 0.121, 0.057]);
      m.ball(WHITE, [0.024, 0.081, 0.842], [0.101, 0.17, 0.041], [0, 0, 0.47]);
    } else {
      m.ball(
        WHITE,
        [-0.176, -0.156, 0.8],
        [0.228, 0.12, 0.049],
        [-0.14, -0.22, 0.41],
      );
      m.rod(WHITE, [-0.04, -0.084, 0.832], [0.314, 0.127, 0.81], 0.041);
    }
  });
};

const pita = (m: Mesh) => {
  for (let i = 0; i < 2; i++) {
    place(m, [i * 0.15, i * 0.31, -i * 0.15], [0.37, 0, -0.08], () => {
      m.lathe(i ? 0xffc770 : 0xe69738, ZERO, [
        [0, -0.148],
        [0.641, -0.144],
        [0.927, -0.096],
        [1, 0],
        [0.944, 0.085],
        [0.653, 0.149],
        [0.32, 0.177],
        [0, 0.18],
      ]);
      for (let j = 0; j < 17; j++) {
        const a = j * 2.397,
          r = 0.859 * sqrt(j / 17);

        m.ball(
          j % 3 ? 0xdb8537 : 0xffde96,
          [r * sin(a), 0.18 - 0.121 * r * r, r * cos(a)],
          [0.046, 0.018, 0.123 + 0.033 * sin(a)],
          [0.21 * r * cos(a), a * 0.18, -0.21 * r * sin(a)],
          10,
        );
      }
    });
  }
};

const mint = (m: Mesh) => {
  m.rod(DARK_GREEN, [-0.38, -1.07, 0], [0, 0.24, 0], 0.051);

  leaf(
    m,
    [0, 0.15, 0],
    [-0.22, -0.35, -0.88],
    1.31,
    0.451,
    GREEN,
    DARK_GREEN,
    true,
  );
  leaf(
    m,
    [0, 0.17, 0],
    [0.18, 0.42, 0.91],
    1.26,
    0.418,
    0x65cc65,
    DARK_GREEN,
    true,
  );
  leaf(
    m,
    [-0.2, -0.51, 0],
    [0.61, -0.64, -1.15],
    1.27,
    0.389,
    0x299e63,
    0xa4d859,
    true,
  );
  leaf(
    m,
    [-0.212, -0.55, -0.04],
    [-0.68, 0.18, 0.77],
    1.08,
    0.31,
    0x309d57,
    0xaad963,
    true,
  );
  leaf(
    m,
    [-0.034, 0.17, -0.07],
    [-0.624, 0.2, 0.16],
    1.394,
    0.322,
    0x289e5b,
    0xb6dc6a,
    true,
  );
};

const egg = (m: Mesh) => {
  place(m, [-0.41, 0.02, -0.341], [0.12, 0, -0.34], () => {
    const profile: [number, number][] = [
      [0, -0.923],
      [0.294, -0.879],
      [0.495, -0.752],
      [0.654, -0.524],
      [0.695, -0.235],
      [0.681, 0.042],
      [0.615, 0.311],
      [0.49, 0.606],
      [0.356, 0.784],
      [0.202, 0.89],
      [0, 0.936],
    ];

    m.lathe(0xffad59, ZERO, profile);
    for (let i = 0; i < 39; i++) {
      const a = 2.4 * i,
        h = 0.472 * sin(i * i * 1.997) + 0.203 * cos(i * 0.798);
      const j = profile.findIndex(([, y]) => y > h);
      const [r1, y1] = profile[j - 1],
        [r2, y2] = profile[j];
      const r = r1 + ((r2 - r1) * (h - y1)) / (y2 - y1) - 0.005;

      m.ball(
        0xc96933,
        [r * sin(a), h, r * cos(a)],
        [0.025, 0.035, 0.02],
        [0, a, 0.36],
        8,
      );
    }
  });
  place(m, [0.493, -0.164, 0.667], [0.634, -0.483, -0.29], () => {
    const start = m.coords.length;
    // Match the peaks of the cut edge on both sides of the eggshell.
    const segments = 32;

    m.lathe(
      0xffaa4a,
      ZERO,
      [
        [0, -0.66],
        [0.238, -0.624],
        [0.44, -0.529],
        [0.579, -0.341],
        [0.668, -0.103],
        [0.681, 0.079],
        [0.624, 0.079],
        [0.61, -0.118],
        [0.534, -0.33],
        [0.34, -0.52],
        [0, -0.6],
      ],
      ZERO,
      segments,
    );
    for (const row of [5, 6]) {
      for (let j = 0; j <= segments; j++) {
        const ix = start + 7 * (row * (segments + 1) + j);

        m.coords[ix + 1] += 0.122 * cos(j * Math.PI * 0.5);
        if (row === 6) {
          m.coords[ix + 6] = WHITE;
        }
      }
    }
    m.ball(WHITE, [0, -0.104, 0], [0.62, 0.12, 0.62], ZERO, 24);
    m.ball(0xffb60e, [0, 0.023, 0], [0.395, 0.318, 0.395], ZERO, 24);
  });
};

const slice = (
  m: Mesh,
  scale: number,
  color: number,
  z: number,
  thick: number,
) => {
  // A shallow extrusion with the raised shoulders of a sandwich loaf.
  const path = [
    [0, -0.887],
    [0.59, -0.887],
    [0.67, -0.867],
    [0.712, -0.806],
    [0.712, 0.291],
    [0.817, 0.366],
    [0.836, 0.474],
    [0.778, 0.642],
    [0.627, 0.801],
    [0.366, 0.904],
    [0, 0.953],
  ];
  const points = [
    ...path,
    ...[...path]
      .reverse()
      .slice(1)
      .map(([x, y]) => [-x, y]),
  ];
  const start = m.coords.length;

  m.lathe(
    color,
    ZERO,
    [
      [0, -1],
      [0.95, -1],
      [1, -0.75],
      [1, 0.75],
      [0.95, 1],
      [0, 1],
    ],
    ZERO,
    points.length - 1,
  );
  for (let i = start; i < m.coords.length; i += 7) {
    const v = m.coords,
      j = ((i - start) / 7) % points.length;
    const [x, y] = points[j];
    const r = Math.hypot(v[i], v[i + 2]);
    const depth = v[i + 1];
    const [xa, ya] = points[j ? j - 1 : points.length - 2];
    const [xb, yb] = points[j < points.length - 1 ? j + 1 : 1];
    const len = Math.hypot(xb - xa, yb - ya);
    const weight = r > 0.98 ? 1 : 0;

    v[i] = r * scale * x;
    v[i + 1] = r * scale * y;
    v[i + 2] = thick * depth + z;
    v[i + 3] = ((yb - ya) * weight) / len;
    v[i + 4] = ((xa - xb) * weight) / len;
    v[i + 5] = (1 - weight) * Math.sign(depth);
  }
};

const bread = (m: Mesh) => {
  for (let i = 0; i < 2; i++) {
    place(
      m,
      [0.23 - i * 0.51, 0.16 - i * 0.146, -0.29 + i * 0.484],
      [-0.124, 0.02, 0.092 + i * 0.058],
      () => {
        slice(m, 1, 0xd88032, 0, 0.225);
        for (const side of [-1, 1]) {
          const z = 0.219 * side;

          slice(m, 0.854, 0xffe7ac, z, 0.031);
          for (let n = 0; n < 14; n++) {
            m.ball(
              n % 3 ? 0xeeb465 : 0xfff6cc,
              [
                sin(n * 2.37) * 0.492 * sqrt(n / 14),
                cos(n * 2.37) * 0.724 * sqrt(n / 14) + 0.027,
                z + 0.028 * side,
              ],
              [0.051, 0.026, 0.012],
              [0, 0, n * 0.29],
              8,
            );
          }
        }
      },
    );
  }
};

const milk = (m: Mesh) => {
  m.lathe(0xfffcf0, ZERO, [
    [0, -1.31],
    [0.565, -1.31],
    [0.641, -1.256],
    [0.661, -1.17],
    [0.661, 0.289],
    [0.627, 0.42],
    [0.415, 0.667],
    [0.38, 0.75],
    [0.38, 1.08],
    [0, 1.08],
  ]);
  m.lathe(BLUE, ZERO, [
    [0.669, -1.036],
    [0.669, 0.204],
  ]);
  m.ring(0xa2cbfc, [0, -1.163, 0], 0.642, 0.024);
  m.ring(0x99c8ff, [0, 0.847, 0], 0.375, 0.037);
  m.lathe(BLUE, ZERO, [
    [0, 0.96],
    [0.458, 0.96],
    [0.467, 1.007],
    [0.467, 1.249],
    [0.426, 1.31],
    [0, 1.31],
  ]);
  m.ring(0x1b358f, [0, 0.977, 0], 0.447, 0.029);
  circle(24, (a) => {
    m.rod(
      0x719eff,
      [0.467 * sin(a), 1.04, 0.467 * cos(a)],
      [0.467 * sin(a), 1.226, 0.467 * cos(a)],
      0.015,
    );
  });
  place(m, ZERO, [0, -0.3, 0], () => {
    const start = m.coords.length;

    m.lathe(
      WHITE,
      [0, 0, 0.666],
      [
        [0, -0.756],
        [0.138, -0.719],
        [0.228, -0.633],
        [0.264, -0.487],
        [0.238, -0.382],
        [0.164, -0.246],
        [0, -0.024],
      ],
      ZERO,
      24,
    );
    for (let j = start; j < m.coords.length; j += 7) {
      const v = m.coords;

      v[j + 2] = 0.673 + (v[j + 2] - 0.666) * 0.176 - v[j] * v[j] * 0.661;
      const norm = Math.hypot(v[j + 3] * 0.318, v[j + 4] * 0.351, v[j + 5]);

      v[j + 3] *= 0.318 / norm;
      v[j + 4] *= 0.351 / norm;
      v[j + 5] /= norm;
    }
    m.ball(
      0xb5d9ff,
      [-0.102, -0.606, 0.698],
      [0.031, 0.059, 0.008],
      [0, 0, 0.44],
      10,
    );
    m.rod(IVORY, [0.343, -0.24, 0.58], [0.343, -0.009, 0.58], 0.023);
    m.rod(IVORY, [0.254, -0.125, 0.627], [0.43, -0.125, 0.514], 0.024);
  });
};

const potato = (m: Mesh) => {
  const pile: Vec[] = [
    [-0.112, 0.4, -0.418],
    [0.476, -0.11, 0.209],
    [-0.532, -0.175, 0.389],
  ];

  pile.forEach((at, i) => {
    const rx = 0.519 - i * 0.02,
      ry = 0.836 - 0.12 * i,
      rz = 0.478 - i * 0.019;

    place(m, at, [0.133 + 0.21 * i, 0.23, [1.15, 0.43, -1.04][i]], () => {
      m.ball(i === 1 ? 0xffb65e : 0xffc576, ZERO, [rx, ry, rz], ZERO, 24);
      for (let j = 0; j < 27; j++) {
        const a = j * 2.3999 + i,
          y = 1 - (2 * (j + 0.4)) / 27,
          r = sqrt(1 - y * y);
        const spot: Vec = [rx * r * sin(a), ry * y, rz * r * cos(a)];
        const size = j % 3 === 0 ? 0.025 : 0.045;

        m.ball(
          0xc37535,
          spot,
          [size, size * 0.63, size * 0.55],
          [-Math.asin(y), a, 0],
          8,
        );
      }
    });
  });
};

const flour = (m: Mesh) => {
  place(m, [-0.17, 0, -0.07], [0, -0.05, 0.074], () => {
    m.box(0xf7efd9, ZERO, [0.799, 0.94, 0.46], ZERO, 0.55);
    m.box(0xfffcdf, [0, 0.768, 0], [0.741, 0.244, 0.309], ZERO, 0.54);
    m.box(RED, [0, 1.011, 0], [0.806, 0.14, 0.181], ZERO, 0.57);
    m.box(BLUE, [0, -0.466, 0], [0.819, 0.194, 0.479], ZERO, 0.98);
    for (const side of [-1, 1]) {
      m.ball(0xffd258, [0, 0.295, 0.459 * side], [0.477, 0.475, 0.041]);
      m.rod(
        0xad541e,
        [0, -0.064, 0.501 * side],
        [0, 0.528, 0.501 * side],
        0.029,
      );
      for (let i = 0; i < 3; i++) {
        for (const turn of [-1, 1]) {
          m.ball(
            0xb45118,
            [0.103 * turn, 0.1 + i * 0.128, 0.503 * side],
            [0.081, 0.144, 0.029],
            [0, 0, -0.99 * turn],
            12,
          );
          m.ball(
            0xffe799,
            [0.103 * turn, 0.1 + i * 0.128, 0.525 * side],
            [0.056, 0.112, 0.023],
            [0, 0, -0.99 * turn],
            10,
          );
        }
      }
      m.ball(0xb45118, [0, 0.565, 0.498 * side], [0.087, 0.128, 0.033]);
      m.ball(0xffe799, [0, 0.565, 0.52 * side], [0.06, 0.092, 0.029]);
      for (let j = 0; j < 7; j++) {
        m.box(
          WHITE,
          [0.183 * (j - 3), -0.479, 0.482 * side],
          [0.048, 0.048, 0.014],
          [0, 0, 0.782],
        );
      }
    }
  });
  m.ball(WHITE, [0.655, -0.839, 0.544], [0.483, 0.165, 0.357]);
  m.ball(WHITE, [0.681, -0.727, 0.575], [0.264, 0.198, 0.242]);
  m.ball(WHITE, [0.454, -0.815, 0.563], [0.193, 0.147, 0.248]);
  m.ball(0xd6e8ff, [0.501, -0.671, 0.728], [0.047, 0.025, 0.033], ZERO, 10);
  m.ball(0xd6e8ff, [0.707, -0.574, 0.694], [0.039, 0.025, 0.027], ZERO, 10);
};

const apple = (m: Mesh) => {
  place(m, [-0.32, 0.021, -0.43], [0.12, 0, 0.136], () => {
    circle(5, (a) => {
      m.ball(
        0xf03634,
        [0.26 * sin(a), -0.03, 0.26 * cos(a)],
        [0.55, 0.807, 0.576],
        [0.168, a, 0],
        24,
      );
    });
    m.ball(
      0xffe1a7,
      [-0.586, 0.413, 0.448],
      [0.047, 0.117, 0.023],
      [-0.498, -0.681, -0.253],
    );
    m.ball(
      0xffe5c9,
      [-0.635, 0.255, 0.455],
      [0.031, 0.036, 0.025],
      [-0.352, -0.718, 0],
      10,
    );
    m.rod(0x63391b, [0, 0.448, 0], [-0.115, 1.08, 0], 0.058);
    leaf(
      m,
      [-0.061, 0.808, 0],
      [-0.23, -0.29, -1.126],
      0.83,
      0.23,
      GREEN,
      DARK_GREEN,
      true,
    );
  });
  place(m, [0.297, -0.083, 0.826], [0.626, -0.039, 0.156], () => {
    // Upper half of the flesh is cut away, leaving a rounded peel.
    const start = m.coords.length;

    m.ball(0xe91e2c, ZERO, [0.806, 0.78, 0.53], ZERO, 32);
    for (let i = start; i < m.coords.length; i += 7) {
      if (m.coords[i + 1] > 0) {
        m.coords[i + 1] *= 0.019;
        m.coords[i + 3] = 0;
        m.coords[i + 4] = 1;
        m.coords[i + 5] = 0;
      }
    }
    m.ball(IVORY, [0, 0.016, 0], [0.755, 0.027, 0.479], ZERO, 32);
    m.ball(
      0x79371d,
      [0.045, 0.042, 0.102],
      [0.064, 0.028, 0.136],
      [0, -0.24, 0],
      12,
    );
    m.ball(
      0x79371d,
      [-0.128, 0.042, -0.115],
      [0.063, 0.028, 0.097],
      [0, 0.35, 0],
      12,
    );
  });
};

const buckwheat = (m: Mesh) => {
  place(m, ZERO, [0, -0.14, -0.092], () => {
    m.lathe(0xfdbd61, ZERO, [
      [0, -1.047],
      [0.719, -1.047],
      [0.898, -0.932],
      [0.913, -0.743],
      [0.879, -0.361],
      [0.703, 0.251],
      [0.531, 0.644],
      [0.52, 0.75],
      [0.678, 1.153],
      [0, 1.153],
    ]);
    m.ring(0xa8371f, [0, 0.727, 0], 0.53, 0.071);
    m.ring(0xff6f2f, [0, 0.757, 0], 0.527, 0.049);
    circle(12, (a, i) => {
      place(m, ZERO, [0, a, 0], () => {
        m.ball(
          i % 2 ? 0xffdb86 : 0xffcc75,
          [0, 0.949, 0.576],
          [0.195, 0.33, 0.115],
          [0.41, 0, 0],
          10,
        );
        m.rod(0xce7528, [0, 0.641, 0.52], [0, 0.342, 0.668], 0.024);
      });
    });
    place(m, [0, -0.27, 0.807], [-0.223, 0, 0], () => {
      m.ball(0x71341e, ZERO, [0.647, 0.555, 0.166], ZERO, 24);
      m.ball(0xffd37c, [0, 0, 0.044], [0.604, 0.506, 0.166], ZERO, 24);
      for (let j = 0; j < 17; j++) {
        const a = 2.399 * j,
          r = sqrt(j / 17);
        const p: Vec = [
          0.489 * r * sin(a),
          0.393 * r * cos(a),
          0.033 + 0.159 * sqrt(1 - 0.68 * r * r),
        ];

        m.lathe(
          j % 2 ? 0xbd5c2c : 0x904527,
          p,
          [
            [0, -0.107],
            [0.116, -0.058],
            [0.111, 0.006],
            [0, 0.149],
          ],
          [0.39, a, a],
          5,
        );
      }
    });
  });
};

const beet = (m: Mesh) => {
  m.lathe(0xc83162, ZERO, [
    [0, -1.326],
    [0.042, -1.299],
    [0.11, -1.014],
    [0.18, -0.911],
    [0.485, -0.842],
    [0.755, -0.701],
    [0.892, -0.446],
    [0.888, -0.214],
    [0.82, -0.017],
    [0.63, 0.161],
    [0.424, 0.217],
    [0.144, 0.199],
    [0, 0.182],
  ]);
  m.ring(0x993159, [0, -0.835, 0], 0.493, 0.019);
  m.rod(0x992653, [0.096, -0.543, 0.857], [0.39, -0.509, 0.782], 0.022);
  m.rod(0x992653, [-0.651, -0.642, 0.421], [-0.412, -0.66, 0.662], 0.021);
  for (const i of [-1, 0, 1]) {
    const stem: Vec = [0.235 * i, 0.589 - 0.076 * i * i, -0.12 * i * i];

    m.rod(0xa81b58, [0.09 * i, 0.125, 0], stem, 0.045);
    leaf(
      m,
      [0.195 * i, 0.409 - 0.06 * i * i, -0.083 * i * i],
      [i * 0.29, -0.22, -i * 0.726],
      1.027,
      0.251,
      [0x80cc53, 0x37ac5e, 0x318755][i + 1],
      0xb51e5b,
      true,
    );
  }
};

// Curl each leaf and its ribs around the heart of the cabbage.
const cabbageLeaf = (m: Mesh, r: number, turn: Vec, tint: number) => {
  place(m, ZERO, turn, () => {
    const start = m.coords.length;
    const vein = 0xdaf692;
    const profile: [number, number][] = [];

    for (let i = 0; i <= 16; i++) {
      profile.push([
        0.918 * sin((i * Math.PI) / 16) ** 0.72,
        -1.274 + (2.562 * i) / 16,
      ]);
    }
    m.lathe(tint, ZERO, profile, ZERO, 16);
    const v = m.coords;

    for (let i = start; i < v.length; i += 7) {
      const lon = v[i],
        lat = v[i + 1],
        depth = r + v[i + 2] * 0.094;
      const cs = cos(lon),
        sn = sin(lon),
        a = cos(lat),
        b = sin(lat);
      const nx = v[i + 3],
        ny = v[i + 4],
        nz = v[i + 5] * 5;
      const norm = Math.hypot(nx, ny, nz);

      v[i] = depth * sn * a;
      v[i + 1] = depth * b;
      v[i + 2] = depth * cs * a;
      v[i + 3] = (nx * cs + sn * (nz * a - ny * b)) / norm;
      v[i + 4] = (ny * a + nz * b) / norm;
      v[i + 5] = (cs * (nz * a - ny * b) - nx * sn) / norm;
    }
    const point = (lat: number, lon: number): Vec => {
      const width = 0.918 * sin(((lat + 1.274) * Math.PI) / 2.562) ** 0.72;
      const depth = r + sqrt(Math.max(0, width * width - lon * lon)) * 0.094;

      return [
        depth * cos(lat) * sin(lon),
        depth * sin(lat),
        depth * cos(lat) * cos(lon),
      ];
    };

    if (r < 1.06) {
      for (let i = 0; i < 5; i++) {
        m.rod(
          vein,
          point(i * 0.32 - 0.79, 0),
          point(i * 0.32 - 0.47, 0),
          0.031,
        );
      }

      return;
    }
    for (let i = 0; i < 7; i++) {
      m.rod(
        vein,
        point(i * 0.252 - 0.879, 0),
        point(i * 0.252 - 0.627, 0),
        0.039,
      );
    }
    for (const side of [-1, 1]) {
      for (const level of [-0.366, 0.141]) {
        for (let i = 0; i < 3; i++) {
          m.rod(
            vein,
            point(level + i * 0.158, i * 0.208 * side),
            point(level + (i + 1) * 0.158, (i + 1) * 0.208 * side),
            0.031,
          );
        }
      }
    }
  });
};
const cabbage = (m: Mesh) => {
  m.ball(0xa7d555, ZERO, [1, 0.942, 1], ZERO, 32);
  m.ball(0xeef48d, [0, -0.945, 0], [0.374, 0.109, 0.374]);
  circle(4, (a, i) => {
    cabbageLeaf(
      m,
      1.003,
      [-0.235, a, i % 2 ? 0.233 : -0.21],
      i % 2 ? 0xb3df62 : 0x8aca53,
    );
  });
  circle(4, (a, i) => {
    cabbageLeaf(
      m,
      1.089,
      [0.584, a + 0.376, 0.21],
      i % 2 ? 0x7ecc49 : 0x45b558,
    );
  });
};

const carrot = (m: Mesh) => {
  place(m, ZERO, [0.121, -0.042, -0.664], () => {
    m.lathe(0xff8528, ZERO, [
      [0, -1.809],
      [0.062, -1.762],
      [0.115, -1.615],
      [0.408, -0.4],
      [0.551, 0.293],
      [0.582, 0.619],
      [0.543, 0.773],
      [0.434, 0.859],
      [0.204, 0.898],
      [0, 0.851],
    ]);
    for (let i = 0; i < 16; i++) {
      const a = i * 2.399,
        h = -1.514 + i * 0.142,
        r = h < -0.4 ? 0.408 + (h + 0.4) * 0.24 : 0.408 + (h + 0.4) * 0.196;

      place(m, ZERO, [0, a, 0], () => {
        const width = r * (0.17 + 0.21 * sin(i * 1.74) ** 2);

        m.ball(
          i % 3 ? 0xc54d1a : 0xffc55f,
          [0, h, r - 0.011],
          [width, 0.023, 0.027],
          [0.2, 0, 0.1],
          10,
        );
      });
    }
    for (const i of [-1, 0, 1]) {
      m.rod(DARK_GREEN, [i * 0.084, 0.816, 0], [i * 0.242, 1.25, 0], 0.083);
      leaf(
        m,
        [i * 0.132, 0.927, 0],
        [i * 0.21, -0.154, -i * 0.568],
        0.925 - 0.237 * i * i,
        0.167,
        i === 0 ? GREEN : 0x219858,
        DARK_GREEN,
      );
    }
  });
};

const mushroom = (m: Mesh) => {
  for (let i = 0; i < 2; i++) {
    const s = i ? 0.68 : 1;

    place(
      m,
      i ? [0.564, -0.33, 0.47] : [-0.404, 0.169, -0.139],
      [i ? 0.26 : -0.12, -0.19, i ? -0.329 : 0.192],
      () => {
        m.lathe(
          IVORY,
          ZERO,
          [
            [0, -0.927 * s],
            [0.188 * s, -0.91 * s],
            [0.274 * s, -0.834 * s],
            [0.299 * s, -0.717 * s],
            [0.263 * s, -0.438 * s],
            [0.184 * s, -0.206 * s],
            [0.241 * s, 0.06 * s],
            [0, 0.086 * s],
          ],
          ZERO,
          32,
        );
        m.ball(
          0xffcc70,
          [0, 0.056 * s, 0],
          [0.794 * s, 0.208 * s, 0.794 * s],
          ZERO,
          24,
        );
        circle(18, (a) => {
          m.rod(
            0xe59d45,
            [0.214 * s * sin(a), -0.155 * s, 0.214 * s * cos(a)],
            [0.784 * s * sin(a), 0.014 * s, 0.784 * s * cos(a)],
            0.014 * s,
          );
        });
        m.lathe(i ? 0xc3622a : 0xaf5426, ZERO, [
          [0, 0.028 * s],
          [0.786 * s, 0.028 * s],
          [0.882 * s, 0.081 * s],
          [0.88 * s, 0.178 * s],
          [0.813 * s, 0.377 * s],
          [0.679 * s, 0.547 * s],
          [0.446 * s, 0.691 * s],
          [0.214 * s, 0.747 * s],
          [0, 0.758 * s],
        ]);
      },
    );
  }
};

const fish = (m: Mesh) => {
  place(m, ZERO, [0.09, -0.209, 0.242], () => {
    m.ball(0x79cddb, [-0.194, 0, 0], [1.07, 0.615, 0.38], ZERO, 32);
    m.ball(0xbeeef2, [-0.159, -0.216, 0], [0.937, 0.429, 0.341], ZERO, 28);
    m.ball(
      0x499ecc,
      [-0.117, 0.391, 0],
      [0.691, 0.231, 0.271],
      [0, 0, -0.102],
      24,
    );
    m.ball(0x3d81c0, [0.061, 0.566, 0], [0.392, 0.18, 0.085], [0, 0, -0.104]);
    m.ball(0x3672b3, [0.279, -0.514, 0], [0.272, 0.145, 0.062], [0, 0, 0.29]);
    for (const side of [-1, 1]) {
      m.ball(
        0x4c98de,
        [1.021, 0.208 * side, 0],
        [0.486, 0.158, 0.089],
        [0, 0, 0.581 * side],
      );
      m.ball(
        0x458cc9,
        [0.812, 0.078 * side, 0],
        [0.236, 0.076, 0.104],
        [0, 0, 0.395 * side],
      );
      m.ball(
        0x478dd6,
        [0.012, -0.094, 0.385 * side],
        [0.347, 0.144, 0.089],
        [0, 0, -0.28],
        20,
      );
      m.ball(NAVY, [-0.846, 0.112, 0.302 * side], [0.167, 0.167, 0.054]);
      m.ball(WHITE, [-0.847, 0.114, 0.331 * side], [0.136, 0.136, 0.052]);
      m.ball(NAVY, [-0.863, 0.106, 0.371 * side], [0.093, 0.093, 0.042]);
      m.ball(
        WHITE,
        [-0.898, 0.156, 0.406 * side],
        [0.025, 0.025, 0.014],
        ZERO,
        10,
      );
      m.rod(
        NAVY,
        [-1.18, -0.183, 0.114 * side],
        [-1.044, -0.186, 0.209 * side],
        0.019,
      );
      m.rod(
        NAVY,
        [-1.044, -0.186, 0.209 * side],
        [-0.995, -0.125, 0.236 * side],
        0.019,
      );
      for (let i = 0; i < 4; i++) {
        const x = -0.429 + i * 0.239;

        for (const sign of [-1, 1]) {
          const y = 0.217 + sign * 0.091;
          const h =
            0.379 * sqrt(1 - ((x + 0.193) / 1.074) ** 2 - (y / 0.619) ** 2);
          const hTop =
            0.379 * sqrt(1 - ((x + 0.294) / 1.074) ** 2 - (0.217 / 0.619) ** 2);

          m.rod(
            0x326eab,
            [x, y, h * side],
            [x + 0.084, 0.217, hTop * side],
            0.019,
          );
        }
      }
    }
  });
};

const mince = (m: Mesh) => {
  place(m, ZERO, [0.427, 0, 0.083], () => {
    m.box(0x9bc4f8, [0, -0.428, 0], [1.092, 0.148, 0.777], ZERO, 0.996);
    m.box(WHITE, [0, -0.326, 0], [1.17, 0.124, 0.84], ZERO, 0.937);
    m.box(0xd74550, [0, -0.023, 0], [1.004, 0.263, 0.646], ZERO, 1);
    for (let i = 0; i < 14; i++) {
      const start = m.coords.length;
      const x = -0.924 + i * 0.142;
      const h = 0.413 - 0.097 * x * x + 0.046 * cos(i * 3.71);
      const color = [0xdb414d, 0xfb8279, 0xf36166, 0xe85159][i % 4];

      // Continuous curled strands spanning the tray from back to front.
      m.lathe(
        color,
        [x, 0, 0],
        [
          [0, -0.695],
          [0.094, -0.686],
          [0.113, -0.618],
          [0.124, -0.509],
          [0.117, -0.39],
          [0.103, -0.202],
          [0.105, 0],
          [0.111, 0.2],
          [0.114, 0.402],
          [0.114, 0.509],
          [0.105, 0.646],
          [0.074, 0.695],
          [0, 0.735],
        ],
        ZERO,
        10,
      );
      const v = m.coords;

      for (let j = start; j < v.length; j += 7) {
        const a = v[j + 1] * 1.91;
        const r = h + v[j + 2];
        const phase = 2 * a + i;
        const ny = v[j + 4],
          nz = v[j + 5];

        v[j] += 0.036 * cos(phase);
        v[j + 1] = r * cos(a) - 0.063;
        v[j + 2] = 0.639 * sin(a) + v[j + 2] * sin(a);
        v[j + 4] = nz * cos(a) - ny * sin(a);
        v[j + 5] = nz * sin(a) + ny * cos(a);
      }
    }
  });
};

const berries = (m: Mesh) => {
  const reds: Vec[] = [
    [-0.019, 0.344, -0.312],
    [-0.523, -0.123, 0.192],
    [0.363, -0.136, 0.313],
  ];

  reds.forEach((at, i) => {
    place(m, at, [0.282, -0.21, i === 1 ? -0.476 : 0.212], () => {
      m.lathe(
        i === 1 ? 0xe32f3d : RED,
        ZERO,
        [
          [0, -0.582],
          [0.122, -0.533],
          [0.35, -0.239],
          [0.481, 0.056],
          [0.492, 0.225],
          [0.429, 0.346],
          [0.246, 0.405],
          [0, 0.391],
        ],
        ZERO,
        24,
      );
      for (let j = 0; j < 3; j++) {
        const r = [0.254, 0.393, 0.485][j];

        circle(6 + j * 2, (a) => {
          m.ball(
            0xffdd78,
            [r * sin(a + j * 0.55), -0.364 + j * 0.226, r * cos(a + j * 0.55)],
            [0.023, 0.046, 0.021],
            [0.498, a + j * 0.55, 0],
            8,
          );
        });
      }
      rosette(m, [0, 0.411, 0], 0.418);
    });
  });
  const blues: Vec[] = [
    [-0.766, 0.291, -0.203],
    [0.69, 0.239, -0.153],
    [-0.159, -0.437, 0.696],
    [0.784, -0.436, 0.335],
  ];

  blues.forEach((at, i) => {
    place(m, at, [i % 2 ? 0.944 : 0.58, 0.51 * sin(i * 2.4), -0.234], () => {
      m.ball(0x4f63be, ZERO, [0.286, 0.268, 0.286]);
      circle(5, (a) => {
        m.ball(
          NAVY,
          [0.061 * sin(a), 0.255, 0.061 * cos(a)],
          [0.047, 0.015, 0.101],
          [0.254, a, 0],
          8,
        );
      });
    });
  });
};

const products: Record<ProductId, (m: Mesh) => void> = {
  rice: (m) => bowl(m, false),
  peas,
  cuke: cucumber,
  lemon,
  tom: tomato,
  yog: (m) => dairyCup(m, false),
  pita,
  mint,
  egg,
  bread,
  milk,
  potato,
  flour,
  curd: (m) => bowl(m, true),
  apple,
  buckwheat,
  beet,
  cabbage,
  carrot,
  mushroom,
  sour: (m) => dairyCup(m, true),
  fish,
  mince,
  berry: berries,
};

export const sculptProduct = (m: Mesh, id: ProductId): void => products[id](m);
