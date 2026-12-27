import { herbs, mintLeaves, place, type Outline, slice } from './garnishes';
import type { Mesh, Vec } from './mesh';
import { milk } from './plates';
import { chickpea, meltedButter } from './sides';

const TAU = Math.PI * 2;
const CRUMB = 0xffd583;
const BAKED = 0xba561b;
const GOLD = 0xffb620;
const RED = 0xef341d;

const tomatoSlice = (
  m: Mesh,
  p: Vec,
  pitch: number,
  yaw: number,
  size: number,
) => {
  place(m, p, pitch, yaw, size, () => {
    m.lathe(
      RED,
      [0, 0, 0],
      [
        [0, -0.048],
        [0.207, -0.048],
        [0.228, -0.039],
        [0.228, 0.039],
        [0.207, 0.051],
        [0, 0.051],
      ],
      undefined,
      20,
    );
    m.lathe(
      0xff7241,
      [0, 0.052, 0],
      [
        [0.196, 0],
        [0, 0.003],
      ],
      undefined,
      20,
    );
    for (let i = 0; i < 3; i++) {
      const a = (i * TAU) / 3;

      m.ball(
        0xd92715,
        [0.111 * Math.sin(a), 0.053, 0.111 * Math.cos(a)],
        [0.086, 0.014, 0.063],
        [0, a, 0],
        8,
      );
      for (const dir of [-1, 1]) {
        const b = a + dir * 0.306;

        m.ball(
          0xffdf8b,
          [0.127 * Math.sin(b), 0.068, 0.127 * Math.cos(b)],
          [0.013, 0.006, 0.026],
          [0, b, 0],
          6,
        );
      }
    }
  });
};

const omelet = (m: Mesh) => {
  const folded: Outline = Array.from({ length: 21 }, (_, i) => {
    const a = (Math.PI * i) / 20;

    return [-0.772 * Math.cos(a), 0.287 - 0.785 * Math.sin(a)];
  });

  for (let i = 1; i < 13; i++) {
    folded.push([0.772 - (i * 1.544) / 13, 0.329 + Math.sin(i * 2.39) * 0.041]);
  }
  place(m, [0, 0.004, 0], 0, 0.196, 1, () => {
    slice(m, folded, 0, 0.124, 0xf38f1a, 0xffdc62);
    m.ball(0xffb321, [0, 0.142, -0.084], [0.758, 0.127, 0.384], [0, 0, 0], 24);
    place(m, [0, 0.223, -0.063], -0.153, 0, 0.988, () => {
      slice(m, folded, -0.039, 0.153, 0xffbb1d, 0xffd83d);
      for (let i = 0; i < 14; i++) {
        const a = i * 2.4,
          r = Math.sqrt((i + 0.38) / 14);

        m.ball(
          0xed861c,
          [Math.sin(a) * r * 0.556, 0.122, Math.cos(a) * r * 0.317 - 0.032],
          [0.061, 0.014, 0.029],
          [0, a * 1.35, 0],
          8,
        );
      }
      herbs(m, [-0.365, 0.108, -0.094], 0.533, 0.71);
      herbs(m, [0.232, 0.118, 0.044], 0.54, 0.259);
    });
    for (const dir of [-1, 1]) {
      herbs(m, [dir * 0.27, 0.138, 0.354], 0.616, dir * 0.822);
    }
    herbs(m, [-0.263, 0.013, 0.54], 0.408);
  });
};

const friedEgg = (m: Mesh) => {
  const white: Outline = Array.from({ length: 48 }, (_, i) => {
    const a = (i * TAU) / 48;
    const r = 1 + 0.048 * Math.sin(a * 7) + 0.029 * Math.cos(a * 4);

    return [0.719 * Math.cos(a) * r, 0.464 * Math.sin(a) * r];
  });

  for (let i = -1; i <= 1; i++) {
    tomatoSlice(
      m,
      [i * 0.417, 0.117, -0.511 + 0.167 * i * i],
      0.446,
      i * 0.236,
      1.058,
    );
  }
  place(m, [0, 0.007, 0.093], 0, 0.143, 1, () => {
    slice(m, white, 0, 0.046, 0xb66018, milk, 0.975);
    slice(m, white, 0.032, 0.078, milk, milk);
    for (const dir of [-1, 1]) {
      const x = dir * 0.278;

      m.ball(milk, [x, 0.112, 0], [0.374, 0.043, 0.344], undefined, 14);
      m.ball(0xf8860d, [x, 0.14, 0], [0.244, 0.073, 0.239], undefined, 16);
      m.ball(0xffc115, [x, 0.163, 0], [0.232, 0.193, 0.23], undefined, 22);
      m.ball(
        0xfffec8,
        [x - 0.121, 0.317, 0.049],
        [0.058, 0.018, 0.034],
        [0.182, -0.412, 0.524],
        10,
      );
    }
    herbs(m, [-0.501, 0.111, 0.219], 0.468);
    herbs(m, [0.515, 0.111, -0.183], 0.478, 1.288);
    herbs(m, [0.066, 0.111, 0.321], 0.382, 0.382);
  });
};

const BREAD: Outline = [
  [-0.478, -0.326],
  [-0.548, -0.377],
  [-0.572, -0.441],
  [-0.535, -0.503],
  [-0.369, -0.572],
  [-0.19, -0.591],
  [0, -0.574],
  [0.192, -0.601],
  [0.364, -0.581],
  [0.51, -0.528],
  [0.568, -0.461],
  [0.552, -0.376],
  [0.478, -0.326],
  [0.478, 0.421],
  [0.438, 0.47],
  [-0.438, 0.47],
  [-0.478, 0.421],
];
const TOAST: Outline = [
  [-0.512, -0.436],
  [-0.474, -0.493],
  [0.475, -0.493],
  [0.512, -0.452],
  [0.512, 0.451],
  [0.474, 0.493],
  [-0.475, 0.493],
  [-0.512, 0.451],
];

const tomatoToast = (m: Mesh) => {
  place(m, [0, 0.005, 0], 0, -0.431, 1.106, () => {
    slice(m, BREAD, 0, 0.179, BAKED, CRUMB);
    for (let i = 0; i < 4; i++) {
      tomatoSlice(
        m,
        [i % 2 ? 0.192 : -0.192, 0.234 + i * 0.031, i >= 2 ? 0.13 : -0.216],
        0.118,
        i * 1.47,
        1.006,
      );
    }
    mintLeaves(m, [-0.034, 0.318, -0.016], 0.91, 0.161);
    herbs(m, [0.341, 0.351, 0.236], 0.356);
  });
};

const frenchToast = (m: Mesh) => {
  place(m, [-0.052, 0.005, 0.016], 0, 0.18, 1, () => {
    slice(m, TOAST, 0, 0.156, BAKED, GOLD);
  });
  place(m, [0.046, 0.161, -0.031], 0, -0.427, 0.992, () => {
    slice(m, TOAST, 0, 0.178, 0xd66e20, 0xffb641);
    for (let i = -2; i < 3; i++) {
      m.ball(
        0xe4891e,
        [0, 0.192, i * 0.143],
        [0.303 - 0.013 * i * i, 0.011, 0.024],
        [0, 0.103, 0],
        10,
      );
    }
    for (let i = 0; i < 6; i++) {
      const a = (i * TAU) / 6;

      m.ball(
        0xffdf77,
        [0.19 * Math.sin(a), 0.197, 0.172 * Math.cos(a)],
        [0.068, 0.021, i % 2 ? 0.153 : 0.186],
        [0, a, 0],
        10,
      );
    }
    meltedButter(m, [0, 0.218, -0.047], 0.232, 0.967);
  });
  for (let i = 0; i < 5; i++) {
    m.ball(
      BAKED,
      [0.605 + 0.083 * Math.sin(i * 2), 0.047, 0.293 - 0.072 * i],
      [0.024, 0.024, 0.018],
      undefined,
      6,
    );
  }
};

const stitch = (
  m: Mesh,
  idx: number,
  stride: number,
  column: number,
  row: number,
) => {
  if (column && row) {
    const prev = idx - stride;

    m.faces.push(prev - 1, prev, idx, prev - 1, idx, idx - 1);
  }
};

const wrap = (m: Mesh) => {
  const count = 36;

  for (let k = 0; k < 6; k++) {
    for (let i = 0; i <= count; i++) {
      const a = (i * TAU) / count;
      const x = Math.cos(a),
        z = Math.sin(a);
      const fold = 0.142 * Math.sin(a * 2 + 0.228) - 0.036 * z;
      const top = 0.316 + fold;
      const y = [-0.561, -0.542, -0.138, top - 0.021, top, top - 0.243][k];
      const radius = [0, 0.198, 0.377, 0.503, 0.442, 0.371][k];
      const idx = m.coords.length / 7;
      const d = k >= 4 ? -1 : 1;

      m.coords.push(
        x * radius,
        y,
        z * radius * 0.721,
        x * d,
        k === 4 ? 0.624 : -0.194,
        z * d,
        k > 3 ? 0xcb6819 : CRUMB,
      );
      stitch(m, idx, count + 1, i, k);
    }
  }
};
const foldedEdge = (m: Mesh) => {
  // The outer flap crosses the front of the wrap and tucks into the seam.
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i <= 15; i++) {
      const a = (i / 15) * Math.PI;
      const x = Math.cos(a),
        z = Math.sin(a);
      const h = 0.312 + 0.167 * x - 0.376 * z;
      const y = [-0.529, -0.356, h - 0.064, h - 0.028, h - 0.055][row];
      const r =
        (y < -0.138
          ? 0.198 + (y + 0.542) * 0.444
          : 0.377 + (y + 0.138) * 0.262) +
        [0.002, 0.015, 0.058, 0.062, 0.009][row] * Math.min(1, z * 2.7);
      const idx = m.coords.length / 7;

      m.coords.push(
        x * r,
        y,
        z * r * 0.728,
        x,
        row < 3 ? -0.312 : 0.812,
        z,
        row === 4 ? BAKED : 0xffdc84,
      );
      stitch(m, idx, 16, i, row);
    }
  }
};
const scorchMarks = (m: Mesh) => {
  for (let i = 0; i < 21; i++) {
    const a = i * 2.39996,
      y = -0.459 + (0.548 * (i % 5)) / 5;
    const radius =
      y < -0.138 ? 0.198 + (y + 0.542) * 0.444 : 0.377 + (y + 0.138) * 0.288;

    m.ball(
      BAKED,
      [
        Math.cos(a) * radius,
        y,
        Math.sin(a) * radius * (Math.sin(a) > 0 ? 0.765 : 0.72),
      ],
      [0.021, 0.021, 0.067],
      [0, -a, 0.213],
      8,
    );
  }
};
const pitaPocket = (m: Mesh) => {
  // A folded pita tapers to a closed point. The uneven top opens onto the stuffing.
  place(m, [0, 0.594, 0], 0.117, -0.392, 1.066, () => {
    wrap(m);
    foldedEdge(m);
    scorchMarks(m);
    m.ball(0x398736, [0, 0.277, 0], [0.444, 0.132, 0.282], undefined, 16);
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8;
      const x = 0.324 * Math.cos(a),
        z = 0.183 * Math.sin(a);

      m.ball(
        0x47a044,
        [x, 0.401, z],
        [0.214, 0.102, 0.107],
        [0, -a, 0.372],
        10,
      );
      if (i % 2) {
        m.ball(
          milk,
          [x * 0.816, 0.472, z * 0.83],
          [0.156, 0.124, 0.143],
          undefined,
          10,
        );
      } else {
        chickpea(m, [x * 0.858, 0.496, z * 0.872], a, 0.976);
      }
    }
    chickpea(m, [0, 0.467, 0], 0.361, 0.898);
    herbs(m, [0.115, 0.548, 0.06], 0.676);
  });
};

const crispyPita = (m: Mesh) => {
  const half: Outline = Array.from({ length: 23 }, (_, i) => {
    const a = (Math.PI * i) / 22;

    return [-0.652 * Math.cos(a), 0.236 - 0.568 * Math.sin(a)];
  });

  for (const dir of [-1, 1]) {
    place(
      m,
      [0, 0.006, dir * 0.349],
      0,
      dir > 0 ? Math.PI - 0.387 : -0.367,
      1,
      () => {
        slice(m, half, 0, 0.096, BAKED, CRUMB);
        for (let i = -1; i < 2; i++) {
          chickpea(m, [i * 0.404, 0.178, 0.171], 0.38 * i, 0.774);
        }
        tomatoSlice(m, [-0.242, 0.237, 0.168], 0.393, 0.19, 0.875);
        tomatoSlice(m, [0.226, 0.231, 0.178], 0.377, -0.22, 0.832);
        place(m, [0, 0.202, -0.142], -0.382, 0, 0.95, () => {
          slice(m, half, 0, 0.089, 0xd77829, CRUMB);
          for (let i = -1; i <= 1; i++) {
            m.ball(
              0xbf6729,
              [i * 0.302, 0.096, 0.062 * i],
              [0.029, 0.013, 0.089],
              [0, 0.413, 0],
              8,
            );
          }
        });
      },
    );
  }
  mintLeaves(m, [0.038, 0.297, 0.061], 0.752, 0.229);
};

export const breakfast = {
  omelet,
  friedEgg,
  tomatoToast,
  frenchToast,
  pitaPocket,
  crispyPita,
};
