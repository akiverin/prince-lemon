import {
  herbs,
  lemonWheel,
  mintLeaves,
  pipe,
  place,
  strawberry,
  wildBerry,
} from './garnishes';
import type { Mesh, Vec } from './mesh';
import { milk } from './plates';

const RIM = 0xc3e6ff;
const REFLECTION = 0xfaffff;

const handle = (m: Mesh, side: number) => {
  m.lathe(
    0xb7daff,
    [0.58 * side, 0.738, 0],
    [
      [0.263, 0],
      [0.284, -0.057],
      [0.344, -0.077],
      [0.39, -0.045],
      [0.407, 0],
      [0.391, 0.052],
      [0.339, 0.081],
      [0.282, 0.054],
      [0.263, 0],
    ],
    [Math.PI / 2, 0, 0],
    26,
  );
};

const straw = (m: Mesh, base: Vec, color: number, dir: number) => {
  const [x, y, z] = base;
  const joint: Vec = [x + dir * 0.143, y + 0.524, z];
  const tip: Vec = [x + dir * 0.486, y + 0.605, z];

  m.rod(color, base, joint, 0.044);
  m.ball(color, joint, [0.045, 0.045, 0.045], undefined, 8);
  m.rod(color, joint, tip, 0.044);
  m.rod(0x182b48, tip, [tip[0] + dir * 0.004, tip[1] + 0.001, z], 0.029);
};

const rim = (m: Mesh, y: number, r: number) => {
  m.lathe(
    RIM,
    [0, y, 0],
    [
      [r, -0.023],
      [r + 0.025, 0],
      [r + 0.019, 0.021],
      [r - 0.017, 0.025],
      [r - 0.028, 0],
    ],
    undefined,
    40,
  );
};

const glint = (m: Mesh, point: Vec, height: number, tilt: number) => {
  place(m, point, 0, -0.56, 1, () => {
    m.ball(REFLECTION, [0, 0, 0], [0.032, height, 0.022], [tilt, 0, 0], 10);
    m.ball(
      REFLECTION,
      [0, -height - 0.073, -(height + 0.073) * Math.tan(tilt)],
      [0.028, 0.047, 0.015],
      [tilt, 0, 0],
      8,
    );
  });
};

const bubbles = (m: Mesh, radius: number, slope: number, color: number) => {
  for (let i = 0; i < 13; i++) {
    const a = 2.4 * i;
    const h = 0.29 + (0.73 * ((i * 7) % 13)) / 13;
    const r = radius + h * slope;
    const s = i % 2 ? 0.026 : 0.046;

    m.ball(
      color,
      [Math.sin(a) * r, h, Math.cos(a) * r],
      [s, s * 1.1, 0.013],
      [slope, a, 0],
      8,
    );
  }
};

const goblet = (m: Mesh, base: number) => {
  m.lathe(
    RIM,
    [0, 0, 0],
    [
      [0, 0],
      [0.407, 0],
      [0.468, 0.027],
      [0.428, 0.067],
      [0.127, 0.094],
      [0.083, 0.132],
      [0.083, 0.394],
      [0.126, 0.458],
      [0.28, 0.481],
      [0.405, 0.565],
      [0.5, 0.68],
      [0.592, 0.876],
      [0.659, 1.158],
      [0.682, 1.396],
      [0, 1.341],
    ],
    undefined,
    38,
  );
  m.lathe(
    base,
    [0, 0, 0],
    [
      [0.247, 0.512],
      [0.421, 0.592],
      [0.532, 0.718],
      [0.607, 0.88],
      [0.661, 1.111],
      [0.682, 1.323],
      [0, 1.321],
    ],
    undefined,
    40,
  );
  m.lathe(
    0xfff9d1,
    [0, 0, 0],
    [
      [0.682, 1.311],
      [0.687, 1.36],
      [0.682, 1.393],
      [0, 1.409],
    ],
    undefined,
    40,
  );
  rim(m, 1.397, 0.679);
  glint(m, [-0.329, 0.976, 0.533], 0.145, 0.294);
  for (let i = 0; i < 13; i++) {
    const a = 2.4 * i;
    const h = 0.801 + (0.367 * ((i * 7) % 13)) / 13;
    const r = h < 0.88 ? 0.607 + (h - 0.88) * 0.46 : 0.607 + (h - 0.88) * 0.238;

    m.ball(
      0x7ab942,
      [Math.sin(a) * r, h, Math.cos(a) * r],
      [0.041, 0.018, 0.017],
      [0.22, a, 0.47],
      8,
    );
  }
  mintLeaves(m, [-0.119, 1.382, -0.065], 1.53, 0.26);
  lemonWheel(m, [0.458, 1.416, 0.398], 1.24, 0.26);
};

const appleSlice = (m: Mesh) => {
  place(m, [0.476, 1.171, 0.008], 1.024, 0.252, 1, () => {
    m.ball(0xe63a29, [0, 0, 0], [0.31, 0.065, 0.141], undefined, 16);
    m.ball(0xffefc8, [0, 0.023, -0.035], [0.299, 0.054, 0.125], undefined, 16);
    m.ball(
      0x82311c,
      [-0.079, 0.078, -0.049],
      [0.028, 0.011, 0.016],
      undefined,
      8,
    );
  });
};

export const lemonCream = (m: Mesh) => {
  m.lathe(
    0xffb025,
    [0, 0, 0],
    [
      [0, 0],
      [0.492, 0],
      [0.53, 0.025],
      [0.535, 0.086],
      [0.646, 0.727],
      [0.648, 0.784],
      [0, 0.798],
    ],
    undefined,
    38,
  );
  m.lathe(
    0xffde37,
    [0, 0, 0],
    [
      [0.539, 0.081],
      [0.648, 0.728],
      [0.633, 0.749],
    ],
    undefined,
    38,
  );
  glint(m, [-0.323, 0.466, 0.52], 0.164, 0.17);
  m.lathe(
    0xffefbe,
    [0, 0, 0],
    [
      [0.655, 0.738],
      [0.654, 0.808],
      [0.49, 0.886],
      [0.3, 1.082],
      [0, 1.3],
    ],
    undefined,
    36,
  );
  pipe(m, 0xfff0cc, [0, 0.734, 0], 0.52, 0.54, 0.163, 2.52, 0.71);
  lemonWheel(m, [0.364, 1.051, -0.251], 1, 0.376);
};

type Glass = {
  h: number;
  r: number;
  rimRadius: number;
  baseColor: number;
  band: number;
};
const GLASSES: Record<string, Glass> = {
  jelly: {
    h: 1.09,
    r: 0.549,
    rimRadius: 0.656,
    baseColor: 0xab1b49,
    band: 0.328,
  },
  lemonade: {
    h: 1.449,
    r: 0.421,
    rimRadius: 0.615,
    baseColor: 0xffbd14,
    band: 0.147,
  },
  shake: {
    h: 1.324,
    r: 0.524,
    rimRadius: 0.574,
    baseColor: 0x71be71,
    band: 0.147,
  },
  mors: {
    h: 1.324,
    r: 0.524,
    rimRadius: 0.574,
    baseColor: 0x961342,
    band: 0.328,
  },
};

const glass = (
  m: Mesh,
  base: number,
  { h, r, rimRadius, baseColor, band }: Glass,
) => {
  const slope = (rimRadius - r) / h;
  const lower = h * band;

  m.lathe(
    RIM,
    [0, 0, 0],
    [
      [0, 0],
      [r - 0.017, 0],
      [r, 0.031],
      [r + slope * 0.087, 0.087],
    ],
    undefined,
    40,
  );
  m.lathe(
    baseColor,
    [0, 0, 0],
    [
      [r + 0.087 * slope, 0.087],
      [r + slope * lower, lower],
    ],
    undefined,
    40,
  );
  m.lathe(
    base,
    [0, 0, 0],
    [
      [r + slope * lower, lower],
      [rimRadius, h - 0.015],
      [rimRadius - 0.033, h],
      [0, h + 0.012],
    ],
    undefined,
    40,
  );
  rim(m, h, rimRadius);
  const mid = h * 0.627;
  const distance = r + slope * mid;

  glint(m, [-0.53 * distance, mid, 0.847 * distance], 0.161 * h, slope);

  return slope;
};

const cranberry = (m: Mesh, h: number, r: number, slope: number) => {
  handle(m, -1);
  bubbles(m, r, slope, 0xfc7591);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.2566;

    wildBerry(
      m,
      [0.286 * Math.sin(a), h + 0.074, 0.286 * Math.cos(a)],
      0.138,
      i % 2 ? 0xbb184a : 0xdf274d,
    );
  }
  herbs(m, [-0.07, h + 0.163, 0.198], 0.91);
};

export const pourDrink = (
  m: Mesh,
  id: string,
  base: number,
  strawColor: number,
) => {
  if (id === 'lassi') {
    goblet(m, base);

    return;
  }
  const { h, r } = GLASSES[id];
  const slope = glass(m, base, GLASSES[id]);

  if (id === 'shake') {
    handle(m, 1);
    straw(m, [-0.126, h - 0.217, -0.17], strawColor, -1);
    m.lathe(
      milk,
      [0, h, 0],
      [
        [0.585, -0.046],
        [0.598, 0.024],
        [0.524, 0.064],
        [0, 0.091],
      ],
      undefined,
      36,
    );
    for (let i = 0; i < 10; i++) {
      const a = i * 0.6283;

      m.ball(
        milk,
        [0.521 * Math.sin(a), h - 0.025, 0.521 * Math.cos(a)],
        [0.186, i % 3 === 0 ? 0.179 : 0.114, 0.08],
        [0, a, 0],
        10,
      );
    }
    bubbles(m, r, slope, 0x299751);
    mintLeaves(m, [0.125, h + 0.069, 0.084], 1.24);
  } else if (id === 'jelly') {
    bubbles(m, r, slope, 0xff91a1);
    appleSlice(m);
    strawberry(m, [-0.267, h + 0.15, 0.131], 1.22);
    wildBerry(m, [0.13, h + 0.108, 0.291], 0.16, 0x343788);
    wildBerry(m, [0.34, h + 0.086, 0.211], 0.117, 0x3e4196);
    mintLeaves(m, [0.006, h + 0.026, -0.176], 1.071);
  } else {
    straw(m, [0.052, h - 0.201, -0.141], strawColor, 1);
    lemonWheel(m, [-0.349, h + 0.021, 0.391], 1.2, -0.53);
    if (id === 'lemonade') {
      for (const sign of [-1, 1]) {
        m.box(
          0xe0f3ff,
          [0.31 * sign, h - 0.028, -0.14],
          [0.138, 0.136, 0.144],
          [0.39, sign * 0.59, 0.18],
          0.29,
        );
      }
      bubbles(m, r, slope, milk);
      mintLeaves(m, [0.091, h + 0.017, 0.318], 1.16, -0.1);
    } else {
      cranberry(m, h, r, slope);
    }
  }
};
