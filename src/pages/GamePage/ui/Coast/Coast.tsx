import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { NAMES } from 'entities/Recipe/model/catalog';
import { PACKS } from 'entities/Recipe/model/rules';
import ActionButton from 'shared/ui/ActionButton';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconChevronRight from 'shared/ui/icons/IconChevronRight';
import IconLock from 'shared/ui/icons/IconLock';

import s from './Coast.module.scss';

const Coast: React.FC<{ detail?: boolean }> = ({ detail }) => {
  const store = useGameStore();
  const { canUnlockCoast, data } = store;
  const open = React.useCallback(() => store.open({ kind: 'coast' }), [store]);
  const unlock = React.useCallback(() => {
    store.unlockCoast();
    if (data.coastUnlocked) {
      store.open({ kind: 'coast' });
    }
  }, [store, data]);
  const proceed = React.useCallback(() => {
    if (data.phase === 'menu') {
      store.nextDay();
    } else {
      store.changeTab('kitchen');
    }
  }, [store, data]);

  const requirement =
    data.day === 1 ? 'Заверши первую смену' : 'Заверши подачу';

  if (detail) {
    return (
      <div className={s.root} data-detail>
        <div className={s.root__view} />
        {data.coastUnlocked ? (
          <>
            <div className={s.root__cards}>
              {PACKS.coast.cards.map((id) => (
                <div key={id}>
                  <Art name={id} />
                  <strong>{NAMES[id]}</strong>
                </div>
              ))}
            </div>
            <p>Готовь блюда обеих кухонь!</p>
            <ActionButton onClick={proceed}>
              {data.phase === 'menu' ? 'Начать смену' : 'На кухню'}
            </ActionButton>
          </>
        ) : (
          <>
            <p>Три карты и новые рецепты.</p>
            {canUnlockCoast ? (
              <ActionButton onClick={unlock} sound="reward">
                Открыть бесплатно
              </ActionButton>
            ) : (
              <p>{requirement}.</p>
            )}
          </>
        )}
      </div>
    );
  }

  if (data.coastUnlocked) {
    return null;
  }

  return (
    <BaseClickable className={s.root} onClick={open}>
      <div className={s.root__view} />
      <div>
        <strong>Кухня «У моря»</strong>
        <small>{canUnlockCoast ? 'Открыть бесплатно' : requirement}</small>
      </div>
      {canUnlockCoast ? <IconChevronRight /> : <IconLock size={20} />}
    </BaseClickable>
  );
};

export default observer(Coast);
