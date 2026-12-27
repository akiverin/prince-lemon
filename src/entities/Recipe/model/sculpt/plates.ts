import type { Mesh } from './mesh';

export const enamel = 0x2149ce;
export const milk = 0xfffcf0;
const gold = 0xffbd30;
const ink = 0x132f58;
const glazes: Record<string, number> = {
  shchi: 0x168492,
  porridge: 0x40a5ab,
  mushroomSoup: 0xf77a32,
  berryCurd: 0xeb3d58,
  hummus: 0xf55c30,
  bigSalad: 0x147881,
  nutSalad: 0xe44328,
  vinaigrette: 0xb62451,
  slaw: 0x329e71,
  beetSalad: 0xae2243,
  buckMush: 0xc96229,
  tomatoRice: 0xe54529,
  lemonRice: 0x228d87,
};

// The stripes share the silhouette's exact profile, so no extra torus meshes or depth fighting.
export const plate = (m: Mesh) => {
  m.lathe(
    milk,
    [0, 0, 0],
    [
      [0, -0.076],
      [0.44, -0.076],
      [0.46, -0.106, enamel],
      [0.5, -0.106, enamel],
      [0.53, -0.075],
      [0.7, -0.053],
      [0.89, -0.004],
      [0.975, 0.045],
      [0.993, 0.059, ink],
      [1, 0.08, ink],
      [0.997, 0.093, enamel],
      [0.978, 0.105, enamel],
      [0.965, 0.106],
      [0.954, 0.106],
      [0.947, 0.106, gold],
      [0.93, 0.105, gold],
      [0.924, 0.104],
      [0.899, 0.097],
      [0.89, 0.094, enamel],
      [0.873, 0.087, enamel],
      [0.862, 0.082],
      [0.718, 0.009],
      [0.655, 0],
      [0, 0],
    ],
    undefined,
    64,
  );
};

export const bowl = (m: Mesh, base: number, id = '') => {
  const color = glazes[id] ?? enamel;

  m.lathe(
    color,
    [0, 0, 0],
    [
      [0, -0.595],
      [0.342, -0.595],
      [0.367, -0.654, ink],
      [0.405, -0.662, ink],
      [0.45, -0.647],
      [0.465, -0.586],
      [0.625, -0.516],
      [0.797, -0.385],
      [0.915, -0.224],
      [0.946, -0.156],
      [0.951, -0.144, milk],
      [0.964, -0.102, milk],
      [0.968, -0.094],
      [0.99, -0.007],
      [0.997, 0.016, ink],
      [0.992, 0.04, ink],
      [0.975, 0.055, milk],
      [0.946, 0.053, milk],
      [0.929, 0.03, milk],
      [0.915, 0.027, base],
      [0.865, 0.04, base],
      [0, 0.04, base],
    ],
    undefined,
    56,
  );
  // A low-poly underglaze pattern follows the sloped wall, including the back.
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8,
      x = Math.sin(a),
      z = Math.cos(a);
    const long = i % 2 === 0;

    m.ball(
      long ? milk : gold,
      [0.871 * x, -0.29, 0.871 * z],
      long ? [0.089, 0.024, 0.021] : [0.033, 0.061, 0.024],
      [0.62, a, 0],
      6,
    );
  }
};
