import type { Mesh } from './mesh';

const stride = 7;
const pixelStride = 4;

// Orthographic projection is intentional: keep card silhouettes stable while orbiting.
const bounds = (v: Float32Array) => {
  const min = [Infinity, Infinity, Infinity],
    max = [-Infinity, -Infinity, -Infinity];

  for (let i = 0; i < v.length; i += stride) {
    for (let k = 0; k < 3; k++) {
      min[k] = Math.min(v[i + k], min[k]);
      max[k] = Math.max(v[i + k], max[k]);
    }
  }
  let r = 0;

  for (let i = 0; i < v.length; i += stride) {
    for (let k = 0; k < 3; k++) {
      v[i + k] -= (min[k] + max[k]) / 2;
    }
    r = Math.max(r, Math.hypot(v[i], v[i + 1], v[i + 2]));
  }

  return r;
};

export class Painter {
  private readonly source: Float32Array;
  private readonly view: Float32Array;
  private readonly index: Uint32Array;
  private readonly radius: number;
  private readonly z: Float32Array;
  private readonly size: number;
  constructor(mesh: Mesh, size: number) {
    this.source = new Float32Array(mesh.coords);
    this.radius = bounds(this.source);
    this.index = new Uint32Array(mesh.faces);
    this.view = new Float32Array(this.source.length);
    this.size = size;
    this.z = new Float32Array(size * size);
  }

  private project(yaw: number, pitch: number, zoom: number) {
    const v = this.source,
      out = this.view;
    const c = Math.cos(yaw),
      s = Math.sin(yaw),
      a = Math.cos(pitch),
      b = Math.sin(pitch);
    const half = this.size / 2,
      k = (half * 0.9 * zoom) / this.radius;

    for (let i = 0; i < v.length; i += stride) {
      const x = v[i],
        y = v[i + 1],
        z = v[i + 2],
        depth = z * c - x * s;

      out[i] = half + k * (x * c + z * s);
      out[i + 1] = half + k * (depth * b - y * a);
      out[i + 2] = k * (depth * a + y * b);
      const nx = v[i + 3] * c + v[i + 5] * s,
        n = v[i + 5] * c - v[i + 3] * s,
        ny = v[i + 4] * a - n * b,
        nz = v[i + 4] * b + n * a;
      const light = Math.max(-0.6, -0.52 * nx + 0.72 * ny + 0.46 * nz);
      const rim = Math.max(0, 0.42 - nz);
      const key = 0.855 + light * 0.195;
      const gloss = Math.max(0, -0.29 * nx + 0.41 * ny + 0.864 * nz);
      const square = gloss * gloss;
      const fourth = square * square;
      const eighth = fourth * fourth;
      const highlight = 37 * eighth * eighth * square + rim * 14;
      const rgb = v[i + 6];

      out[i + 3] = (rgb >> 16) * key + highlight;
      out[i + 4] = ((rgb >> 8) & 255) * key + highlight + 2;
      out[i + 5] = (rgb & 255) * (0.9 + light * 0.105) + highlight + 7;
    }
  }

  private triangle(
    ia: number,
    ib: number,
    ic: number,
    pixels: Uint8ClampedArray,
  ) {
    const v = this.view,
      size = this.size,
      depth = this.z;
    const ax = v[ia],
      ay = v[ia + 1],
      az = v[ia + 2];
    const bx = v[ib],
      by = v[ib + 1],
      bz = v[ib + 2],
      cx = v[ic],
      cy = v[ic + 1],
      cz = v[ic + 2];
    const det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);

    if (Math.abs(det) < 0.0001) {
      return;
    }
    const top = Math.max(0, Math.ceil(Math.min(ay, by, cy))),
      bottom = Math.min(size - 1, Math.max(ay, by, cy));
    const left = Math.max(0, Math.ceil(Math.min(ax, bx, cx))),
      right = Math.min(size - 1, Math.max(ax, bx, cx)) | 0;

    if (top > bottom || left > right) {
      return;
    }
    const dx1 = (by - cy) / det,
      dy1 = (cx - bx) / det,
      dx2 = (cy - ay) / det,
      dy2 = (ax - cx) / det;

    for (let y = top; y <= bottom; y++) {
      let u = dx1 * (left - cx) + dy1 * (y - cy),
        w = dx2 * (left - cx) + dy2 * (y - cy);

      for (let x = left; x <= right; x++, u += dx1, w += dx2) {
        const t = 1 - u - w;

        if (u < -0.00001 || w < -0.00001 || t < -0.00001) {
          continue;
        }
        const index = y * size + x;
        const z = u * az + w * bz + t * cz;

        if (z <= depth[index]) {
          continue;
        }
        depth[index] = z;
        const idx = index * pixelStride;

        pixels[idx] = u * v[ia + 3] + w * v[ib + 3] + t * v[ic + 3];
        pixels[idx + 1] = u * v[ia + 4] + w * v[ib + 4] + t * v[ic + 4];
        pixels[idx + 2] = u * v[ia + 5] + w * v[ib + 5] + t * v[ic + 5];
        pixels[idx + 3] = 255;
      }
    }
  }

  // Screen-space contact shading and a cobalt silhouette like the printed deck.
  private ink(pixels: Uint8ClampedArray) {
    const size = this.size,
      d = this.z;
    const w = Math.max(1, Math.round(size / 143)),
      h = w * size;
    const threshold = size * 0.043;

    for (let i = h * 2; i < d.length - h * 2; i++) {
      const z = d[i];

      if (z === -Infinity) {
        continue;
      }
      const idx = i * pixelStride;
      const edge = z - Math.min(d[i - w], d[i + w], d[i - h], d[i + h]);
      const contact =
        Math.max(d[i - 2 * w], d[i + 2 * w], d[i - 2 * h], d[i + 2 * h]) - z;
      const tone =
        edge === Infinity
          ? 1
          : edge > threshold
            ? Math.min(0.86, 0.31 + (edge / size) * 3)
            : contact > threshold
              ? Math.min(0.42, (contact / size) * 1.8)
              : 0;

      if (tone) {
        pixels[idx] += (17 - pixels[idx]) * tone;
        pixels[idx + 1] += (43 - pixels[idx + 1]) * tone;
        pixels[idx + 2] += (84 - pixels[idx + 2]) * tone;
      }
    }
  }

  draw(pixels: Uint8ClampedArray, yaw: number, pitch: number, zoom = 1) {
    this.project(yaw, pitch, zoom);
    this.z.fill(-Infinity);
    pixels.fill(0);
    const f = this.index;

    for (let i = 0; i < f.length; i += 3) {
      this.triangle(
        f[i] * stride,
        f[i + 1] * stride,
        f[i + 2] * stride,
        pixels,
      );
    }
    this.ink(pixels);
  }
}
