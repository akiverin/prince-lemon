import * as React from 'react';

import kitchen from 'assets/kitchen.svg?raw';
import meals from 'assets/meals.svg?raw';
import russian from 'assets/russian.svg?raw';
import traditional from 'assets/traditional.svg?raw';

import s from './Sprites.module.scss';

// Only bundled artwork. Keeping symbols in this document preserves nested references in WebKit.
const Sprites: React.FC = () => {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    const parser = new DOMParser();
    const container = ref.current;
    const artwork = [kitchen, meals, russian, traditional].map(
      (source) =>
        parser.parseFromString(source, 'image/svg+xml').documentElement,
    );

    container?.replaceChildren(...artwork);

    return () => container?.replaceChildren();
  }, []);

  return <div ref={ref} aria-hidden="true" className={s.root} />;
};

export default React.memo(Sprites);
