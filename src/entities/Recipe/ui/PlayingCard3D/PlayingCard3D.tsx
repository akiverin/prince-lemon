import * as React from 'react';

import { NAMES } from 'entities/Recipe/model/catalog';
import { PRODUCT_IDS, type ProductId } from 'entities/Recipe/model/types';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';

import s from './PlayingCard3D.module.scss';

type Props = { id: ProductId; level: boolean; motion: boolean };
type Touch = React.PointerEvent<HTMLButtonElement>;
type Grip = {
  pointer: number;
  x: number;
  y: number;
  width: number;
  start: number;
  angle: number;
};

const PlayingCard3D: React.FC<Props> = ({ id, level, motion }) => {
  const card = React.useRef<HTMLSpanElement>(null);
  const grip = React.useRef<Grip | null>(null);
  const angle = React.useRef(0);
  const moved = React.useRef(false);
  const [reverse, setReverse] = React.useState(false);
  const rank = level ? 'II' : 'I';
  const serial = String(PRODUCT_IDS.indexOf(id) + 1).padStart(2, '0');

  const attach = React.useCallback((el: HTMLSpanElement | null) => {
    card.current = el;
    if (el) {
      grip.current = null;
      moved.current = false;
      angle.current = 0;
      setReverse(false);
    }
  }, []);

  const turn = React.useCallback((yaw: number, pitch = 0) => {
    const el = card.current;

    if (!el) {
      return;
    }
    el.style.transform = 'rotateX(' + pitch + 'deg) rotateY(' + yaw + 'deg)';
    el.toggleAttribute('data-back', Math.abs(Math.round(yaw / 180) % 2) === 1);
    const light = 50 + 42 * Math.sin((yaw * Math.PI) / 90);

    el.style.setProperty('--light', light + '%');
  }, []);

  const settle = React.useCallback(
    (yaw: number) => {
      const face = Math.round(yaw / 180);

      angle.current = face * 180;
      if (card.current) {
        delete card.current.dataset.drag;
      }
      turn(angle.current);
      setReverse(Math.abs(face % 2) === 1);
    },
    [turn],
  );

  const hold = React.useCallback((event: Touch) => {
    if (!event.isPrimary || event.button !== 0 || grip.current) {
      return;
    }
    const el = event.currentTarget;

    el.setPointerCapture(event.pointerId);
    moved.current = false;
    grip.current = {
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      width: Math.max(1, el.clientWidth),
      start: angle.current,
      angle: angle.current,
    };
  }, []);

  const drag = React.useCallback(
    (event: Touch) => {
      const p = grip.current;

      if (!p || p.pointer !== event.pointerId) {
        return;
      }
      const dx = event.clientX - p.x,
        dy = event.clientY - p.y;

      if (!moved.current && Math.hypot(dx, dy) < 5) {
        return;
      }
      moved.current = true;
      if (card.current && card.current.dataset.drag === undefined) {
        card.current.dataset.drag = '';
      }
      p.angle = p.start + (dx * 236) / p.width;
      turn(p.angle, Math.min(43, Math.max(-43, (-dy * 114) / p.width)));
    },
    [turn],
  );

  const drop = React.useCallback(
    (event: Touch) => {
      const p = grip.current;

      if (!p || p.pointer !== event.pointerId) {
        return;
      }
      grip.current = null;
      if (moved.current) {
        settle(p.angle);
      }
    },
    [settle],
  );

  const flip = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (event.detail !== 0 && moved.current) {
        return;
      }
      settle(angle.current + 180);
    },
    [settle],
  );

  return (
    <BaseClickable
      className={s.root}
      data-gold={level}
      data-motion={motion}
      onPointerDown={hold}
      onPointerMove={drag}
      onPointerUp={drop}
      onPointerCancel={drop}
      onLostPointerCapture={drop}
      onClick={flip}
      aria-label={
        NAMES[id] +
        ', уровень ' +
        rank +
        '. ' +
        (reverse ? 'Показать лицо карты' : 'Перевернуть карту')
      }
    >
      <span key={id} className={s.root__body} ref={attach} aria-hidden="true">
        <span className={s.root__core} />
        <span className={s.root__sides} />
        <span className={s.root__ends} />
        <span className={s.root__front}>
          <span className={s.root__paper}>
            <span className={s.root__serial}>№ {serial}</span>
            <span className={s.root__crest} />
            <span className={s.root__rank}>{rank}</span>
            <span className={s.root__plate}>
              <Art name={id} className={s.root__art} />
            </span>
            <strong className={s.root__title}>{NAMES[id]}</strong>
            <span className={s.root__seal} />
          </span>
        </span>
        <span className={s.root__back} />
      </span>
    </BaseClickable>
  );
};

export default PlayingCard3D;
