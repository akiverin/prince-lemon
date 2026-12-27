// Right-handed coordinates, Y up. Only the currently inspected model is built.
export type Vec = [number, number, number];
type Profile = [radius: number, height: number, glaze?: number][];
const tau = Math.PI * 2;
const origin: Vec = [0, 0, 0];

const rotate = ([x, y, z]: Vec) => {
  const a = Math.cos(x),
    b = Math.sin(x),
    c = Math.cos(y),
    d = Math.sin(y),
    e = Math.cos(z),
    f = Math.sin(z);

  return ([i, j, k]: Vec): Vec => {
    const up = a * j - b * k,
      depth = b * j + a * k,
      right = i * c + depth * d;

    return [e * right - f * up, f * right + e * up, c * depth - i * d];
  };
};

export class Mesh {
  readonly coords: number[] = [];
  readonly faces: number[] = [];
  private surface(
    color: number,
    center: Vec,
    rotation: Vec,
    rows: number,
    cols: number,
    point: (i: number, j: number) => [Vec, Vec, number?],
  ) {
    const turn = rotate(rotation);

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const [offset, normal, tint] = point(i, j);
        const [x, y, z] = turn(offset);
        const [nx, ny, nz] = turn(normal);
        const idx = this.coords.length / 7;

        this.coords.push(
          center[0] + x,
          center[1] + y,
          center[2] + z,
          nx,
          ny,
          nz,
          tint ?? color,
        );
        if (i && j) {
          this.faces.push(
            idx - cols - 1,
            idx - 1,
            idx,
            idx - cols - 1,
            idx,
            idx - cols,
          );
        }
      }
    }
  }
  lathe(
    color: number,
    center: Vec,
    profile: Profile,
    rotation: Vec = origin,
    segments = 44,
  ) {
    this.surface(
      color,
      center,
      rotation,
      profile.length,
      segments + 1,
      (i, j) => {
        const [r, y, glaze] = profile[i];
        const [r0, y0] = profile[Math.max(0, i - 1)],
          [r1, y1] = profile[Math.min(profile.length - 1, i + 1)];
        const len = Math.hypot(r1 - r0, y1 - y0) || 1;
        const ca = Math.cos((j * tau) / segments),
          sa = Math.sin((j * tau) / segments);

        return [
          [r * ca, y, r * sa],
          [(ca * (y1 - y0)) / len, (r0 - r1) / len, (sa * (y1 - y0)) / len],
          glaze,
        ];
      },
    );
  }
  ball(
    color: number,
    center: Vec,
    radii: Vec,
    rotation: Vec = origin,
    segments = 16,
  ) {
    const steps = Math.ceil(segments / 2);

    this.surface(color, center, rotation, steps + 1, segments + 1, (i, j) => {
      const a = (i * Math.PI) / steps,
        b = (tau * j) / segments;
      const x = Math.sin(a) * Math.cos(b),
        y = Math.cos(a),
        z = Math.sin(a) * Math.sin(b);
      const [rx, ry, rz] = radii;
      const k = 1 / Math.hypot(x / rx, y / ry, z / rz);

      return [
        [x * rx, y * ry, z * rz],
        [(x / rx) * k, (y / ry) * k, (z / rz) * k],
      ];
    });
  }
  box(
    color: number,
    center: Vec,
    size: Vec,
    rotation: Vec = origin,
    roundness = 0.22,
  ) {
    const radius = Math.min(...size) * Math.max(0.001, Math.min(1, roundness));
    const ticks = [-1, -0.65, -0.27, 0.27, 0.65, 1];

    for (let axis = 0; axis < 3; axis++) {
      for (const dir of [-1, 1]) {
        this.surface(
          color,
          center,
          rotation,
          ticks.length,
          ticks.length,
          (i, j) => {
            const n: Vec = [0, 0, 0];

            n[axis] = dir;
            n[(axis + 1) % 3] = ticks[i];
            n[(axis + 2) % 3] = ticks[j];
            const len = Math.hypot(...n);
            const p: Vec = [0, 0, 0];

            for (let l = 0; l < 3; l++) {
              n[l] /= len;
              p[l] = (size[l] - radius) * Math.sign(n[l]) + n[l] * radius;
            }

            return [p, n];
          },
        );
      }
    }
  }
  ring(
    color: number,
    center: Vec,
    radius: number,
    tube: number,
    rotation: Vec = origin,
  ) {
    const sides = tube < 0.045 ? 6 : 8;
    const profile: Profile = Array.from({ length: sides + 1 }, (_, i) => [
      radius + tube * Math.cos((tau * i) / sides),
      tube * Math.sin((tau * i) / sides),
    ]);

    this.lathe(
      color,
      center,
      profile,
      rotation,
      Math.min(48, Math.max(14, Math.ceil(48 * Math.sqrt(radius)))),
    );
  }
  rod(color: number, start: Vec, end: Vec, radius: number) {
    const [x, y, z] = start,
      dx = end[0] - x,
      dy = end[1] - y,
      dz = end[2] - z;
    const len = Math.hypot(dx, dy, dz);
    const rotation: Vec = [
      Math.atan2(Math.hypot(dx, dz), dy),
      Math.atan2(dx, dz),
      0,
    ];

    this.lathe(
      color,
      start,
      [
        [0, 0],
        [radius * 0.93, 0],
        [radius, len * 0.05],
        [radius, len * 0.95],
        [radius * 0.93, len],
        [0, len],
      ],
      rotation,
      10,
    );
  }
}
