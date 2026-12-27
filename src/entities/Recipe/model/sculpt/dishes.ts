import type { Mesh, Vec } from './mesh';
import { plate, bowl, milk, enamel } from './plates';

const jam = 0xb21c50,
  raspberry = 0xea3154,
  blueberry = 0x393471,
  leaf = 0x439842,
  green = 0x98cc47,
  pea = 0xf4b859,
  cream = 0xffedbc,
  toast = 0xc3641f,
  yolk = 0xffad12,
  red = 0xf74627,
  corn = 0xffdc57;
const scatter = (
  n: number,
  span: number,
  fn: (x: number, z: number, a: number, i: number, r: number) => void,
) => {
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996,
      r = Math.sqrt((i + 0.3) / n);

    fn(Math.cos(a) * r * span, Math.sin(a) * r * span, a, i, r);
  }
};
const sprig = (m: Mesh, [x, y, z]: Vec) => {
  for (const d of [-1, 1]) {
    m.ball(
      d === 1 ? leaf : green,
      [x + 0.122 * d, y + 0.06, z - 0.035],
      [0.16, 0.033, 0.092],
      [0.17, 0.3 * d, d * 0.38],
      14,
    );
    m.rod(
      0x296635,
      [x, y + 0.049, z],
      [x + 0.21 * d, y + 0.128, z - 0.05],
      0.008,
    );
  }
};
const citrus = (m: Mesh, center: Vec, angle = 0.27) => {
  const [x, y, z] = center,
    rot: Vec = [1.27, angle, 0];

  m.lathe(
    corn,
    center,
    [
      [0, -0.052],
      [0.267, -0.052],
      [0.28, -0.045],
      [0.28, 0.045],
      [0.267, 0.052],
      [0, 0.052],
    ],
    rot,
  );
  m.lathe(
    cream,
    center,
    [
      [0, -0.054],
      [0.246, -0.054],
      [0.246, 0.054],
      [0, 0.054],
    ],
    rot,
  );
  m.lathe(
    0xffc525,
    center,
    [
      [0, -0.056],
      [0.211, -0.056],
      [0.211, 0.056],
      [0, 0.056],
    ],
    rot,
  );
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      dx = 0.224 * Math.cos(a),
      dz = 0.224 * Math.sin(a);
    const point = (k: number): Vec => [
      x +
        dx * Math.cos(angle) * k +
        (0.955 * 0.055 + dz * 0.296 * k) * Math.sin(angle),
      y + 0.016 - dz * 0.955 * k,
      z -
        dx * Math.sin(angle) * k +
        (0.955 * 0.055 + dz * 0.296 * k) * Math.cos(angle),
    ];

    m.rod(milk, point(0), point(1), 0.009);
  }
};

const juice: Record<string, number> = {
  lemonade: 0xffd335,
  lassi: 0xc0df8a,
  shake: 0xe3f8d8,
  mors: jam,
  jelly: 0xd5334c,
};
const drink = (m: Mesh, id: string) => {
  const base = juice[id];

  m.lathe(
    0x95cdff,
    [0, 0, 0],
    [
      [0, 0],
      [0.405, 0],
      [0.437, 0.052],
      [0.442, 0.15],
      [0.55, 1.55],
      [0.53, 1.58],
      [0, 1.52],
    ],
  );
  m.lathe(
    base,
    [0, 0, 0],
    [
      [0, 0.16],
      [0.458, 0.16],
      [0.56, 1.48],
      [0.54, 1.604],
      [0, 1.619],
    ],
  );
  m.ring(milk, [0, 1.585, 0], 0.54, 0.036);
  m.ring(enamel, [0, 0.082, 0], 0.425, 0.022);
  m.ball(
    0xe9f9ff,
    [-0.33, 0.99, 0.398],
    [0.032, 0.373, 0.017],
    [0.06, -0.69, 0.045],
  );
  if (id !== 'jelly') {
    m.rod(milk, [0.02, 1.57, -0.16], [0.256, 2.15, -0.16], 0.049);
    for (let i = 0; i < 4; i++) {
      m.rod(
        red,
        [0.04 + i * 0.06, 1.62 + i * 0.15, -0.16],
        [0.076 + i * 0.06, 1.7 + i * 0.15, -0.16],
        0.051,
      );
    }
  }
  if (['lemonade', 'lassi', 'mors'].includes(id)) {
    citrus(m, [-0.31, 1.65, 0.36], -0.19);
  }
  if (id === 'jelly' || id === 'mors') {
    scatter(7, 0.35, (x, z, a, i) =>
      m.ball(i % 2 ? raspberry : blueberry, [x, 1.62, z], [0.117, 0.095, 0.11]),
    );
  } else {
    sprig(m, [0.24, 1.617, 0.12]);
  }
};
const chunks = (m: Mesh, palette: number[], n = 36, heaped = false) => {
  scatter(n, 0.782, (x, z, a, i, r) => {
    const y = heaped ? 0.069 + 0.193 * (1 - r * r) : 0.044;

    m.box(
      palette[i % palette.length],
      [x, y, z],
      [0.117, 0.084, 0.098],
      [0.3 * Math.sin(a), a * 0.48, 0.34 * Math.cos(a)],
      0.49,
    );
  });
};
const grains = (m: Mesh, color: number, n = 84) => {
  scatter(n, 0.81, (x, z, a, i, r) => {
    m.ball(
      i % 4 === 2 ? cream : color,
      [x, 0.043 + 0.18 * (1 - r * r), z],
      [0.119, 0.068, 0.063],
      [0, a * 1.4, 0],
      8,
    );
  });
};

const funguses = (m: Mesh, h: number) => {
  scatter(5, 0.665, (x, z, a) => {
    m.ball(cream, [x, h, z], [0.09, 0.155, 0.09], [0, a, 0.27], 12);
    m.ball(
      0x9d4c23,
      [x - 0.027, h + 0.114, z],
      [0.202, 0.123, 0.19],
      [0, a, 0.25],
      14,
    );
    m.ball(
      0xffcf82,
      [x - 0.073, h + 0.218, z + 0.054],
      [0.055, 0.014, 0.035],
      [0, a, 0.23],
      8,
    );
  });
};
const berries = (m: Mesh, y: number) => {
  scatter(12, 0.46, (x, z, a, i, r) => {
    m.ball(
      [raspberry, jam, blueberry][i % 3],
      [x, y + 0.079 * (1 - r * r), z],
      [0.115, 0.111, 0.115],
      undefined,
      12,
    );
  });
};
const scoop = (m: Mesh, base: number, y: number) => {
  for (let i = 0; i < 3; i++) {
    const r = 0.29 - i * 0.065;

    m.ball(base, [-0.09 + i * 0.045, y + i * 0.083, 0], [r, 0.105, r]);
  }
};
const soups: Record<string, [number, ...number[]]> = {
  shchi: [0xf3bb4a, 0xff862e, cream, 0xaed55b, 0xdde99d],
  svekolnik: [jam, 0xff77ad, 0x952341, green],
  mushroomSoup: [0xffc264, cream, 0xcc773c],
  ukha: [0xffbd4a, 0xff9166, cream, 0xff7236, 0xffcf7c],
  coldSoup: [0xfd613b, milk, green, 0xffab78],
  tarator: [milk, green, 0x56a24c],
  okroshka: [cream, green, milk, 0xd6ee73],
};
const saladBowls: Record<string, [number, ...number[]]> = {
  vinaigrette: [jam, 0x7b153b, 0xe86a18, 0xc51a47, 0xffb5a3, 0xffdf8c],
  slaw: [0xa9ce6d, 0xff932b, cream, 0xbdee77, 0xf6ffb6],
  beetSalad: [0xb02352, 0x981241, 0xff81aa, 0xe02666],
  quickSalad: [green, green, leaf, red, red, 0xfcac5c],
  bigSalad: [red, green, red, 0x8bd540, 0xffb35e],
  nutSalad: [0xf77b32, red, green, 0xff8e26],
  homeSalad: [cream, 0x7cd24b, cream, 0xffcc69, milk],
  tzatziki: [milk, 0xaeed83, 0xfafbc2, 0x98cc67],
};
const garnish = (m: Mesh) => {
  scatter(12, 0.67, (x, z, a) =>
    m.ball(leaf, [x, 0.113, z], [0.09, 0.018, 0.024], [0, a * 1.56, 0], 8),
  );
};
const soup = (m: Mesh, id: string) => {
  const [color, ...bits] = soups[id];

  bowl(m, color);
  chunks(m, bits, 18);
  garnish(m);
  if (id === 'svekolnik') {
    m.ball(milk, [-0.24, 0.142, 0.04], [0.34, 0.1, 0.24], [0, -0.48, 0.19]);
    m.ball(yolk, [-0.21, 0.23, 0.04], [0.156, 0.06, 0.148]);
  } else if (id === 'mushroomSoup') {
    funguses(m, 0.109);
  } else if (id === 'ukha') {
    m.box(
      0xff935f,
      [0.16, 0.112, -0.091],
      [0.29, 0.114, 0.16],
      [0.18, 0.96, 0.1],
    );
  } else if (id === 'tarator' || id === 'okroshka') {
    sprig(m, [0, 0.152, 0]);
  }
};
const chickpeas = (m: Mesh, n: number, offset: number = 0) => {
  scatter(n, 0.703, (x, z, a, i, r) => {
    m.ball(
      i % 3 ? pea : 0xd78834,
      [x, 0.118 + offset + 0.144 * (1 - r * r), z],
      [0.13, 0.12, 0.13],
      undefined,
      12,
    );
  });
};
const salad = (m: Mesh, id: string) => {
  const [color, ...bits] = saladBowls[id];

  bowl(m, color);
  if (id === 'slaw') {
    scatter(46, 0.735, (x, z, a, i, r) =>
      m.box(
        bits[i % 4],
        [x, 0.093 + 0.151 * (1 - r * r), z],
        [0.195, 0.031, 0.041],
        [0.33, a * 0.76, 0.19],
        0.6,
      ),
    );
  } else {
    chunks(m, bits, 46, true);
  }
  if (id === 'beetSalad' || id === 'tzatziki') {
    scoop(m, milk, 0.29);
  }
  if (id === 'bigSalad') {
    citrus(m, [0.3, 0.336, 0.085]);
  }
  if (id === 'nutSalad') {
    chickpeas(m, 11, 0.108);
  }
  if (id !== 'bigSalad' && id !== 'beetSalad') {
    sprig(m, [0, 0.35, 0]);
  }
};
const rice = (m: Mesh, id: string) => {
  const buck = id === 'buckMilk' || id === 'buckMush';
  const base = buck
    ? 0x97542a
    : id === 'tomatoRice'
      ? 0xff8a34
      : id === 'lemonRice'
        ? corn
        : cream;

  bowl(m, id === 'buckMilk' ? milk : base);
  grains(m, base);
  if (id === 'buckMush') {
    funguses(m, 0.239);
  }
  if (id === 'lemonRice') {
    citrus(m, [0, 0.334, -0.25]);
  }
  if (id === 'porridge' || id === 'buckMilk') {
    m.box(corn, [0.079, 0.306, 0], [0.23, 0.066, 0.165], [0, 0.55, 0.075]);
  }
  if (id === 'tomatoRice') {
    scatter(8, 0.59, (x, z, a) =>
      m.box(red, [x, 0.23, z], [0.112, 0.085, 0.11], [0, a, 0], 0.8),
    );
    sprig(m, [0, 0.309, 0]);
  }
  if (id === 'bowl') {
    chickpeas(m, 12, 0.048);
    for (let i = 0; i < 4; i++) {
      m.ball(
        leaf,
        [-0.52 + i * 0.18, 0.289, 0.35],
        [0.18, 0.057, 0.19],
        [0, 0, -0.44],
      );
      m.ball(
        0xcef883,
        [-0.495 + i * 0.18, 0.32, 0.35],
        [0.141, 0.048, 0.151],
        [0, 0, -0.44],
      );
    }
  }
};

const sides: Record<string, (m: Mesh) => void> = {
  sunnyPeas: (m) => {
    bowl(m, pea);
    chickpeas(m, 34);
    citrus(m, [0.18, 0.424, 0.022]);
  },
  hummus: (m) => {
    bowl(m, 0xffca73);
    for (let i = 0; i < 4; i++) {
      m.ring(0xffdc96, [0, 0.054 + i * 0.026, 0], 0.78 - i * 0.17, 0.092);
    }
    chickpeas(m, 6, 0.041);
    citrus(m, [-0.274, 0.342, -0.256]);
  },
  cream: (m) => {
    bowl(m, 0xffed8c);
    scoop(m, 0xffdb51, 0.105);
    citrus(m, [-0.25, 0.368, -0.2]);
  },
  berryCurd: (m) => {
    bowl(m, milk);
    grains(m, milk, 62);
    berries(m, 0.29);
  },
  mash: (m) => {
    bowl(m, 0xffedac);
    scatter(13, 0.63, (x, z, a, i, r) =>
      m.ball(
        0xffe8a0,
        [x, 0.101 + 0.25 * (1 - r * r), z],
        [0.256, 0.148, 0.22],
      ),
    );
    m.box(yolk, [0.055, 0.46, 0], [0.21, 0.042, 0.14], [0, 0.56, 0.1]);
  },
  mushrooms: (m) => {
    bowl(m, cream);
    funguses(m, 0.117);
    scoop(m, milk, 0.14);
  },
  friedPotatoes: (m) => {
    plate(m);
    scatter(24, 0.63, (x, z, a, i, r) =>
      m.box(
        i % 2 ? 0xffc842 : 0xe68821,
        [x, 0.093 + 0.139 * (1 - r * r), z],
        [0.231, 0.072, 0.084],
        [0, a, 0.23],
        0.63,
      ),
    );
    funguses(m, 0.307);
  },
};
const tomato = (m: Mesh, p: Vec) => {
  const [x, y, z] = p;

  m.ball(red, p, [0.22, 0.064, 0.22]);
  m.ball(0xff8856, [x, y + 0.037, z], [0.185, 0.042, 0.185]);
  for (let i = 0; i < 5; i++) {
    m.ball(
      cream,
      [
        x + Math.sin(i * 1.257) * 0.104,
        y + 0.073,
        z + Math.cos(i * 1.257) * 0.104,
      ],
      [0.032, 0.012, 0.02],
      undefined,
      8,
    );
  }
};
const flat: Record<string, (m: Mesh) => void> = {
  omelet: (m) => {
    m.ball(0xffb61f, [-0.03, 0.149, 0], [0.72, 0.168, 0.521], [0, 0.27, 0], 32);
    m.ball(
      0xffd84a,
      [-0.017, 0.216, -0.101],
      [0.688, 0.155, 0.458],
      [0, 0.27, 0],
      32,
    );
    m.ball(0xf99e1b, [0, 0.15, 0.25], [0.61, 0.098, 0.281], [0, 0.269, 0]);
    scatter(14, 0.424, (x, z, a, i, r) =>
      m.ball(
        0xf59227,
        [x, 0.373 - 0.096 * r * r, z - 0.079],
        [0.05, 0.012, 0.032],
        [0, a, 0],
        8,
      ),
    );
  },
  friedEgg: (m) => {
    m.ball(milk, [0.06, 0.093, 0.092], [0.612, 0.094, 0.49]);
    m.ball(milk, [0.28, 0.088, -0.1], [0.353, 0.083, 0.44]);
    m.ball(yolk, [0.129, 0.204, 0.075], [0.253, 0.165, 0.247]);
    tomato(m, [-0.456, 0.11, -0.314]);
    tomato(m, [-0.524, 0.115, 0.023]);
  },
  tomatoToast: (m) => {
    for (const x of [-0.33, 0.33]) {
      m.box(toast, [x, 0.106, 0], [0.305, 0.096, 0.527], [0, 0.142, 0], 0.84);
      m.box(cream, [x, 0.177, 0], [0.272, 0.04, 0.474], [0, 0.142, 0]);
      tomato(m, [x - 0.034, 0.257, -0.175]);
      tomato(m, [x + 0.027, 0.274, 0.168]);
    }
  },
  frenchToast: (m) => {
    for (let i = 0; i < 3; i++) {
      m.box(
        toast,
        [0, 0.097 + i * 0.154, 0],
        [0.58, 0.092, 0.382],
        [0, i * 0.36, 0],
        0.8,
      );
      m.box(
        0xffb43a,
        [0, 0.161 + i * 0.154, 0],
        [0.523, 0.046, 0.33],
        [0, i * 0.36, 0],
        0.71,
      );
    }
  },
  pitaPocket: (m) => {
    m.ball(pea, [0, 0.192, 0], [0.764, 0.15, 0.56]);
    scatter(19, 0.545, (x, z, a, i) =>
      m.ball(
        i % 3 ? pea : milk,
        [x, 0.299, z * 0.82],
        [0.135, 0.12, 0.139],
        undefined,
        12,
      ),
    );
    m.ball(
      0xffd282,
      [0, 0.451, -0.106],
      [0.733, 0.13, 0.48],
      [-0.292, 0, 0],
      28,
    );
  },
  crispyPita: (m) => {
    m.ball(toast, [0, 0.083, 0], [0.793, 0.086, 0.73]);
    m.ball(0xffc978, [0, 0.115, 0], [0.767, 0.068, 0.712]);
    scatter(26, 0.591, (x, z, a, i) =>
      m.ball(
        i % 3 ? pea : red,
        [x, 0.196, z],
        [0.11, 0.083, 0.115],
        undefined,
        10,
      ),
    );
  },
};

export const sculptDish = (m: Mesh, id: string) => {
  if (juice[id]) {
    drink(m, id);
  } else if (soups[id]) {
    soup(m, id);
  } else if (saladBowls[id]) {
    salad(m, id);
  } else if (sides[id]) {
    sides[id](m);
  } else if (flat[id]) {
    plate(m);
    flat[id](m);
  } else if (
    [
      'buckMilk',
      'buckMush',
      'porridge',
      'tomatoRice',
      'lemonRice',
      'bowl',
    ].includes(id)
  ) {
    rice(m, id);
  } else {
    throw new Error('Нет модели для ' + id);
  }
};
