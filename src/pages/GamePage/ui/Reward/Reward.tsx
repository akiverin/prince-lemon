import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { COURSES, BASE, BONUS } from 'entities/Recipe/model/rules';
import ProductCard from 'entities/Recipe/ui/ProductCard';
import Decal from 'features/awards/ui/Stickers/Decal';
import CardViewer from 'features/collection/ui/CardViewer';
import ActionButton from 'shared/ui/ActionButton';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconChevronRight from 'shared/ui/icons/IconChevronRight';
import Plate from 'widgets/Plate/ui/Plate';
import Table from 'widgets/Table/ui/Table';

import { useStagedAction } from '../../hooks/useStagedAction';
import PrinceLine from '../PrinceLine';

import PrizeTrail from './PrizeTrail';
import { verdict } from './verdict';

import s from './Reward.module.scss';

const Reward: React.FC = () => {
  const store = useGameStore();
  const { rewards, chosenReward, menu, data } = store;
  const sticker = store.stickers[store.newSticker];
  const course = data.menu[data.menu.length - 1];
  const meal = menu[menu.length - 1];
  const { start, busy } = useStagedAction(
    data.motion && !!chosenReward,
    530,
    store.claim,
  );
  const { nextGiftIn } = store;
  const line = verdict(course, data.day, menu.length);
  const hero = (
    <div className={s.root}>
      {data.motion && <PrizeTrail />}
      <div className={s.root__confetti} aria-hidden>
        {Array.from({ length: 30 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <PrinceLine {...line} />
      <Plate dish={course.id} badge={meal.name} prize={course.score} />
    </div>
  );
  const claimLabel = chosenReward
    ? 'Забрать'
    : menu.length === COURSES
      ? 'Итоги смены'
      : 'Следующий заказ';
  const title = chosenReward
    ? rewards.length === 2
      ? 'Выбери продукт'
      : 'Подарок принца'
    : course.matched
      ? 'Заказ выполнен!'
      : 'Блюдо подано!';

  return (
    <Table mode="reward" hero={hero}>
      <div className={s.root__heading}>
        <h1>{title}</h1>
        <CardViewer disabled={busy} dish={course.id} />
      </div>
      {sticker && (
        <BaseClickable
          disabled={busy}
          className={s.root__sticker}
          value={{ kind: 'stickers' } as const}
          onClickWithValue={store.open}
        >
          <span>
            <Decal
              position={store.newSticker}
              title={sticker.title}
              won
              bowl={sticker.id === 'bowl'}
            />
          </span>
          Новая наклейка
          <IconChevronRight size={18} />
        </BaseClickable>
      )}
      {data.covers.includes(meal.id) && menu.length === 1 && course.matched && (
        <strong className={s.root__cover}>Загадка решена!</strong>
      )}
      {chosenReward && (
        <div className={s.root__choices} data-taking={busy} inert={busy}>
          {rewards.map(({ id, missing }) => (
            <ProductCard
              key={id}
              big
              id={id}
              selected={id === chosenReward.id}
              caption={missing.length ? 'В запас' : undefined}
              onPick={store.selectReward}
            />
          ))}
        </div>
      )}
      {!chosenReward && nextGiftIn !== null && (
        <div className={s.root__gift}>
          <span aria-hidden="true">
            {Array.from({ length: COURSES }, (_, idx) => (
              <i data-filled={idx < COURSES - nextGiftIn} key={idx} />
            ))}
          </span>
          {nextGiftIn === 1
            ? 'Карта за следующее блюдо'
            : 'До карты ещё ' + nextGiftIn + ' блюда'}
        </div>
      )}
      <div className={s.root__breakdown}>
        Готовка {BASE}
        {course.bonus !== 'none' &&
          '  +  ' +
            (course.bonus === 'new' ? 'открытие' : 'мастерство') +
            ' ' +
            BONUS}
        {course.matched && '  +  заказ ' + BONUS}
      </div>
      <ActionButton onClick={start} disabled={busy} sound="reward">
        {claimLabel}
      </ActionButton>
    </Table>
  );
};

export default observer(Reward);
