import { buildModel } from 'entities/Recipe/model/sculpt/model';
import { Painter } from 'entities/Recipe/model/sculpt/paint';

export const orbit = (
  canvas: HTMLCanvasElement,
  id: string,
  pitch: number,
  motion: boolean,
) => {
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return;
  }
  const size = canvas.width;
  const frame = ctx.createImageData(size, size);
  const painter = new Painter(buildModel(id), size);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dx = 0,
    dy = 0,
    zoom = 1,
    lastTime = performance.now(),
    drag: number | undefined;
  let yaw = 0.28,
    tilt = pitch,
    handle = 0,
    x = 0,
    y = 0;
  const draw = () => painter.draw(frame.data, yaw, tilt, zoom);
  const tick = (time: number) => {
    const dt = Math.min(34, Math.max(1, time - lastTime));

    lastTime = time;
    if (drag === undefined && motion && !reduced.matches) {
      yaw += dx * dt;
      tilt += dy * dt;
      dx *= 0.891 ** (dt / 16);
      dy *= 0.86 ** (dt / 16);
    } else if (!motion || reduced.matches) {
      dx = dy = 0;
    }
    tilt = Math.max(-1.48, Math.min(1.54, tilt));
    draw();
    ctx.putImageData(frame, 0, 0);
    handle =
      drag === undefined && Math.abs(dx) + Math.abs(dy) > 0.00022
        ? requestAnimationFrame(tick)
        : 0;
  };
  const render = () => {
    if (!handle) {
      handle = requestAnimationFrame(tick);
    }
  };
  const down = (e: PointerEvent) => {
    if (!e.isPrimary || e.button !== 0) {
      return;
    }
    canvas.setPointerCapture(e.pointerId);
    x = e.clientX;
    y = e.clientY;
    drag = e.pointerId;
    dx = dy = 0;
    lastTime = performance.now();
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== drag) {
      return;
    }
    const scale = 4.5 / Math.max(1, canvas.clientWidth);
    const mx = (e.clientX - x) * scale,
      my = (e.clientY - y) * scale;

    yaw += mx;
    tilt += my;
    const dt = Math.max(12, performance.now() - lastTime);

    dx = mx / dt;
    dy = my / dt;
    x = e.clientX;
    y = e.clientY;
    render();
  };
  const up = (e: PointerEvent) => {
    if (e.pointerId !== drag) {
      return;
    }
    drag = undefined;
    if (performance.now() - lastTime > 62) {
      dx = dy = 0;
    }
    render();
  };
  const key = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowLeft':
        yaw -= Math.PI / 10;
        break;
      case 'ArrowRight':
        yaw += Math.PI / 10;
        break;
      case 'ArrowUp':
        tilt += 0.2;
        break;
      case 'ArrowDown':
        tilt -= 0.2;
        break;
      case 'Home':
        yaw = 0.28;
        tilt = pitch;
        break;
      default:
        return;
    }
    e.preventDefault();
    dx = dy = 0;
    render();
  };

  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('lostpointercapture', up);
  canvas.addEventListener('keydown', key);
  if (motion && !reduced.matches) {
    yaw = -0.42;
    dx = 0.005;
  }
  render();

  return {
    zoom: (large: boolean) => {
      zoom = large ? 1.315 : 1;
      render();
    },
    dispose: () => {
      cancelAnimationFrame(handle);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('lostpointercapture', up);
      canvas.removeEventListener('keydown', key);
    },
  };
};
