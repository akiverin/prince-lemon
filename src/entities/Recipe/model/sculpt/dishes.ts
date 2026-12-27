import {
  cap,
  curl,
  dressing,
  herb,
  leaves,
  roundSlice,
  salmon,
  wedge,
  lemonRound,
} from './bowlGarnishes';
import { breakfast } from './breakfast';
import { lemonCream, pourDrink } from './glasses';
import type { Mesh, Vec } from './mesh';
import { plate, bowl, milk, enamel } from './plates';
import { garnished } from './sides';

const leaf = 0x439842;
const green = 0x98cc47;
const cream = 0xffedbc;
const yolk = 0xffad12;
const red = 0xf74627;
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

const juice: Record<string, number> = {
  lemonade: 0xffdb2e,
  lassi: 0xffe98a,
  shake: 0x99db89,
  mors: 0xd32350,
  jelly: 0xdf2856,
};
const drink = (m: Mesh, id: string) =>
  pourDrink(
    m,
    id,
    juice[id],
    id === 'shake' ? enamel : id === 'mors' ? 0xff871a : red,
  );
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

const soups: Record<string, number> = {
  shchi: 0xffd778,
  svekolnik: 0xec3971,
  mushroomSoup: 0xe9a957,
  ukha: 0xffcf70,
  coldSoup: 0xf94d26,
  tarator: 0xeaffeb,
  okroshka: 0xfffbe9,
};
const saladBowls: Record<string, number> = {
  vinaigrette: 0xad1648,
  slaw: 0xa9d747,
  beetSalad: 0x9b1740,
  quickSalad: 0x4a983e,
  bigSalad: 0x3e9b46,
  nutSalad: 0xfcac46,
  homeSalad: 0x9cca5f,
  tzatziki: 0xd8ecf8,
};

const vegetable = (
  m: Mesh,
  color: number,
  x: number,
  z: number,
  y = 0.077,
  size = 0.13,
  a = 0,
) => {
  m.box(
    color,
    [x, y, z],
    [size, size * 0.896, size * 0.944],
    [0.26, a, 0.171],
    0.438,
  );
};

const potato = 0xffdb79,
  carrot = 0xfe7117,
  beet = 0x9d1441;
const cabbage = (m: Mesh, [x, y, z]: Vec, a: number, k = 1) => {
  const blade = (t: number): Vec => [
    x + k * (0.57 * t - 0.28) * Math.sin(a),
    y + k * (0.13 * Math.sin(t * Math.PI) + 0.16 * t),
    z + k * (0.57 * t - 0.28) * Math.cos(a),
  ];

  curl(m, 0xbcdf4e, 9, blade, 0.192 * k, 0.066 * k, true);
  curl(
    m,
    0x569b39,
    8,
    (t) => {
      const [px, py, pz] = blade(t);

      return [px, py + k * 0.06 * Math.sin(t * Math.PI) ** 0.78, pz];
    },
    0.015 * k,
  );
};

const flecks = (
  m: Mesh,
  y: number,
  color: number = leaf,
  span = 0.8,
  n = 18,
) => {
  scatter(n, span, (x, z, a, i) => {
    m.ball(
      i % 4 ? color : 0x255e39,
      [x, y, z],
      [0.067, 0.014, 0.025],
      [0, a * 1.67, 0],
      6,
    );
  });
};

const spiral = (
  m: Mesh,
  color: number,
  y: number,
  span: number,
  turns: number,
  width: number,
) => {
  curl(
    m,
    color,
    39,
    (t) => {
      const a = t * Math.PI * 2 * turns,
        r = span * (1 - 0.79 * t);

      return [r * Math.cos(a), y + t * 0.029, r * Math.sin(a)];
    },
    width,
    width * 0.52,
  );
};

const broth: Record<string, (m: Mesh) => void> = {
  shchi: (m) => {
    for (const a of [-1.76, 0.29, 2.14]) {
      cabbage(
        m,
        [Math.sin(a) * 0.48, 0.018, Math.cos(a) * 0.48],
        a + 0.41,
        1.14,
      );
    }
    vegetable(m, carrot, -0.57, 0.28, 0.126, 0.147, 0.31);
    vegetable(m, potato, 0.52, 0.25, 0.115, 0.172, -0.36);
    vegetable(m, potato, -0.36, -0.5, 0.112, 0.12, -0.57);
    vegetable(m, carrot, 0.02, -0.64, 0.073, 0.12, 0.27);
    dressing(m, [0, 0.111, 0]);
    herb(m, [0, 0.245, 0], 2.42, 0.84);
  },
  svekolnik: (m) => {
    spiral(m, 0xff85a1, 0.045, 0.821, 0.84, 0.034);
    for (const a of [-1, 1]) {
      roundSlice(m, [0.452, 0.124, 0.312 * a], false, 0.229, 0.23, -0.28 * a);
    }
    m.ball(
      milk,
      [-0.42, 0.132, -0.221],
      [0.287, 0.155, 0.331],
      [0.12, 0.47, 0],
    );
    m.ball(
      yolk,
      [-0.419, 0.263, -0.196],
      [0.183, 0.074, 0.178],
      [0.12, 0.47, 0],
    );
    dressing(m, [-0.195, 0.078, 0.369], 0.246);
    herb(m, [-0.133, 0.182, 0.33], 2.55, 0.97);
  },
  mushroomSoup: (m) => {
    vegetable(m, potato, 0.456, 0.339, 0.09, 0.171, 0.29);
    vegetable(m, potato, -0.56, 0.28, 0.09, 0.144, -0.41);
    vegetable(m, potato, -0.111, -0.619, 0.095, 0.117, 0.4);
    cap(m, [-0.363, 0.062, -0.248], -0.611, 1.32, 0.931);
    cap(m, [0.383, 0.074, -0.298], -0.543, -0.766, 0.93);
    cap(m, [0.004, 0.074, 0.276], -0.542, 0.87, 1.05);
    herb(m, [-0.064, 0.092, -0.041], 2.39, 1.18);
  },
  ukha: (m) => {
    vegetable(m, potato, -0.419, -0.274, 0.116, 0.174, -0.61);
    vegetable(m, potato, -0.417, 0.315, 0.108, 0.174, 0.26);
    vegetable(m, carrot, -0.057, -0.615, 0.071, 0.112, 0.22);
    vegetable(m, carrot, 0.318, 0.556, 0.071, 0.119, 0.283);
    salmon(m, [0.323, 0.13, -0.071]);
    herb(m, [-0.191, 0.094, 0.084], 2.29, 1.09);
  },
  coldSoup: (m) => {
    spiral(m, 0xffe6a3, 0.046, 0.741, 1.51, 0.036);
    roundSlice(m, [-0.551, 0.123, -0.268], true, 0.298, 0.36, 0.19);
    roundSlice(m, [0.512, 0.148, 0.326], false, 0.273, 0.36, -0.22);
    leaves(m, [0.027, 0.073, -0.057], 0.966, -0.18);
  },
  tarator: (m) => {
    spiral(m, 0xa9e7bc, 0.053, 0.781, 1.17, 0.029);
    roundSlice(m, [-0.511, 0.152, -0.175], false, 0.261, 0.317, 0.22);
    roundSlice(m, [-0.411, 0.169, 0.259], false, 0.271, 0.33, 0.13);
    roundSlice(m, [0.182, 0.147, 0.38], false, 0.273, 0.302, 0.044);
    leaves(m, [0.052, 0.114, -0.146], 1.13, -0.26);
  },
  okroshka: (m) => {
    for (let i = 0; i < 3; i++) {
      const a = 2.094 * i + 0.29;

      roundSlice(
        m,
        [0.599 * Math.sin(a), 0.133, 0.599 * Math.cos(a)],
        false,
        0.241,
        0.287,
        a,
      );
      vegetable(
        m,
        potato,
        0.623 * Math.sin(a + 1.031),
        0.623 * Math.cos(a + 1.031),
        0.121,
        0.164,
        a,
      );
    }
    dressing(m, [0, 0.104, 0], 0.327);
    herb(m, [0, 0.23, 0], 2.882, 1.023);
  },
};

const soup = (m: Mesh, id: string) => {
  bowl(m, soups[id], id);
  flecks(m, 0.048, id === 'coldSoup' ? 0xbe2c13 : leaf);
  broth[id](m);
};

const chickpea = (m: Mesh, x: number, z: number, y: number, k = 1) => {
  const a = 3 * x + z * 2;

  m.ball(0xf8af4e, [x, y, z], [0.154 * k, 0.139 * k, 0.152 * k], undefined, 10);
  m.ball(
    0xffc465,
    [x + 0.101 * k * Math.sin(a), y + 0.063 * k, z + 0.101 * k * Math.cos(a)],
    [0.083 * k, 0.082 * k, 0.09 * k],
    [0, a, 0],
    8,
  );
  m.ball(
    0xffe3a1,
    [x - 0.052 * k, y + 0.124 * k, z - 0.014 * k],
    [0.032 * k, 0.017 * k, 0.049 * k],
    [0, a, 0.36],
    6,
  );
};

const dicedRim = (m: Mesh, pick: boolean, nut: boolean) => {
  for (let i = 0; i < 9; i++) {
    const a = (i * 2 * Math.PI) / 9 + 0.31,
      x = 0.644 * Math.sin(a),
      z = 0.644 * Math.cos(a);

    if (nut) {
      if (i % 3 === 0) {
        chickpea(m, x, z, 0.213, 1.22);
      } else {
        vegetable(m, i % 3 === 1 ? red : green, x, z, 0.161, 0.169, a);
      }
    } else if (i % 2 === 0 && i !== 8) {
      roundSlice(m, [x, 0.207, z], false, 0.222, 0.46, a);
    } else {
      vegetable(
        m,
        pick ? [beet, potato, carrot][i % 3] : potato,
        x,
        z,
        0.213,
        0.177,
        a,
      );
    }
  }
};
const dicedCenter = (m: Mesh, id: string) => {
  if (id === 'nutSalad') {
    vegetable(m, green, 0.134, -0.301, 0.283, 0.176, -0.42);
    vegetable(m, red, -0.287, 0.174, 0.277, 0.169, 0.3);
    chickpea(m, -0.298, -0.268, 0.342, 1.36);
    chickpea(m, 0.219, 0.154, 0.354, 1.42);
    chickpea(m, -0.125, 0.267, 0.37, 0.866);

    return;
  }
  const pick = id === 'vinaigrette';

  vegetable(m, pick ? beet : potato, -0.303, -0.114, 0.331, 0.184, -0.317);
  vegetable(m, pick ? carrot : potato, 0.131, -0.295, 0.29, 0.177, 0.334);
  vegetable(m, potato, 0.302, 0.141, 0.32, 0.182, -0.22);
  vegetable(m, pick ? beet : potato, -0.143, 0.267, 0.311, 0.175, 0.44);
  if (pick) {
    for (const a of [0.43, 1.84, 2.9, 4.27, 5.75]) {
      m.ball(
        0x83ce39,
        [Math.sin(a) * 0.456, 0.433, Math.cos(a) * 0.456],
        [0.104, 0.104, 0.104],
        undefined,
        9,
      );
    }
  } else {
    roundSlice(m, [-0.154, 0.476, 0.201], false, 0.225, 0.45, 0.151);
  }
};
const dicedSalad = (m: Mesh, id: string) => {
  const pick = id === 'vinaigrette',
    nut = id === 'nutSalad';

  if (pick) {
    m.ball(0xb61c42, [0, 0.068, 0], [0.831, 0.194, 0.831]);
    chunks(m, [0x9d1541, 0x7f153c, 0xcf244d, 0xda4863], 5, true);
  } else {
    m.ball(nut ? 0xff9162 : 0xc2ec74, [0, 0.068, 0], [0.831, 0.194, 0.831]);
  }
  dicedRim(m, pick, nut);
  dicedCenter(m, id);
  leaves(m, [0.016, 0.458, -0.047], 0.73, 0.12);
};

const shreddedSalad = (m: Mesh, redBeet: boolean) => {
  m.ball(
    redBeet ? 0xbc264c : 0x9fcf45,
    [0, 0.06, 0],
    [0.858, redBeet ? 0.309 : 0.272, 0.858],
    undefined,
    20,
  );
  if (!redBeet) {
    for (let i = 0; i < 10; i++) {
      const a = i * 0.6283 + 0.186 * Math.cos(i * 3.13);

      cabbage(
        m,
        [Math.sin(a) * 0.542, 0.061, Math.cos(a) * 0.542],
        a + 0.972,
        0.946 + 0.262 * Math.sin(i + 0.865),
      );
    }
  }
  scatter(redBeet ? 48 : 26, 0.659, (x, z, a, i, r) => {
    const h = (redBeet ? 0.231 : 0.179) + 0.169 * (1 - r * r),
      k = a * 1.42;
    const shade = redBeet
      ? [0x871238, 0xfc85a3, 0xa21751, 0xe7416d][i % 4]
      : [0xff7014, 0xe9fa92, 0xb0dc4c, 0xfef5bb][i % 4];

    curl(
      m,
      shade,
      7,
      (t) => [
        x + (t - 0.5) * Math.cos(k) * 0.418,
        h + 0.056 * Math.sin(t * Math.PI) + 0.061 * (t - 0.5),
        z + (t - 0.5) * Math.sin(k) * 0.418,
      ],
      redBeet ? 0.061 : 0.049,
      0.043,
    );
  });
  if (redBeet) {
    dressing(m, [0, 0.406, 0], 0.373);
    herb(m, [0, 0.531, 0], 3.24, 0.584);
  } else {
    for (const a of [0.47, 2.72, 4.145, 5.1]) {
      curl(
        m,
        a > 5 ? milk : carrot,
        9,
        (t) => {
          const angle = a + 0.79 * t;

          return [
            Math.cos(angle) * 0.632,
            0.205 + 0.122 * Math.sin(Math.PI * t),
            Math.sin(angle) * 0.632,
          ];
        },
        0.039,
        0.034,
      );
    }
    leaves(m, [0, 0.375, 0], 0.834, -0.161);
  }
};
const salad = (m: Mesh, id: string) => {
  bowl(m, saladBowls[id], id);
  if (id === 'slaw' || id === 'beetSalad') {
    shreddedSalad(m, id === 'beetSalad');
  } else if (id === 'tzatziki') {
    m.ball(milk, [0, 0.03, 0], [0.872, 0.128, 0.872], undefined, 24);
    spiral(m, 0xc0e0fc, 0.101, 0.766, 1.629, 0.061);
    roundSlice(m, [-0.524, 0.195, -0.342], false, 0.272, 0.469, 0.32);
    roundSlice(m, [-0.164, 0.214, -0.277], false, 0.288, 0.464, 0.32);
    leaves(m, [0.069, 0.113, -0.133], 1.093, 0.568);
    flecks(m, 0.14, leaf, 0.67, 11);
  } else if (id === 'quickSalad' || id === 'bigSalad') {
    m.ball(0x76b13c, [0, 0.069, 0], [0.831, 0.201, 0.831]);
    if (id === 'bigSalad') {
      for (let i = 0; i < 6; i++) {
        const a = i * 1.047 - 0.371;
        const x = Math.sin(a),
          z = Math.cos(a);

        if (i % 2 === 0) {
          roundSlice(
            m,
            [x * 0.568, 0.212, z * 0.568],
            false,
            0.302,
            0.497,
            a + 0.143,
          );
        } else {
          wedge(m, [x * 0.445, 0.348, z * 0.445], true, 0.293, 0.534, a);
        }
      }
      lemonRound(m, [0.412, 0.427, -0.32], 0.064);
      wedge(m, [-0.142, 0.445, 0.023], true, 0.363, 0.363, -0.141);
      herb(m, [-0.083, 0.343, -0.112], 2.837, 0.901);
      leaves(m, [-0.173, 0.35, -0.087], 0.609, -0.183);

      return;
    }
    for (let i = 0; i < 8; i++) {
      const a = i * 0.7854 - 0.138;

      roundSlice(
        m,
        [Math.sin(a) * 0.586, 0.211, Math.cos(a) * 0.586],
        i % 2 === 1,
        0.275,
        0.547,
        a + 0.197,
      );
    }
    roundSlice(m, [-0.096, 0.387, 0.154], true, 0.308, 0.612, 0.232);
    roundSlice(m, [0.219, 0.286, -0.143], false, 0.278, 0.612, 0.053);

    leaves(m, [-0.107, 0.495, 0.062], 0.732, -0.304);
  } else {
    dicedSalad(m, id);
  }
};

const butter = (m: Mesh, p: Vec) => {
  const [x, y, z] = p;

  m.ball(0xffc02e, [x, y - 0.048, z], [0.349, 0.04, 0.288], undefined, 16);
  m.box(0xffc016, p, [0.24, 0.061, 0.17], [0, 0.58, 0.033], 0.413);
  m.box(
    0xffeb69,
    [x, y + 0.054, z],
    [0.234, 0.019, 0.167],
    [0, 0.58, 0.033],
    0.8,
  );
};

const grainBed = (m: Mesh, id: string) => {
  const buck = id === 'buckMilk' || id === 'buckMush';
  const base = buck
    ? 0xac562a
    : id === 'tomatoRice'
      ? 0xf57937
      : id === 'lemonRice'
        ? 0xffd051
        : cream;
  const milky = id === 'buckMilk' || id === 'porridge';

  bowl(m, milky ? milk : base, id);
  const colors: Record<string, number[]> = {
    buckMilk: [0xa54a26, 0xcc7742, 0xf0b572],
    buckMush: [0x873519, 0xcf7a37, 0xe7a863],
    tomatoRice: [0xe45419, 0xff8f53, 0xffb779],
    lemonRice: [0xffcd46, 0xffea77, 0xfff2ab],
    porridge: [0xffe6ab, 0xfff5cc, 0xf4cb81],
    bowl: [0xffedc4, 0xfff5d6, 0xfffcf6],
  };

  m.ball(
    milky ? 0xffefcb : base,
    [0, 0.027, 0],
    [0.864, milky ? 0.092 : 0.267, 0.864],
    undefined,
    20,
  );
  scatter(milky ? 34 : 88, milky ? 0.723 : 0.805, (x, z, a, i, r) => {
    const h = 0.038 + (milky ? 0.063 : 0.244) * Math.sqrt(1 - r * r);

    m.ball(
      colors[id][i % 3],
      [x, h, z],
      buck ? [0.085, 0.062, 0.074] : [0.116, 0.047, 0.063],
      [0.094, a * 1.94, 0.104],
      6,
    );
  });
};
const rice = (m: Mesh, id: string) => {
  const buck = id === 'buckMilk';

  grainBed(m, id);
  if (buck || id === 'porridge') {
    if (buck) {
      m.ball(
        milk,
        [-0.517, 0.097, 0.022],
        [0.298, 0.063, 0.382],
        [0, 0.574, 0],
      );
      curl(
        m,
        milk,
        18,
        (t) => {
          const a = 0.87 + 4.04 * t;

          return [
            -0.342 - 0.324 * Math.cos(a),
            0.118 - 0.034 * t,
            0.258 * Math.sin(a),
          ];
        },
        0.096,
        0.041,
      );
    }
    butter(m, [buck ? 0.141 : 0, 0.204, -0.061]);
  } else if (id === 'buckMush') {
    cap(m, [-0.416, 0.235, -0.165], -0.583, 0.61, 1.022);
    cap(m, [0.188, 0.264, -0.394], -0.462, -0.403, 0.914);
    cap(m, [0.478, 0.195, 0.211], -0.441, -0.786, 0.968);
    cap(m, [-0.215, 0.212, 0.419], -0.526, 1.41, 0.84);
    butter(m, [0, 0.342, 0]);
  } else if (id === 'tomatoRice') {
    roundSlice(m, [-0.004, 0.351, -0.345], true, 0.293, 0.516, 0.23);
    roundSlice(m, [0.422, 0.28, 0.015], true, 0.321, 0.637, -0.311);
    roundSlice(m, [-0.402, 0.262, 0.312], true, 0.259, 0.592, 0.39);
    leaves(m, [-0.106, 0.35, 0.038], 0.852, -0.038);
  } else if (id === 'lemonRice') {
    lemonRound(m, [0.298, 0.403, -0.219], 0.075);
    leaves(m, [0.036, 0.271, 0.032], 0.859, 0.296);
    herb(m, [-0.381, 0.217, 0.314], 0.19, 0.417);
  } else {
    for (let i = 0; i < 3; i++) {
      wedge(m, [-0.465 + 0.348 * i, 0.313, -0.512], false, 0.231, 0.264, 0.316);
    }
    for (const [x, z] of [
      [-0.336, 0.443],
      [0.021, 0.535],
      [0.329, 0.393],
      [0.546, 0.122],
      [0.495, -0.196],
      [0.173, 0.115],
    ]) {
      chickpea(m, x, z, 0.339, 1.153);
    }
    leaves(m, [-0.168, 0.352, 0.055], 0.772, 0.129);
  }
};

const sides: Record<string, (m: Mesh) => void> = {
  ...garnished,
  cream: lemonCream,
};
const flat: Record<string, (m: Mesh) => void> = breakfast;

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
