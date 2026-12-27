import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import Prince from 'entities/Prince/ui/Prince';
import { NAMES } from 'entities/Recipe/model/catalog';
import { PACKS } from 'entities/Recipe/model/rules';
import ActionButton from 'shared/ui/ActionButton';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconLock from 'shared/ui/icons/IconLock';
import Table from 'widgets/Table/ui/Table';

import s from './Pack.module.scss';

const Pack: React.FC = () => {
  const store = useGameStore();
  const { opened } = store.data;
  const cards = PACKS.russian.cards;
  const remaining = cards.length - opened.length;
  const ready = remaining === 0;
  const [deal, setDeal] = React.useState(false);
  const reveal = () => {
    setDeal(true);
    store.openPack();
  };
  const hero = (
    <div className={s.root}>
      <div className={s.root__mascot} data-ready={ready}>
        <Prince
          mood={ready ? 'excited' : opened.length ? 'thinking' : 'order'}
        />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className={s.root__fan} data-ready={ready} data-deal={deal}>
        {cards.map((id, index) => (
          <BaseClickable
            key={id}
            className={s.root__card}
            data-card={id}
            value={id}
            onClickWithValue={store.openCard}
            data-sound="pack"
            disabled={opened.includes(id)}
            aria-label={
              opened.includes(id) ? NAMES[id] : 'Открыть карту ' + (index + 1)
            }
          >
            <div className={s.root__pivot}>
              <div className={s.root__back}>
                ?<i />
                <i />
                <i />
              </div>
              <div className={s.root__front}>
                <Art name={id} />
                <strong>{NAMES[id]}</strong>
              </div>
            </div>
            {opened.includes(id) && (
              <span className={s.root__burst}>
                <i />
                <i />
                <i />
              </span>
            )}
          </BaseClickable>
        ))}
      </div>
    </div>
  );

  return (
    <Table mode="pack" hero={hero}>
      <span className={s.root__tag}>Русская кухня</span>
      <h1>{ready ? 'К плите, шеф!' : 'Шеф, я голоден!'}</h1>
      <p>
        {ready ? 'На кухне соедини 2–3 карты.' : 'Приготовь три разных блюда.'}
      </p>
      <div className={s.root__order}>
        <div>
          <Art name="blini" />
        </div>
        <span>
          Первый заказ<strong>Блины к столу!</strong>
        </span>
      </div>
      <ActionButton
        onClick={ready ? store.start : reveal}
        sound={ready ? 'pack' : 'deal'}
      >
        {ready
          ? 'На кухню'
          : remaining === 1
            ? 'Открыть последнюю'
            : 'Открыть ' + remaining + ' карты'}
      </ActionButton>
      <small className={s.root__next}>
        <IconLock size={16} /> «У моря» · после первой смены
      </small>
    </Table>
  );
};

export default observer(Pack);
