import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { LOCATIONS } from 'contexts/game/model/GameStore/save';
import { BaseClickable } from 'shared/ui/BaseClickable';
import Coin from 'shared/ui/Coin';
import IconChevronDown from 'shared/ui/icons/IconChevronDown';
import IconCookbook from 'shared/ui/icons/IconCookbook';
import IconFridge from 'shared/ui/icons/IconFridge';
import IconKitchen from 'shared/ui/icons/IconKitchen';
import IconLines from 'shared/ui/icons/IconLines';
import IconMapPin from 'shared/ui/icons/IconMapPin';
import IconMarket from 'shared/ui/icons/IconMarket';
import IconMusic from 'shared/ui/icons/IconMusic';
import IconMusicOff from 'shared/ui/icons/IconMusicOff';

import s from './GameHeader.module.scss';
const TABS = [
  { id: 'kitchen', text: 'Кухня', Icon: IconKitchen },
  { id: 'book', text: 'Книга', Icon: IconCookbook },
  { id: 'shop', text: 'Магазин', Icon: IconMarket },
] as const;
const GameHeader: React.FC = () => {
  const store = useGameStore();
  const { data, tab } = store;
  const openMenu = React.useCallback(
    () => store.open({ kind: 'settings' }),
    [store],
  );
  const locations = React.useCallback(
    () => store.open({ kind: 'locations' }),
    [store],
  );
  const balance = React.useCallback(
    () => store.open({ kind: 'stickers' }),
    [store],
  );

  return (
    <header className={s.root} inert={store.animating}>
      <div className={s.root__brand}>
        <BaseClickable
          aria-label="Меню"
          className={s.root__round}
          onClick={openMenu}
        >
          <IconLines size={23} />
        </BaseClickable>
        <span className={s.root__name}>Принц Лимон</span>
      </div>
      <nav className={s.root__nav} aria-label="Разделы">
        {TABS.map(({ id, text, Icon }) => (
          <BaseClickable
            key={id}
            value={id}
            onClickWithValue={store.changeTab}
            aria-current={tab === id ? 'page' : undefined}
          >
            <span>
              <Icon size={28} />
            </span>
            {text}
          </BaseClickable>
        ))}
      </nav>
      <div className={s.root__tools}>
        <BaseClickable
          className={s.root__location}
          aria-label={'Сменить место. Сейчас — ' + LOCATIONS[data.location]}
          title="Сменить место"
          onClick={locations}
        >
          <IconMapPin size={21} />
          <span>{LOCATIONS[data.location]}</span>
          <IconChevronDown size={16} />
        </BaseClickable>
        <BaseClickable
          className={s.root__music}
          aria-label="Музыка"
          aria-pressed={data.music}
          onClick={store.toggleMusic}
          title={data.music ? 'Выключить музыку' : 'Включить музыку'}
        >
          {data.music ? <IconMusic size={22} /> : <IconMusicOff size={22} />}
        </BaseClickable>
        <BaseClickable
          className={s.root__fridge}
          aria-label="Наклейки на холодильнике"
          title="Мои наклейки"
          onClick={balance}
        >
          <IconFridge size={24} />
          {store.stickers.some((sticker) => sticker.won) && <i />}
        </BaseClickable>
        <BaseClickable
          data-balance
          className={s.root__balance}
          aria-label={'Баланс ' + data.balance + ' очков. Открыть наклейки'}
          onClick={balance}
        >
          <Coin key={data.balance} />
          <strong key={String(data.balance) + 'points'}>{data.balance}</strong>
        </BaseClickable>
      </div>
    </header>
  );
};

export default observer(GameHeader);
