import * as React from 'react';

import { orbit } from './orbit';

type Props = {
  id: string;
  name: string;
  motion: boolean;
  zoom: boolean;
  pitch: number;
  className: string;
};
const Turntable: React.FC<Props> = ({
  id,
  name,
  motion,
  zoom,
  pitch,
  className,
}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const viewer = React.useRef<ReturnType<typeof orbit>>(undefined);

  React.useLayoutEffect(() => {
    if (!ref.current) {
      return;
    }
    const active = orbit(ref.current, id, pitch, motion);

    viewer.current = active;

    return () => active?.dispose();
  }, [id, pitch, motion]);
  React.useLayoutEffect(
    () => viewer.current?.zoom(zoom),
    [zoom, id, pitch, motion],
  );

  return (
    <canvas
      ref={ref}
      width={480}
      height={480}
      className={className}
      tabIndex={0}
      aria-label={
        name +
        '. Вращай мышью, пальцем или стрелками. Home возвращает начальный вид.'
      }
      role="img"
    />
  );
};

export default Turntable;
