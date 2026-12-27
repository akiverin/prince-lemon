import type { Mesh, Vec } from './mesh';

const TAU = 2 * Math.PI;
const MINT = 0x238346;
const LIME = 0x57ae40;

export type Outline = [x: number, z: number][];

// A beveled, filled outline lets the crust follow a hand-shaped slice.
export const slice = (
  m: Mesh,
  outline: Outline,
  base: number,
  height: number,
  crust: number,
  top: number,
  rim = 0.895,
) => {
  const count = outline.length;
  const profile = [
    [0, 0, -1, crust],
    [0.943, 0, -0.79, crust],
    [1, 0.151, -0.238, crust],
    [1, 0.843, 0.185, crust],
    [0.963, 1, 1, crust],
    [rim, 1, 1, crust],
    [rim, 1, 1, top],
    [0, 1.076, 1, top],
  ];

  profile.forEach(([scale, h, ny, color], k) => {
    outline.forEach(([x, z], i) => {
      const prev = outline[(i + count - 1) % count],
        next = outline[(i + 1) % count];
      const dx = next[1] - prev[1],
        dz = prev[0] - next[0];
      const f = Math.sqrt(1 - ny * ny) / (Math.hypot(dx, dz) || 1);
      const idx = m.coords.length / 7;

      m.coords.push(
        x * scale,
        base + h * height,
        z * scale,
        dx * f,
        ny,
        dz * f,
        color,
      );
      if (!k || k === 6) {
        return;
      }
      const last = i ? idx - 1 : idx + count - 1;

      if (k !== 1) {
        m.faces.push(last - count, idx - count, idx);
      }
      if (k !== profile.length - 1) {
        m.faces.push(last - count, idx, last);
      }
    });
  });
};

// Move an assembled ingredient as a unit, including its surface details and normals.
export const place = (
  m: Mesh,
  center: Vec,
  pitch: number,
  yaw: number,
  size: number,
  model: () => void,
) => {
  const values = m.coords;
  const start = values.length;

  model();
  const a = Math.cos(pitch),
    b = Math.sin(pitch),
    c = Math.cos(yaw),
    d = Math.sin(yaw);

  for (let i = start; i < values.length; i += 7) {
    for (const k of [i, i + 3]) {
      const x = values[k],
        y = values[k + 1],
        z = values[k + 2];
      const depth = b * y + a * z;

      values[k] = c * x + d * depth;
      values[k + 1] = a * y - b * z;
      values[k + 2] = c * depth - d * x;
    }
    for (let k = 0; k < 3; k++) {
      values[i + k] = values[i + k] * size + center[k];
    }
  }
};

// A tapered spiral for whipped cream, a curl of butter or the furrow in a dip.
export const pipe = (
  m: Mesh,
  color: number,
  center: Vec,
  radius: number,
  height: number,
  tube: number,
  turns: number,
  angle = 0,
) => {
  const count = Math.ceil(24 * turns);
  const sides = 8;
  const [x, y, z] = center;

  for (let i = 0; i <= count; i++) {
    const t = i / count,
      a = angle + TAU * turns * t;
    const c = Math.cos(a),
      s = Math.sin(a);
    const r = radius * (1 - t);
    const w = tube * Math.min(1, 0.06 + 16 * t, (1 - t) * 5);
    const h = height * (t + Math.pow(t, 12) * 0.28);

    for (let j = 0; j <= sides; j++) {
      const u = (TAU * j) / sides;
      const n = Math.cos(u),
        v = Math.sin(u);
      const idx = m.coords.length / 7;

      m.coords.push(
        x + (r + n * w) * c,
        y + h + v * w * 0.79,
        z + (r + n * w) * s,
        n * c,
        v,
        n * s,
        color,
      );
      if (i && j) {
        const above = idx - sides - 1;

        m.faces.push(above - 1, idx - 1, idx, above - 1, idx, above);
      }
    }
  }
};

export const herbs = (m: Mesh, p: Vec, size: number, yaw = 0) => {
  place(m, p, 0, yaw, size, () => {
    for (const sign of [-1, 1]) {
      m.ball(
        sign > 0 ? MINT : LIME,
        [sign * 0.109, 0.055, -0.02],
        [0.135, 0.03, 0.072],
        [0, 0.22 * sign, 0.5 * sign],
        8,
      );
    }
    m.ball(MINT, [0, 0.069, -0.061], [0.053, 0.027, 0.132], [0.68, 0, 0], 8);
  });
};

export const mintLeaves = (m: Mesh, p: Vec, size: number, yaw = 0) => {
  place(m, p, 0, yaw, size, () => {
    for (const sign of [-1, 1]) {
      const tip: Vec = [sign * 0.31, sign === 1 ? 0.21 : 0.285, -0.11];

      m.ball(
        sign > 0 ? LIME : MINT,
        [tip[0] * 0.52, tip[1] * 0.52, -0.054],
        [0.229, 0.042, 0.117],
        [0.28, sign * 0.28, sign * (sign === 1 ? 0.565 : 0.706)],
        12,
      );
      m.rod(
        0x125a40,
        [0, 0.022, 0],
        [tip[0] * 0.85, tip[1] * 0.95 + 0.023, tip[2] * 0.7],
        0.011,
      );
    }
  });
};

export const lemonWheel = (m: Mesh, p: Vec, size: number, yaw: number) => {
  place(m, p, 1.26, yaw, size, () => {
    m.lathe(
      0xffbe10,
      [0, 0, 0],
      [
        [0, -0.053],
        [0.267, -0.053],
        [0.29, -0.036],
        [0.29, 0.036],
        [0.267, 0.053],
        [0, 0.053],
      ],
      undefined,
      28,
    );
    for (const sign of [-1, 1]) {
      const h = sign * 0.056;

      m.lathe(
        0xfff8cf,
        [0, h, 0],
        [
          [0.254, 0],
          [0, 0],
        ],
        sign === 1 ? undefined : [Math.PI, 0, 0],
        28,
      );
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8;
        const idx = m.coords.length / 7;
        const shade = i % 2 ? 0xffcc11 : 0xffae0a;

        m.coords.push(
          0.026 * Math.cos(a),
          h * 1.065,
          0.026 * Math.sin(a),
          0,
          sign,
          0,
          shade,
        );
        for (let j = -1; j < 3; j++) {
          const u = a + (j - 0.5) * 0.231;

          m.coords.push(
            0.225 * Math.cos(u),
            h * 1.065,
            0.225 * Math.sin(u),
            0,
            sign,
            0,
            shade,
          );
          if (j >= 0) {
            m.faces.push(idx, idx + j + 1, idx + j + 2);
          }
        }
      }
    }
  });
};

export const wildBerry = (
  m: Mesh,
  [x, y, z]: Vec,
  radius: number,
  color: number,
) => {
  m.ball(color, [x, y, z], [radius, radius * 0.978, radius], undefined, 12);
  m.ball(
    0x271842,
    [x, y + radius * 0.944, z],
    [radius * 0.31, radius * 0.105, radius * 0.31],
    undefined,
    6,
  );
  m.ball(
    0xffedf6,
    [x - radius * 0.46, y + radius * 0.57, z + radius * 0.651],
    [radius * 0.2, radius * 0.116, radius * 0.16],
    undefined,
    6,
  );
};

export const strawberry = (m: Mesh, p: Vec, size: number) => {
  place(m, p, -0.41, -0.33, size, () => {
    m.lathe(
      0xf12b2a,
      [0, 0, 0],
      [
        [0, -0.212],
        [0.066, -0.186],
        [0.166, -0.044],
        [0.193, 0.057],
        [0.164, 0.132],
        [0.086, 0.158],
        [0, 0.143],
      ],
      undefined,
      16,
    );
    for (let i = 0; i < 5; i++) {
      const a = (i * TAU) / 5;

      m.ball(
        MINT,
        [0.09 * Math.sin(a), 0.159, 0.09 * Math.cos(a)],
        [0.06, 0.02, 0.116],
        [0.15, a, 0],
        8,
      );
    }
    for (let i = 0; i < 14; i++) {
      const a = (i * TAU) / 14;
      const r = i % 2 ? 0.193 : 0.146;

      m.ball(
        0xffde74,
        [r * Math.sin(a), i % 2 ? 0.044 : -0.074, r * Math.cos(a)],
        [0.014, 0.022, 0.014],
        undefined,
        6,
      );
    }
  });
};
