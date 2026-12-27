import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { LOCATIONS, type LocationId } from 'contexts/game/model/GameStore/save';
import type { Dialog } from 'contexts/game/model/GameStore/types';
import Prince from 'entities/Prince/ui/Prince';
import { NAMES } from 'entities/Recipe/model/catalog';
import { BASE, BONUS, HINT_COST } from 'entities/Recipe/model/rules';
import Stickers from 'features/awards/ui/Stickers';
import RecipeDetails from 'features/recipes/ui/RecipeDetails';
import Purchase from 'features/shop/ui/Purchase';
import ShoppingList from 'features/shopping/ui/ShoppingList';
import ActionButton from 'shared/ui/ActionButton';
import { BaseClickable } from 'shared/ui/BaseClickable';
import Modal from 'shared/ui/Modal';
import IconChevronRight from 'shared/ui/icons/IconChevronRight';
import IconCircleCheck from 'shared/ui/icons/IconCircleCheck';
import IconHelp from 'shared/ui/icons/IconHelp';
import IconLock from 'shared/ui/icons/IconLock';
import IconMapPin from 'shared/ui/icons/IconMapPin';
import IconMusic from 'shared/ui/icons/IconMusic';
import IconMusicOff from 'shared/ui/icons/IconMusicOff';
import IconRefresh from 'shared/ui/icons/IconRefresh';
import IconSparkles from 'shared/ui/icons/IconSparkles';
import IconVolume from 'shared/ui/icons/IconVolume';
import IconVolumeOff from 'shared/ui/icons/IconVolumeOff';

import Coast from '../Coast';

import s from './Dialogs.module.scss';

const getTitle = (dialog: Dialog): string => {
  switch (dialog.kind) {
    case 'purchase':
      return (
        NAMES[dialog.offer.id] + (dialog.offer.kind === 'upgrade' ? ' II' : '')
      );
    case 'receipt':
      return dialog.recipe.name;
    case 'settings':
      return 'Меню';
    case 'reset':
      return 'Начать заново?';
    case 'guide':
      return 'Как играть';
    case 'hints':
      return 'Намёк принца';
    case 'coast':
      return 'Кухня «У моря»';
    case 'locations':
      return 'Где готовим?';
    case 'cart':
      return 'Список покупок';
    case 'stickers':
      return 'Мои наклейки';
  }
};
const Dialogs: React.FC = () => {
  const store = useGameStore();
  const { dialog, data } = store;

  const location = React.useCallback(
    (id: LocationId) => {
      if (id === 'coast' && !data.coastUnlocked) {
        store.open({ kind: 'coast' });
      } else {
        store.setLocation(id);
      }
    },
    [store, data],
  );

  if (!dialog) {
    return null;
  }
  const { kind } = dialog;

  return (
    <Modal
      key={getTitle(dialog)}
      title={getTitle(dialog)}
      onClose={store.close}
    >
      {kind === 'coast' && <Coast detail />}
      {kind === 'cart' && <ShoppingList />}
      {kind === 'stickers' && <Stickers />}
      {kind === 'purchase' && <Purchase offer={dialog.offer} />}
      {kind === 'receipt' && <RecipeDetails recipe={dialog.recipe} />}
      {kind === 'settings' && (
        <div className={s.root}>
          <div className={s.root__day}>
            Смена {data.day} · {store.score} очков
          </div>
          <BaseClickable
            value={{ kind: 'guide' } as const}
            onClickWithValue={store.open}
          >
            <IconHelp />
            Как играть
            <IconChevronRight />
          </BaseClickable>
          <BaseClickable
            value={{ kind: 'locations' } as const}
            onClickWithValue={store.open}
          >
            <IconMapPin />
            {LOCATIONS[data.location]}
            <IconChevronRight />
          </BaseClickable>
          <BaseClickable aria-pressed={data.music} onClick={store.toggleMusic}>
            {data.music ? <IconMusic /> : <IconMusicOff />} Музыка
            <b>{data.music ? 'Вкл' : 'Выкл'}</b>
          </BaseClickable>
          <BaseClickable aria-pressed={data.sound} onClick={store.toggleSound}>
            {data.sound ? <IconVolume /> : <IconVolumeOff />}Звуки
            <b>{data.sound ? 'Вкл' : 'Выкл'}</b>
          </BaseClickable>
          <BaseClickable
            aria-pressed={data.motion}
            onClick={store.toggleMotion}
          >
            <IconSparkles />
            Анимация<b>{data.motion ? 'Вкл' : 'Выкл'}</b>
          </BaseClickable>
          <BaseClickable
            value={{ kind: 'reset' } as const}
            onClickWithValue={store.open}
          >
            <IconRefresh />
            Начать заново
            <IconChevronRight />
          </BaseClickable>
        </div>
      )}
      {kind === 'reset' && (
        <>
          <p>Сбросятся прогресс и рекорд. Полка и настройки останутся.</p>
          <ActionButton onClick={store.close}>Вернуться</ActionButton>
          <ActionButton secondary onClick={store.reset}>
            Сбросить игру
          </ActionButton>
        </>
      )}
      {kind === 'locations' && (
        <div className={s.root}>
          {(Object.keys(LOCATIONS) as LocationId[]).map((id) => {
            const locked = id === 'coast' && !data.coastUnlocked;
            const active = data.location === id;

            return (
              <BaseClickable
                key={id}
                data-place={id}
                data-locked={locked && !store.canUnlockCoast}
                aria-pressed={active}
                value={id}
                onClickWithValue={location}
              >
                <span className={s.root__postcard} aria-hidden />
                <span className={s.root__caption}>
                  {active && <IconCircleCheck size={20} />}
                  {locked ? 'Кухня «У моря»' : LOCATIONS[id]}
                  {locked && !store.canUnlockCoast && (
                    <IconLock size={18} aria-label="Закрыто" />
                  )}
                  {locked && store.canUnlockCoast && <b>Открыть</b>}
                </span>
              </BaseClickable>
            );
          })}
        </div>
      )}
      {kind === 'hints' && (
        <div className={s.root__clue}>
          <Prince mood={data.hint ? 'wink' : 'thinking'} />
          {data.hint ? (
            <>
              <strong aria-live="polite">{data.hint}</strong>
              <ActionButton onClick={store.close}>На кухню</ActionButton>
            </>
          ) : (
            <>
              <p>Намёк останется до подачи.</p>
              <ActionButton
                disabled={data.balance < HINT_COST}
                amount={-HINT_COST}
                onClick={store.buyHint}
              >
                {data.balance < HINT_COST
                  ? 'Не хватает очков'
                  : 'Получить намёк'}
              </ActionButton>
            </>
          )}
        </div>
      )}
      {kind === 'guide' && (
        <>
          <div className={s.root__guide}>
            <p>
              <strong>Три разных блюда за смену.</strong> Соедини 2–3 карты.
              Чтобы снять карту, нажми её снова.
            </p>
            <p>
              На кухне видны карты для новых блюд. Знакомые блюда повторяй из
              книги.
            </p>
            <p>
              <strong>+{BASE}</strong> за блюдо, <strong>+{BONUS}</strong> за
              заказ принца. Ещё <strong>+{BONUS}</strong> за новый рецепт или
              повтор с картой II.
            </p>
            <p>
              Принц дарит карты за первые два блюда, со второй смены — за
              третье. Покупай карты и улучшения за очки. Счёт смены при этом
              сохраняется.
            </p>
            <p>Продукты с «Моей полки» не попадут в список покупок.</p>
          </div>
          <ActionButton onClick={store.close}>Понятно</ActionButton>
        </>
      )}
    </Modal>
  );
};

export default observer(Dialogs);
