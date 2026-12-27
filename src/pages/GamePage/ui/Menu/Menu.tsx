import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import Prince from 'entities/Prince/ui/Prince';
import { BASE, BONUS, COURSES } from 'entities/Recipe/model/rules';
import ActionButton from 'shared/ui/ActionButton';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconAward from 'shared/ui/icons/IconAward';
import IconChevronRight from 'shared/ui/icons/IconChevronRight';

import Coast from '../Coast';

import s from './Menu.module.scss';

const Menu: React.FC = () => {
  const store = useGameStore();
  const { score, data, menu } = store;
  const matched = data.menu.filter((course) => course.matched).length;
  const perfect = matched === COURSES;
  const cart = React.useCallback(() => store.open({ kind: 'cart' }), [store]);
  const awards = React.useCallback(
    () => store.open({ kind: 'stickers' }),
    [store],
  );

  return (
    <div className={s.root}>
      <div className={s.root__banner}>
        <Prince mood={perfect ? 'feast' : 'wink'} />
        <span>Смена {data.day}</span>
      </div>
      <h1>{perfect ? 'Принц в восторге!' : 'К столу подано!'}</h1>
      <div className={s.root__stats} data-perfect={perfect}>
        <div>
          <strong>
            {score}/{COURSES * (BASE + BONUS * 2)}
          </strong>
          Очки
        </div>
        <div>
          <strong>
            {matched}/{COURSES}
          </strong>
          Заказы
        </div>
        <div>
          <strong>
            {data.discovered.length}/{store.book.length}
          </strong>
          В книге
        </div>
      </div>
      {menu.map((r, i) => (
        <BaseClickable
          key={r.id}
          className={s.root__meal}
          value={r}
          onClickWithValue={store.showRecipe}
        >
          <Art name={r.id} />
          <strong>{r.name}</strong>
          <b>+{data.menu[i].score}</b>
          <IconChevronRight size={19} />
        </BaseClickable>
      ))}
      {store.stamp && (
        <strong className={s.root__stamp}>
          <Art name="slice" />
          Один лимон на два блюда
        </strong>
      )}
      <BaseClickable onClick={awards} className={s.root__awards}>
        <IconAward />
        Наклейки · {store.stickers.filter((s) => s.won).length} из{' '}
        {store.stickers.length}
        <IconChevronRight size={18} />
      </BaseClickable>
      <Coast />
      <ActionButton onClick={cart} secondary>
        Список покупок
      </ActionButton>
      <ActionButton onClick={store.nextDay}>Следующая смена</ActionButton>
    </div>
  );
};

export default observer(Menu);
