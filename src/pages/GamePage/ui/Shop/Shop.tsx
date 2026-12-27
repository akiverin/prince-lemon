import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { NAMES } from 'entities/Recipe/model/catalog';
import { COST, type Offer } from 'entities/Recipe/model/rules';
import ActionButton from 'shared/ui/ActionButton';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import Coin from 'shared/ui/Coin';
import IconLock from 'shared/ui/icons/IconLock';

import s from './Shop.module.scss';

const GROUPS = { card: 'Продукты', upgrade: 'Улучшения' };
const STATUS = {
  pack: 'Начни смену на кухне.',
  reward: 'Заверши подачу на кухне.',
  menu: 'Покупки доступны во время смены.',
  kitchen: '',
};
const Shop: React.FC = () => {
  const store = useGameStore();
  const [group, setGroup] = React.useState<Offer['kind']>(() =>
    store.offers.some((o) => o.kind === 'card') ? 'card' : 'upgrade',
  );
  const { data } = store;
  const list = store.offers.filter((o) => o.kind === group);
  const sections = [
    {
      title: 'Готовь сразу',
      items: list.filter((o) => !o.missing.length),
    },
    {
      title: group === 'card' ? 'В запас' : 'Нужны ещё карты',
      items: list.filter((o) => o.missing.length),
    },
  ];
  const back = React.useCallback(() => store.changeTab('kitchen'), [store]);

  return (
    <div className={s.root}>
      <div className={s.root__awning} aria-hidden="true">
        {Array.from({ length: 13 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <h1>Магазин</h1>
      {STATUS[data.phase] && <p>{STATUS[data.phase]}</p>}
      <div className={s.root__tabs}>
        {(Object.keys(GROUPS) as Offer['kind'][]).map((id) => (
          <BaseClickable
            key={id}
            value={id}
            aria-pressed={group === id}
            onClickWithValue={setGroup}
          >
            {GROUPS[id]} <Coin />
            {COST[id]}
          </BaseClickable>
        ))}
      </div>
      {!list.length && data.phase !== 'pack' && (
        <p>
          {group === 'card'
            ? 'Все доступные карты собраны!'
            : 'Пока нечего улучшать.'}
        </p>
      )}
      {sections.map(
        ({ title, items }) =>
          items.length > 0 && (
            <section className={s.root__section} key={group + title}>
              <h2>{title}</h2>
              <div className={s.root__list}>
                {items.map((offer) => (
                  <BaseClickable
                    key={offer.id}
                    className={s.root__tile}
                    value={offer}
                    onClickWithValue={store.inspect}
                    data-active={store.canBuy(offer)}
                    data-upgrade={group === 'upgrade'}
                    aria-label={
                      NAMES[offer.id] +
                      (group === 'upgrade' ? ' II' : '') +
                      ' · ' +
                      offer.price +
                      ' очков'
                    }
                  >
                    <Art name={offer.id} />
                    {group === 'upgrade' && <span>II</span>}
                    {group === 'upgrade' && !!offer.missing.length && (
                      <IconLock size={17} />
                    )}
                    <strong>{NAMES[offer.id]}</strong>
                  </BaseClickable>
                ))}
              </div>
            </section>
          ),
      )}
      <ActionButton onClick={back}>На кухню</ActionButton>
    </div>
  );
};

export default observer(Shop);
