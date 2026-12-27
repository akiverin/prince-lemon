import type { Mesh } from './mesh';
export const enamel = 0x2556ca;
export const milk = 0xfffcf0;
const gold = 0xffbb38;

export const plate = (m: Mesh) => {
  m.lathe(
    milk,
    [0, 0, 0],
    [
      [0, -0.102],
      [0.53, -0.102],
      [0.75, -0.075],
      [0.96, 0.02],
      [1, 0.06],
      [1, 0.09],
      [0.96, 0.104],
      [0.91, 0.096],
      [0.77, 0.026],
      [0.68, 0],
      [0, 0],
    ],
    undefined,
    62,
  );
  m.ring(enamel, [0, 0.088, 0], 0.986, 0.019);
  m.ring(enamel, [0, 0.094, 0], 0.91, 0.012);
  m.ring(gold, [0, 0.102, 0], 0.947, 0.009);
  m.ring(enamel, [0, -0.096, 0], 0.52, 0.022);
};
export const bowl = (m: Mesh, base: number) => {
  m.lathe(
    enamel,
    [0, 0, 0],
    [
      [0, -0.68],
      [0.42, -0.68],
      [0.46, -0.65],
      [0.49, -0.59],
      [0.7, -0.51],
      [0.85, -0.35],
      [0.969, -0.12],
      [1, 0.014],
      [0.96, 0.026],
      [0, 0.015],
    ],
    undefined,
    60,
  );
  m.lathe(
    milk,
    [0, 0, 0],
    [
      [0.497, -0.59],
      [0.711, -0.51],
      [0.863, -0.35],
      [0.965, -0.16],
      [0.97, -0.13],
    ],
    undefined,
    60,
  );
  m.ring(milk, [0, 0.024, 0], 0.967, 0.036);
  m.ring(enamel, [0, 0.046, 0], 0.983, 0.019);
  m.ring(gold, [0, -0.12, 0], 0.97, 0.018);
  m.ring(enamel, [0, -0.32, 0], 0.88, 0.012);
  m.lathe(
    base,
    [0, 0, 0],
    [
      [0.944, 0.024],
      [0.91, 0.04],
      [0, 0.04],
    ],
    undefined,
    60,
  );
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12;

    m.ball(
      enamel,
      [Math.sin(a) * 0.918, -0.23, Math.cos(a) * 0.918],
      [0.04, 0.054, 0.02],
      [0, a, 0],
      8,
    );
  }
};
