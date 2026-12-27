import {
  herbs,
  lemonWheel,
  mintLeaves,
  pipe,
  place,
  slice,
  type Outline,
  strawberry,
  wildBerry,
} from './garnishes';
import type { Mesh, Vec } from './mesh';
import { bowl, plate, milk } from './plates';

const TAU = 2 * Math.PI;
const PEAS = 0xffbc53;
const PAPRIKA = 0xd7441d;

export const chickpea = (m: Mesh, p: Vec, yaw: number, s: number) => {
  place(m, p, 0, yaw, s, () => {
    m.lathe(
      PEAS,
      [0, 0, 0],
      [
        [0, -0.146],
        [0.103, -0.124],
        [0.161, -0.069],
        [0.177, 0.01],
        [0.139, 0.099],
        [0.068, 0.144],
        [0.041, 0.157],
        [0, 0.168],
      ],
      undefined,
      10,
    );
    m.ball(
      0xf69836,
      [0.109, 0.11, 0.034],
      [0.107, 0.044, 0.054],
      [0, -0.28, 0.54],
      8,
    );
    m.ball(
      0xf3832d,
      [0.034, 0.049, 0.149],
      [0.067, 0.02, 0.017],
      [-0.4, 0.159, -0.28],
      8,
    );
  });
};

const slab = (x: number, z: number, r: number): Outline => [
  [-x, -z + r],
  [-x + r, -z],
  [x - r, -z],
  [x, -z + r],
  [x, z - r],
  [x - r, z],
  [-x + r, z],
  [-x, z - r],
];
const BUTTER = slab(0.208, 0.154, 0.021);
const POTATO = slab(0.26, 0.085, 0.031);

export const meltedButter = (m: Mesh, p: Vec, yaw: number, size: number) => {
  place(m, p, 0, yaw, size, () => {
    m.ball(0xffcc37, [0, 0, 0], [0.322, 0.03, 0.218], undefined, 14);
    slice(m, BUTTER, 0, 0.107, 0xffac0f, 0xffe953, 0.964);
  });
};

const sunnyPeas = (m: Mesh) => {
  plate(m);
  m.ball(0xe7963f, [0, 0.121, 0], [0.562, 0.139, 0.547], undefined, 18);
  for (let i = 0; i < 17; i++) {
    const ring = i < 11;
    const a = ring ? (i * TAU) / 11 : (i * TAU) / 6 + 0.38;
    const r = ring ? 0.585 : 0.321;
    const x = r * Math.sin(a),
      z = r * Math.cos(a);

    chickpea(m, [x, ring ? 0.146 : 0.327, z], a * 1.72, ring ? 1 : 1.034);
    if (i % 4 === 0) {
      herbs(m, [x + 0.096, ring ? 0.236 : 0.428, z - 0.09], 0.56, a);
    }
  }
  chickpea(m, [-0.082, 0.441, -0.047], 0.26, 1.176);
  mintLeaves(m, [-0.368, 0.425, 0.071], 0.896, -0.26);
  lemonWheel(m, [0.32, 0.51, -0.177], 1.085, 0.224);
};

const hummus = (m: Mesh) => {
  bowl(m, 0xffc971, 'hummus');
  m.lathe(
    0xffe6a7,
    [0, 0, 0],
    [
      [0.942, 0.046],
      [0.878, 0.114],
      [0.63, 0.16],
      [0.211, 0.16],
      [0, 0.116],
    ],
    undefined,
    38,
  );
  pipe(m, 0xe68c24, [0, 0.093, 0], 0.75, 0.028, 0.105, 2.025, -0.086);
  pipe(m, 0xffde90, [0, 0.071, 0], 0.728, 0.036, 0.176, 2.025, 2.912);
  for (let i = 0; i < 3; i++) {
    const a = (i * TAU) / 3 + 0.296;

    chickpea(m, [0.176 * Math.sin(a), 0.254, 0.176 * Math.cos(a)], a, 0.862);
  }
  for (let i = 0; i < 9; i++) {
    const a = i * 1.317;
    const r = 0.546 + 0.075 * Math.sin(i * 1.8);

    m.ball(
      PAPRIKA,
      [Math.sin(a) * r, 0.19, Math.cos(a) * r],
      [0.042, 0.023, 0.028],
      undefined,
      6,
    );
  }
  herbs(m, [-0.456, 0.202, 0.283], 0.738);
  mintLeaves(m, [0.339, 0.221, -0.226], 1.287, 0.264);
};

const berryCurd = (m: Mesh) => {
  bowl(m, milk, 'berryCurd');
  m.ball(0xffeed9, [0, 0.032, 0], [0.843, 0.341, 0.843], undefined, 28);
  for (let i = 0; i < 31; i++) {
    const r = Math.sqrt((i + 0.28) / 31);
    const a = i * 2.39996;

    m.ball(
      i % 4 ? milk : 0xfff1de,
      [
        Math.sin(a) * r * 0.733,
        0.065 + 0.265 * (1 - r * r),
        Math.cos(a) * r * 0.733,
      ],
      [0.186, 0.113, 0.174],
      [0, a, 0.296],
      8,
    );
  }
  m.ball(0xc72048, [0, 0.374, 0], [0.411, 0.083, 0.341], undefined, 20);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.314;
    const r = i === 2 ? 0.594 : 0.483;

    wildBerry(
      m,
      [r * Math.sin(a), i === 2 ? 0.321 : 0.366, r * Math.cos(a)],
      i % 2 ? 0.156 : 0.119,
      0x353681,
    );
  }
  strawberry(m, [0, 0.546, 0.048], 1.389);
  mintLeaves(m, [-0.198, 0.399, -0.155], 1.069);
};

const mash = (m: Mesh) => {
  plate(m);
  const color = 0xffebad;

  m.ball(color, [0, 0.107, 0], [0.721, 0.19, 0.706], undefined, 28);
  for (let i = 0; i < 10; i++) {
    const a = (i * TAU) / 10;

    m.ball(
      color,
      [Math.sin(a) * 0.561, 0.138, Math.cos(a) * 0.535],
      [0.253, 0.136, 0.208],
      [0, a, 0.186],
      12,
    );
  }
  for (let i = -2; i < 3; i++) {
    const d = i * i,
      h = 0.339 - 0.028 * d;

    m.ball(
      0xe7a342,
      [0.037, h - 0.052, 0.193 * i + 0.083],
      [0.54 - 0.058 * d, 0.077, 0.11],
      [0, 0, 0],
      14,
    );
    m.ball(
      color,
      [0, h, 0.193 * i],
      [0.61 - 0.063 * d, 0.096, 0.13],
      [0, 0, 0],
      16,
    );
  }
  meltedButter(m, [0.075, 0.424, -0.066], 0.36, 1.057);
  herbs(m, [-0.505, 0.266, 0.302], 0.542);
  herbs(m, [0.463, 0.272, 0.352], 0.546, 0.845);
  herbs(m, [0.309, 0.282, -0.369], 0.59, -0.75);
};

const mushroom = (m: Mesh, p: Vec, yaw: number, s: number) => {
  place(m, p, -0.92, yaw, s, () => {
    m.lathe(
      0xffdb94,
      [0, 0, 0],
      [
        [0, -0.173],
        [0.103, -0.173],
        [0.118, -0.121],
        [0.084, -0.003],
        [0.088, 0.086],
        [0, 0.142],
      ],
      undefined,
      12,
    );
    m.lathe(
      0x802d18,
      [0, 0, 0],
      [
        [0.07, 0.044],
        [0.194, 0.041],
        [0.211, 0.063],
        [0, 0.084],
      ],
      undefined,
      16,
    );
    m.lathe(
      0xc15b27,
      [0, 0, 0],
      [
        [0.189, 0.048],
        [0.221, 0.064],
        [0.205, 0.129],
        [0.157, 0.189],
        [0.089, 0.221],
        [0, 0.232],
      ],
      undefined,
      16,
    );
    m.ball(
      0xffae6a,
      [-0.064, 0.208, 0.052],
      [0.072, 0.02, 0.032],
      [0.378, 0.52, 0.392],
      8,
    );
  });
};

const mushrooms = (m: Mesh) => {
  plate(m);
  m.ball(0xffcf77, [0, 0.042, 0], [0.737, 0.095, 0.71], undefined, 32);
  for (let i = 0; i < 7; i++) {
    const a = (i * TAU) / 7 + 0.296;
    const x = Math.sin(a) * 0.537,
      z = Math.cos(a) * 0.537;

    mushroom(m, [x, 0.157, z], i % 2 ? 0.519 : -0.564, 0.992);
    if (i % 2 === 0) {
      herbs(m, [x - 0.158, 0.222, z + 0.11], 0.625, i);
    }
  }
  m.ball(milk, [0, 0.149, 0], [0.291, 0.124, 0.291]);
  pipe(m, milk, [0, 0.18, 0], 0.205, 0.143, 0.092, 1.618);
  herbs(m, [0.025, 0.307, -0.034], 0.94);
};

const friedPotatoes = (m: Mesh) => {
  plate(m);
  for (let i = 0; i < 15; i++) {
    const a = 2.4 * i;
    const r = Math.sqrt((i + 0.531) / 15);
    const center: Vec = [
      Math.sin(a) * r * 0.639,
      0.083 + 0.131 * (1 - r * r),
      Math.cos(a) * r * 0.594,
    ];

    place(m, center, 0.282 * Math.sin(i), a * 0.491, 1, () => {
      slice(
        m,
        POTATO,
        -0.076,
        0.152,
        i % 3 ? 0xee971f : 0xd27013,
        i % 3 ? 0xffcd46 : 0xfeb031,
      );
    });
  }
  place(m, [0, 0.327, 0.066], 0.139, -0.746, 1.053, () => {
    slice(m, POTATO, -0.073, 0.146, 0xe68c22, 0xffca52);
  });
  const caps: Vec[] = [
    [-0.483, 0.276, 0.15],
    [0.415, 0.29, 0.205],
    [0.31, 0.255, -0.377],
    [-0.33, 0.248, -0.328],
    [-0.083, 0.258, 0.466],
  ];

  caps.forEach((p, i) => {
    mushroom(m, p, i % 2 ? 0.485 : -0.685, 0.923);
    herbs(m, [p[0] + 0.145, p[1] + 0.025, p[2] + 0.091], 0.542, i);
  });
};

export const garnished = {
  sunnyPeas,
  hummus,
  berryCurd,
  mash,
  mushrooms,
  friedPotatoes,
};
