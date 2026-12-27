import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { BONUS, type Offer } from 'entities/Recipe/model/rules';
import ProductCard from 'entities/Recipe/ui/ProductCard';
import ActionButton from 'shared/ui/ActionButton';
import IconArrowRight from 'shared/ui/icons/IconArrowRight';

import s from './Purchase.module.scss';

const Purchase: React.FC<{ offer: Offer }> = ({ offer }) => {
  const store = useGameStore();
  const { data } = store;
  const { id, kind, missing, price } = offer;
  const allowed = store.canBuy(offer);
  const upgrade = kind === 'upgrade';
  const difference = price - data.balance;
  const blocker =
    data.phase !== 'kitchen'
      ? 'Покупки во время смены'
      : upgrade && missing.length
        ? 'Сначала собери карты'
        : difference > 0
          ? 'Не хватает ' + difference + ' очков'
          : 'Недоступно';

  const note = upgrade
    ? 'Повтор блюда с этой картой даёт ещё ' + BONUS + ' очков.'
    : missing.length
      ? 'Карта уйдёт в запас, пока нет пары.'
      : 'Можно сразу готовить новое блюдо.';

  return (
    <div className={s.root}>
      <div className={s.root__upgrade}>
        {upgrade && (
          <>
            <ProductCard id={id} locked onPick={store.toggleCard} />
            <IconArrowRight size={34} />
          </>
        )}
        <ProductCard
          id={id}
          selected
          locked
          level={upgrade}
          onPick={store.toggleCard}
        />
      </div>
      <p>{note}</p>
      <ActionButton
        disabled={!allowed}
        amount={-price}
        onClick={store.purchase}
        sound="reward"
      >
        {allowed ? (upgrade ? 'Улучшить' : 'Купить') : blocker}
      </ActionButton>
    </div>
  );
};

export default observer(Purchase);
