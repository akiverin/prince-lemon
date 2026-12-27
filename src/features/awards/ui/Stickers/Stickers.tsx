import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconCircleCheck from 'shared/ui/icons/IconCircleCheck';
import IconLock from 'shared/ui/icons/IconLock';
import IconTrophy from 'shared/ui/icons/IconTrophy';

import Decal from './Decal';

import s from './Stickers.module.scss';

const Stickers: React.FC = () => {
  const { stickers, data, score, newSticker } = useGameStore();
  const [index, select] = React.useState(Math.max(0, newSticker));
  const current = stickers[index];
  const earned = stickers.filter((sticker) => sticker.won).length;

  return (
    <div className={s.root}>
      <div className={s.root__score}>
        <IconTrophy size={20} />
        Смена {data.day} · {score} из 300 <span>Рекорд {data.best}</span>
      </div>
      <div
        className={s.root__scene}
        role="group"
        aria-label="Наклейки на холодильнике"
      >
        <span className={s.root__second} aria-hidden="true" />
        <span className={s.root__steam} aria-hidden="true">
          <svg
            viewBox="0 0 28 56"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="4"
          >
            <path d="M14 53c10-16-20-26-4-47" />
            <path d="M22 40c7-10-9-18 0-31" />
          </svg>
        </span>
        <span className={s.root__sheen} aria-hidden="true" />
        <span className={s.root__cat} aria-hidden="true" />
        <Art name="pop" className={s.root__star} />
        <Art name="pop" className={s.root__star} />
        <Art name="pop" className={s.root__star} />
        {stickers.map(({ id, title, won }, position) => (
          <BaseClickable
            key={id}
            className={s.root__item}
            value={position}
            onClickWithValue={select}
            aria-label={title + (won ? ' · получена' : ' · закрыта')}
            aria-pressed={position === index}
            data-won={won}
            data-slot={position}
            data-sound={won ? 'reward' : undefined}
          >
            <Decal
              position={position}
              won={won}
              title={title}
              bowl={id === 'bowl'}
            />
          </BaseClickable>
        ))}
      </div>
      <div className={s.root__caption} aria-live="polite">
        <div key={current.id} className={s.root__info}>
          {current.won ? (
            <IconCircleCheck aria-label="Наклейка получена" />
          ) : (
            <IconLock aria-label="Наклейка закрыта" />
          )}
          <div>
            <strong>{current.title}</strong>
            <p>{current.info}</p>
          </div>
        </div>
        <span
          aria-label={'Собрано наклеек ' + earned + ' из ' + stickers.length}
        >
          {earned}/{stickers.length}
        </span>
      </div>
    </div>
  );
};

export default observer(Stickers);
