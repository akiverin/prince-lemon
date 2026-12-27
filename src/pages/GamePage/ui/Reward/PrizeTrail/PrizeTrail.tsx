import * as React from 'react';
import { createPortal } from 'react-dom';

import Coin from 'shared/ui/Coin';

import s from './PrizeTrail.module.scss';

const move = (x: number, y: number) => `translate(${x}px,${y}px) `;
const PrizeTrail: React.FC = () => {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const prize = document.querySelector('[data-prize]');
    const balance = document.querySelector('[data-balance]');

    if (
      !ref.current ||
      !prize ||
      !balance ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const source = prize.getBoundingClientRect();
    const target = balance.getBoundingClientRect();
    const x = source.left + source.width / 2;
    const y = source.top + source.height / 2;
    const endX = target.left + target.width * 0.3;
    const endY = target.top + target.height / 2;
    const animations = Array.from(ref.current.children).map((coin, i) =>
      coin.animate(
        [
          { transform: move(x, y) + 'scale(0.35)', opacity: 0 },
          {
            transform:
              move(x + (endX - x) * 0.22 + 30 - i * 10, y - 85 + i * 5) +
              'scale(1.34) rotateY(200deg)',
            opacity: 1,
            offset: 0.32,
          },
          {
            transform: move(endX, endY) + 'scale(0.8) rotateY(720deg)',
            opacity: 1,
            offset: 0.94,
          },
          { transform: move(endX, endY) + 'scale(0.35)', opacity: 0 },
        ],
        { duration: 710, delay: 380 + i * 80, easing: 'ease-in-out' },
      ),
    );

    animations.push(
      balance.animate([{ scale: 1 }, { scale: 1.1 }, { scale: 1 }], {
        duration: 340,
        delay: 1110,
      }),
    );

    return () => animations.forEach((item) => item.cancel());
  }, []);

  return createPortal(
    <div aria-hidden className={s.root} ref={ref}>
      <Coin />
      <Coin />
      <Coin />
      <Coin />
      <Coin />
    </div>,
    document.body,
  );
};

export default PrizeTrail;
