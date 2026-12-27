import type { Mesh, Vec } from './mesh';

const CREAM = 0xfffbec;
const BAKED = 0xd87425;
const HONEY = 0xffb73b;
const CRUMB = 0xffdf93;
const JAM = 0xd22248;
const RED = 0xf9412b;
const LEAF = 0x56b83c;
const GREEN = 0x278249;
const BERRY = 0x3b4599;
const TAU = 2 * Math.PI;

const around = (
  count: number,
  draw: (angle: number, index: number) => void,
) => {
  for (let i = 0; i < count; i++) {
    draw((i * TAU) / count, i);
  }
};

const mint = (m: Mesh, [x, y, z]: Vec, size = 1) => {
  for (const side of [-1, 1]) {
    const length = 0.18 * size;
    const tip: Vec = [
      x + side * length * 1.14,
      y + length * 0.93,
      z - length * 0.9,
    ];

    m.ball(
      side > 0 ? LEAF : GREEN,
      [(x + tip[0]) / 2, (y + tip[1]) / 2, (z + tip[2]) / 2],
      [length * 0.5, 0.027 * size, length],
      [0.6, -side * 0.9, 0],
      10,
    );
    m.rod(
      0xaadb54,
      [x, y, z],
      [tip[0], tip[1] + 0.022 * size, tip[2]],
      0.008 * size,
    );
  }
};

const berry = (m: Mesh, center: Vec, radius: number, color = BERRY) => {
  const [x, y, z] = center;

  m.ball(color, center, [radius, radius, radius], undefined, 12);
  m.ball(
    color === BERRY ? 0x1b2353 : 0x861437,
    [x, y + radius * 0.92, z],
    [radius * 0.32, radius * 0.13, radius * 0.32],
    undefined,
    8,
  );
};

const strawberry = (m: Mesh, [x, y, z]: Vec) => {
  m.lathe(
    RED,
    [x, y, z],
    [
      [0, -0.145],
      [0.037, -0.139],
      [0.115, -0.04],
      [0.134, 0.042],
      [0.117, 0.092],
      [0.07, 0.115],
      [0, 0.105],
    ],
    undefined,
    16,
  );
  around(5, (a) => {
    m.ball(
      GREEN,
      [x + 0.052 * Math.sin(a), y + 0.107, z + 0.052 * Math.cos(a)],
      [0.034, 0.017, 0.069],
      [0.14, a, 0],
      8,
    );
  });
  around(7, (a) => {
    for (const step of [-1, 1]) {
      const angle = a + step * 0.23;
      const r = step === 1 ? 0.133 : 0.113;

      m.ball(
        0xffdc67,
        [x + r * Math.sin(angle), y + 0.041 * step, z + r * Math.cos(angle)],
        [0.01, 0.017, 0.01],
        undefined,
        6,
      );
    }
  });
};

const cream = (m: Mesh, [x, y, z]: Vec, r: number) => {
  m.lathe(
    CREAM,
    [x, y, z],
    [
      [0, 0],
      [r * 0.84, 0],
      [r, 0.19 * r],
      [r * 0.91, r * 0.36],
      [r * 0.65, r * 0.41],
      [r * 0.78, r * 0.51],
      [r * 0.68, r * 0.67],
      [r * 0.32, r * 0.72],
      [r * 0.39, r * 0.8],
      [0, 1.09 * r],
    ],
    undefined,
    22,
  );
};

const fruit = (m: Mesh, [x, y, z]: Vec) => {
  strawberry(m, [x + 0.03, y + 0.124, z]);
  berry(m, [x - 0.143, y + 0.088, z + 0.072], 0.098);
  berry(m, [x + 0.194, y + 0.076, z + 0.035], 0.084);
  mint(m, [x - 0.06, y + 0.144, z - 0.047], 0.87);
};

const pancake = (
  m: Mesh,
  [x, y, z]: Vec,
  r: number,
  h: number,
  topping: boolean,
) => {
  m.lathe(
    CRUMB,
    [x, y, z],
    [
      [0, 0],
      [r * 0.88, 0],
      [r, 0.28 * h],
      [r, 0.74 * h],
      [r * 0.9, h],
      [0, h],
    ],
    undefined,
    26,
  );
  m.ball(
    BAKED,
    [x, y + h * 0.87, z],
    [r * 0.945, h * 0.26, r * 0.945],
    undefined,
    22,
  );
  if (!topping) {
    return;
  }
  around(18, (a, i) => {
    const d = r * (0.44 + 0.37 * Math.abs(Math.cos(i * 1.85)));
    const s = r * (i % 3 === 1 ? 0.061 : 0.038);

    m.ball(
      i % 4 === 0 ? BAKED : HONEY,
      [
        x + d * Math.sin(a),
        y + h * (0.875 + 0.26 * Math.sqrt(1 - (d / r) ** 2)),
        z + d * Math.cos(a),
      ],
      [s, 0.009, s * 0.79],
      undefined,
      8,
    );
  });
};

const appleFan = (m: Mesh, [x, y, z]: Vec, radius: number) => {
  for (const side of [-1, 0, 1]) {
    const offset = z + side * radius * 0.37;
    const turn: Vec = [-0.36, side * 0.195, 0];

    m.ball(RED, [x, y, offset], [radius, 0.087, 0.126], turn);
    m.ball(
      0xffedaf,
      [x, y + 0.027, offset - 0.023],
      [radius * 0.96, 0.079, 0.112],
      turn,
    );
    m.ball(
      0x814126,
      [x, y + 0.105, offset - 0.019],
      [0.031, 0.009, 0.012],
      [0, 0.38 + side * 0.15, 0],
      8,
    );
  }
};

const casserole = (m: Mesh, base: number, shell: number) => {
  m.box(BAKED, [0, 0.056, 0], [0.54, 0.055, 0.47]);
  m.box(base, [0, 0.26, 0], [0.54, 0.184, 0.47], undefined, 0.16);
  m.box(shell, [0, 0.47, 0], [0.549, 0.06, 0.478], undefined, 0.52);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const y = 0.145 + (i % 3) * 0.088;

      m.ball(
        shell,
        [i * 0.12 - 0.43, y, side * 0.465],
        [0.029, 0.022, 0.016],
        [0, 0, i],
        8,
      );
      m.ball(
        shell,
        [side * 0.536, y, i * 0.105 - 0.35],
        [0.015, 0.024, 0.028],
        [i, 0, 0],
        8,
      );
    }
  }
};

const frame = ([x, y, z]: Vec, angle: number) => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);

  return (u: number, v: number, w: number): Vec => [
    x + u * c + w * s,
    y + v,
    z - u * s + w * c,
  ];
};

const dill = (m: Mesh, center: Vec, angle: number) => {
  const point = frame(center, angle);

  m.rod(GREEN, center, point(0, 0.135, 0.29), 0.012);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const t = i * 0.079;

      m.rod(
        i === 0 ? GREEN : LEAF,
        point(0, t * 0.46, t),
        point(side * (0.125 - t * 0.39), 0.073 + t * 0.46, 0.125 + t),
        0.012,
      );
    }
  }
};

const butter = (m: Mesh, center: Vec) => {
  m.box(0xffd436, center, [0.132, 0.043, 0.112], [0, 0.39, 0], 0.46);
};

const cutlets = (m: Mesh, color: number, crust: number) => {
  for (const i of [-1, 0, 1]) {
    const angle = 2.09 + 0.094 * i;
    const point = frame([i * 0.226 - 0.017, 0, i * 0.376 + 0.024], angle);

    m.ball(crust, point(0, 0.129, 0), [0.223, 0.142, 0.392], [0, angle, 0], 24);
    m.ball(color, point(0, 0.178, 0), [0.213, 0.119, 0.377], [0, angle, 0], 20);
    around(14, (a, j) => {
      const distance = 0.27 + 0.59 * Math.abs(Math.sin(j * 2));
      const x = 0.21 * distance * Math.sin(a);
      const z = 0.37 * distance * Math.cos(a);
      const h = 0.179 + 0.119 * Math.sqrt(1 - distance ** 2);

      m.ball(
        j % 3 === 1 ? CRUMB : crust,
        point(x, h, z),
        [0.018, 0.009, 0.032],
        [0, angle + j, 0],
        8,
      );
    });
  }
};

const braid = (
  m: Mesh,
  point: ReturnType<typeof frame>,
  angle: number,
  start: number,
  end: number,
) => {
  for (let i = start; i < end; i++) {
    const z = i * 0.075;
    const side = i % 2 === 0 ? 1 : -1;

    m.ball(
      i % 2 === 0 ? HONEY : 0xf59926,
      point(side * 0.025, 0.246 + 0.034 * Math.cos(z * 4), z),
      [0.049, 0.039, 0.079],
      [0, angle + side * 0.54, 0],
      12,
    );
  }
};

export const specialties: Record<string, (m: Mesh) => void> = {
  blini: (m) => {
    for (let i = 0; i < 6; i++) {
      pancake(
        m,
        [Math.sin(i * 4) * 0.022, i * 0.076, Math.cos(i * 4) * 0.021],
        0.693,
        0.078,
        i === 5,
      );
    }
    cream(m, [0, 0.46, 0], 0.277);
    fruit(m, [0, 0.621, 0.06]);
    berry(m, [-0.37, 0.542, -0.07], 0.077);
    berry(m, [0.34, 0.547, 0.18], 0.079, JAM);
    berry(m, [0.28, 0.07, 0.697], 0.078);
    berry(m, [0.419, 0.087, 0.626], 0.086, JAM);
  },
  syrniki: (m) => {
    around(4, (a) => {
      pancake(
        m,
        [0.46 * Math.sin(a + 0.76), 0, 0.46 * Math.cos(a + 0.76)],
        0.314,
        0.225,
        true,
      );
    });
    cream(m, [0, 0.16, 0], 0.262);
    fruit(m, [0, 0.304, 0.043]);
    berry(m, [-0.44, 0.321, 0.23], 0.079, JAM);
    berry(m, [0.356, 0.317, -0.24], 0.082);
  },
  charlotte: (m) => {
    casserole(m, 0xffcc65, BAKED);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        m.ball(
          0xffefb7,
          [i * 0.32 - 0.318, 0.22 + 0.066 * (i % 2), side * 0.466],
          [0.137, 0.041, 0.016],
          [0, 0, i % 2 ? 0.39 : -0.35],
          12,
        );
        m.ball(
          0xffefb7,
          [side * 0.534, 0.3 - 0.054 * (i % 2), i * 0.27 - 0.27],
          [0.016, 0.04, 0.107],
          [0.28, 0, 0],
          12,
        );
      }
    }
    appleFan(m, [0, 0.604, 0], 0.43);
    mint(m, [0.09, 0.655, -0.23], 0.76);
    for (let i = 0; i < 9; i++) {
      m.ball(
        CREAM,
        [0.423 * Math.sin(i * 1.3), 0.53, 0.356 * (i % 2 ? 1 : -1)],
        [0.021, 0.008, 0.017],
        undefined,
        8,
      );
    }
  },
  zapekanka: (m) => {
    casserole(m, CRUMB, HONEY);
    m.ball(JAM, [0, 0.526, 0], [0.411, 0.046, 0.506], undefined, 22);
    for (const side of [-1, 1]) {
      m.ball(JAM, [side * 0.136, 0.457, side * 0.469], [0.084, 0.089, 0.043]);
      m.ball(JAM, [side * 0.134, 0.359, side * 0.47], [0.055, 0.17, 0.033]);
      m.ball(JAM, [-side * 0.072, 0.424, side * 0.47], [0.035, 0.111, 0.039]);
    }
    fruit(m, [-0.079, 0.569, 0]);
    berry(m, [0.161, 0.632, 0.194], 0.09, JAM);
    berry(m, [0.143, 0.632, -0.122], 0.097);
  },
  oladyi: (m) => {
    around(3, (a) => {
      const angle = a + 0.36;
      const point: Vec = [0.406 * Math.sin(angle), 0, 0.406 * Math.cos(angle)];

      pancake(m, point, 0.34, 0.128, false);
      pancake(m, [point[0] - 0.021, 0.13, point[2]], 0.327, 0.116, true);
    });
    appleFan(m, [0, 0.318, 0], 0.316);
    mint(m, [-0.09, 0.393, 0.084], 0.72);
    berry(m, [0.268, 0.301, 0.315], 0.073, JAM);
    berry(m, [0.143, 0.317, 0.418], 0.086, JAM);
  },
  pelmeni: (m) => {
    around(7, (a, i) => {
      const point = frame(
        [0.516 * Math.sin(a), 0.141, 0.516 * Math.cos(a)],
        a + 0.13 * Math.cos(i * 11),
      );
      const angle = a + 0.13 * Math.cos(i * 11);

      m.lathe(
        0xffd478,
        point(0, -0.018, 0),
        [
          [0.064, -0.008],
          [0.098, -0.057],
          [0.167, -0.062],
          [0.203, 0.004],
          [0.225, 0.034],
          [0.22, 0.065],
          [0.174, 0.067],
          [0.097, 0.053],
          [0.064, -0.008],
        ],
        [0.51, angle, 0],
        22,
      );
      m.ball(
        0xffebac,
        point(0, 0.018, 0.105),
        [0.182, 0.117, 0.116],
        [0.174, angle, 0],
        16,
      );
      m.ball(
        0xffedae,
        point(0, 0.126, -0.142),
        [0.054, 0.036, 0.063],
        [0.68, angle, 0],
        10,
      );
    });
    cream(m, [0, 0.004, 0], 0.28);
    dill(m, [0.018, 0.237, 0.1], -2.63);
    dill(m, [0, 0.242, 0.09], 2.5);
    around(7, (a, i) => {
      m.ball(
        GREEN,
        [0.632 * Math.sin(a), 0.274, 0.632 * Math.cos(a)],
        [0.012, 0.009, 0.037],
        [0.06, a + i, 0],
        8,
      );
    });
  },
  patties: (m) => {
    cutlets(m, 0xc26127, 0x863c1c);
    dill(m, [-0.039, 0.293, 0.072], 2.34);
    dill(m, [-0.039, 0.293, 0.072], -2.55);
    for (let i = 0; i < 3; i++) {
      const center: Vec = [0.319 + 0.151 * i, 0.058, -0.54 + 0.141 * i];

      m.ball(0x31894b, center, [0.191, 0.063, 0.183], [0.18, 0.17, -0.38]);
      m.ball(
        0xbada69,
        [center[0], 0.077, center[2]],
        [0.178, 0.063, 0.168],
        [0.18, 0.17, -0.38],
      );
    }
  },
  pirogi: (m) => {
    const angle = 2.24;
    const whole = frame([-0.165, 0.247, -0.208], angle);
    const front = frame([0.138, 0.246, 0.234], angle);

    m.lathe(
      BAKED,
      whole(0, 0, 0),
      [
        [0, -0.631],
        [0.144, -0.538],
        [0.238, -0.35],
        [0.26, -0.09],
        [0.26, 0.09],
        [0.237, 0.36],
        [0.14, 0.543],
        [0, 0.631],
      ],
      [Math.PI / 2, angle, 0],
      28,
    );
    m.lathe(
      HONEY,
      whole(0, 0.042, 0),
      [
        [0, -0.636],
        [0.141, -0.546],
        [0.237, -0.35],
        [0.261, -0.09],
        [0.261, 0.09],
        [0.237, 0.36],
        [0.14, 0.55],
        [0, 0.637],
      ],
      [Math.PI / 2, angle, 0],
      28,
    );
    braid(m, whole, angle, -6, 7);
    m.lathe(
      0xef9129,
      front(0, 0, 0),
      [
        [0, -0.307],
        [0.26, -0.307],
        [0.269, -0.148],
        [0.239, 0.24],
        [0.142, 0.46],
        [0, 0.55],
      ],
      [Math.PI / 2, angle, 0],
      28,
    );
    braid(m, front, angle, -3, 6);
    m.ball(
      CRUMB,
      front(0, 0, -0.306),
      [0.245, 0.245, 0.025],
      [0, angle, 0],
      22,
    );
    m.ball(
      0xd19827,
      front(0, -0.014, -0.33),
      [0.198, 0.145, 0.026],
      [0, angle, 0],
    );
    around(12, (a, i) => {
      const r = 0.58 + 0.28 * Math.cos(i * 2);

      m.ball(
        i % 3 === 0 ? 0xffca4e : 0xacb646,
        front(
          0.142 * r * Math.sin(a),
          -0.019 + 0.121 * r * Math.cos(a),
          -0.352,
        ),
        [0.069, 0.03, 0.023],
        [0, angle, i * 0.53],
        10,
      );
    });
  },
  vatrushka: (m) => {
    m.lathe(
      BAKED,
      [0, 0, 0],
      [
        [0, 0],
        [0.606, 0],
        [0.707, 0.065],
        [0.735, 0.144],
        [0, 0.173],
      ],
    );
    m.lathe(
      0xffa126,
      [0, 0, 0],
      [
        [0, 0.084],
        [0.627, 0.074],
        [0.754, 0.132],
        [0.76, 0.234],
        [0.691, 0.325],
        [0.604, 0.358],
        [0.516, 0.328],
        [0.481, 0.251],
        [0, 0.234],
      ],
    );
    m.ball(0xffe9ac, [0, 0.251, 0], [0.531, 0.063, 0.531], undefined, 34);
    around(25, (a, i) => {
      const r = 0.449 * Math.abs(Math.cos(i * 2.12));

      m.ball(
        i % 3 === 0 ? 0xffcb69 : CREAM,
        [
          r * Math.sin(a),
          0.25 + 0.063 * Math.sqrt(1 - (r / 0.531) ** 2),
          r * Math.cos(a),
        ],
        [0.046, 0.014, 0.034],
        [0, a, 0],
        8,
      );
    });
    around(14, (a) => {
      m.ball(
        0xdf791f,
        [0.652 * Math.sin(a), 0.342, 0.652 * Math.cos(a)],
        [0.034, 0.011, 0.092],
        [0.27, a + 0.52, 0],
        10,
      );
    });
    berry(m, [-0.093, 0.387, 0.041], 0.091, JAM);
    berry(m, [0.059, 0.38, 0.12], 0.081, JAM);
    berry(m, [0.064, 0.39, -0.067], 0.093, JAM);
    mint(m, [-0.012, 0.384, -0.019], 1.25);
  },
  bakedApple: (m) => {
    m.lathe(
      0xe42e23,
      [0, 0, 0],
      [
        [0, 0.052],
        [0.204, 0.008],
        [0.314, 0.032],
        [0.449, 0.134],
        [0.531, 0.318],
        [0.568, 0.539],
        [0.522, 0.719],
        [0.445, 0.786],
        [0.38, 0.746],
        [0.342, 0.669],
        [0, 0.559],
      ],
      undefined,
      38,
    );
    m.ring(0xfd7624, [0, 0.755, 0], 0.41, 0.041);
    m.ball(CRUMB, [0, 0.686, 0], [0.399, 0.13, 0.399], undefined, 26);
    cream(m, [0, 0.756, 0], 0.332);
    berry(m, [-0.152, 0.915, 0.125], 0.099, JAM);
    berry(m, [0.068, 0.919, 0.184], 0.102, JAM);
    berry(m, [0.174, 0.93, -0.006], 0.093, BERRY);
    mint(m, [-0.044, 0.962, -0.045], 1.21);
    berry(m, [-0.244, 0.093, 0.61], 0.099, JAM);
    berry(m, [-0.083, 0.074, 0.673], 0.079, BERRY);
  },
  krupenik: (m) => {
    casserole(m, 0xe2a35a, 0xc3672b);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 14; i++) {
        const y = 0.239 + 0.087 * Math.cos(i * 2.3);

        m.ball(
          i % 3 === 0 ? CRUMB : 0x9b4a28,
          [i * 0.072 - 0.47, y, side * 0.461],
          [0.058, 0.031, 0.021],
          [0, 0, i * 0.42],
          8,
        );
        m.ball(
          i % 4 === 0 ? CRUMB : 0x8d4227,
          [side * 0.532, y, i * 0.059 - 0.37],
          [0.021, 0.034, 0.041],
          [i * 0.58, 0, 0],
          8,
        );
      }
    }
    for (let i = 0; i < 13; i++) {
      m.ball(
        i % 2 === 0 ? 0xd37d37 : 0x9f4b26,
        [0.412 * Math.cos(i * 2), 0.53, 0.385 * Math.sin(i * 2)],
        [0.042, 0.012, 0.023],
        [0, i * 0.62, 0],
        8,
      );
    }
    cream(m, [-0.146, 0.531, -0.066], 0.244);
    butter(m, [0.13, 0.564, 0.164]);
  },
  golubtsy: (m) => {
    m.ball(0xe95122, [0, 0.032, 0], [0.786, 0.051, 0.726], undefined, 30);
    for (const i of [-1, 0, 1]) {
      const angle = 2.13;
      const point = frame([i * 0.222, 0, i * 0.356], angle);

      m.box(
        0x79b432,
        point(0, 0.213, 0),
        [0.212, 0.174, 0.429],
        [0, angle, 0],
        0.94,
      );
      m.box(
        0xaed94c,
        point(0, 0.229, 0),
        [0.215, 0.179, 0.319],
        [0, angle + 0.061, 0],
        0.88,
      );
      m.ball(
        0xd7ed7b,
        point(0, 0.403, 0),
        [0.027, 0.015, 0.248],
        [0, angle + 0.05, 0],
        14,
      );
      for (const side of [-1, 1]) {
        for (const j of [-1, 0, 1]) {
          m.ball(
            0xd1ed74,
            point(side * 0.071, 0.381, j * 0.129 + 0.033),
            [0.016, 0.018, 0.097],
            [0.24, angle + side * 0.89, 0],
            10,
          );
        }
      }
    }
    cream(m, [0, 0.41, 0], 0.233);
    dill(m, [0, 0.597, 0.125], -2.61);
  },
  carrotCutlets: (m) => {
    cutlets(m, 0xff8a1c, 0xc44a14);
    cream(m, [-0.031, 0.272, 0.021], 0.194);
    mint(m, [0.048, 0.41, 0.065], 0.77);
  },
  fishPie: (m) => {
    const angle = 1.05;
    const point = frame([0, 0, 0], angle);

    m.ball(BAKED, point(0, 0.223, 0), [0.397, 0.226, 0.827], [0, angle, 0], 28);
    m.ball(
      0xaf4719,
      point(0, 0.37, 0),
      [0.214, 0.107, 0.476],
      [0, angle, 0],
      24,
    );
    for (const side of [-1, 1]) {
      m.ball(
        HONEY,
        point(side * 0.238, 0.283, 0),
        [0.176, 0.155, 0.64],
        [0, angle, 0],
        26,
      );
      m.ball(
        HONEY,
        point(0, 0.269, side * 0.563),
        [0.258, 0.164, 0.282],
        [0, angle, 0],
        20,
      );
      for (let i = 0; i < 4; i++) {
        m.ball(
          BAKED,
          point(0, 0.43 - i * i * 0.004, side * (0.465 + i * 0.072)),
          [0.035, 0.024, 0.104],
          [0, angle + 0.92, 0],
          10,
        );
      }
    }
    for (let i = -2; i <= 2; i++) {
      m.ball(
        0xfb734a,
        point(0, 0.452, i * 0.145),
        [0.142, 0.073, 0.099],
        [0, angle - 0.247, 0],
        16,
      );
      m.ball(
        0xffcca5,
        point(0, 0.483, i * 0.145 + 0.042),
        [0.131, 0.038, 0.02],
        [0, angle - 0.247, 0],
        12,
      );
    }
    dill(m, point(0.013, 0.501, 0.179), angle + 1.34);
  },
  meatballs: (m) => {
    m.ball(0xe54519, [0, 0.028, 0], [0.764, 0.063, 0.758], undefined, 30);
    for (let i = 0; i < 7; i++) {
      const r = i === 6 ? 0 : 0.474;
      const x = r * Math.sin((i * TAU) / 6);
      const z = r * Math.cos((i * TAU) / 6);
      const y = i === 6 ? 0.318 : 0.24;

      m.ball(0xb94a1d, [x, y, z], [0.238, 0.215, 0.233], undefined, 18);
      around(14, (a, j) => {
        const angle = a + 0.22 * i;
        const d = 0.2 + 0.8 * Math.abs(Math.sin(j * 1.24));

        m.ball(
          0xffe8a3,
          [
            x + 0.235 * d * Math.sin(angle),
            y + 0.214 * Math.sqrt(1 - d * d),
            z + 0.23 * d * Math.cos(angle),
          ],
          [0.019, 0.013, 0.052],
          [Math.asin(d), angle, 0],
          8,
        );
      });
    }
    mint(m, [0.047, 0.514, 0.06], 1.28);
  },
};
