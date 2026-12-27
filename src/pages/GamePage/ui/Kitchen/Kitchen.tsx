import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { HINT_COST } from 'entities/Recipe/model/rules';
import ProductCard from 'entities/Recipe/ui/ProductCard';
import CardViewer from 'features/collection/ui/CardViewer';
import ActionButton from 'shared/ui/ActionButton';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconBulb from 'shared/ui/icons/IconBulb';
import IconX from 'shared/ui/icons/IconX';
import { playEffect } from 'shared/utils/playEffect';
import Plate from 'widgets/Plate/ui/Plate';
import Table from 'widgets/Table/ui/Table';

import { useStagedAction } from '../../hooks/useStagedAction';
import PrinceLine from '../PrinceLine';

import { getAdvice } from './getAdvice';

import s from './Kitchen.module.scss';

const Kitchen: React.FC = () => {
  const store = useGameStore();
  const { guest, mystery, data, preview, menu, kitchenCards } = store;
  const { selected, levels } = data;
  const [showRepeats, setShowRepeats] = React.useState(false);
  const repeat = React.useCallback(() => setShowRepeats(true), []);
  const shop = React.useCallback(() => store.changeTab('shop'), [store]);
  const hints = React.useCallback(() => store.open({ kind: 'hints' }), [store]);
  const finish = () => {
    if (data.sound) {
      playEffect('reward');
    }
    store.cook();
  };
  const { busy, start } = useStagedAction(data.motion, 1240, finish);
  const { heading, text, mood } = getAdvice(store);
  const hero = (
    <div className={s.root}>
      <PrinceLine
        mood={mood}
        text={text}
        order={{
          title: mystery ? 'Загадка' : (guest?.category ?? 'Заказ'),
          index: menu.length + 1,
          matched: preview?.matched,
        }}
      />
      <Plate
        cooking={busy}
        dish={preview?.id}
        pieces={selected}
        badge={preview?.bonus === 'new' ? 'Новый рецепт' : undefined}
        mystery={mystery ? guest?.id : undefined}
        count={guest?.ingredients.length}
      />
    </div>
  );

  if (
    !showRepeats &&
    !store.freshOptions.length &&
    !selected.length &&
    !data.hint
  ) {
    return (
      <Table mode="kitchen" hero={hero}>
        <h1>
          {store.offers.length
            ? 'Пока все рецепты знакомы'
            : 'Повторим любимое?'}
        </h1>
        <ActionButton onClick={repeat}>Повторить блюдо</ActionButton>
        {store.offers.length > 0 && (
          <ActionButton onClick={shop} secondary>
            В магазин
          </ActionButton>
        )}
      </Table>
    );
  }

  return (
    <Table mode="kitchen" hero={hero}>
      <div className={s.root__heading} aria-live="polite">
        <h1 key={heading}>{heading}</h1>
        {!selected.length && <CardViewer disabled={busy} />}
        {!!selected.length && (
          <BaseClickable
            className={s.root__clear}
            onClick={store.clearSelected}
            disabled={busy}
            aria-label="Очистить тарелку"
            title="Очистить тарелку"
          >
            <IconX size={20} stroke={2.7} />
          </BaseClickable>
        )}
      </div>
      <div
        className={s.root__grid}
        data-long={kitchenCards.length > 6}
        data-count={kitchenCards.length}
        inert={busy}
      >
        {kitchenCards.map((id) => (
          <ProductCard
            key={id}
            id={id}
            half={
              id === 'lemon' &&
              menu.some((d) => d.id === 'bigSalad') &&
              !store.stamp
            }
            level={levels.includes(id)}
            selected={selected.includes(id)}
            onPick={store.toggleCard}
          />
        ))}
      </div>
      <div className={s.root__actions} key={preview ? 'cook' : 'hint'}>
        {preview ? (
          <ActionButton
            onClick={start}
            disabled={busy}
            sound="cook"
            amount={preview.score}
          >
            {busy ? 'Готовим…' : 'Приготовить'}
          </ActionButton>
        ) : (
          <ActionButton
            secondary
            onClick={hints}
            amount={data.hint ? undefined : -HINT_COST}
          >
            <span className={s.root__help}>
              <IconBulb size={22} />
              {data.hint ? 'Ещё раз' : 'Подсказка'}
            </span>
          </ActionButton>
        )}
      </div>
    </Table>
  );
};

export default observer(Kitchen);
