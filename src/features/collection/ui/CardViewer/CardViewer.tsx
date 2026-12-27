import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';
import { RECIPES } from 'entities/Recipe/model/catalog';
import type { ProductId } from 'entities/Recipe/model/types';
import PlayingCard3D from 'entities/Recipe/ui/PlayingCard3D';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import Modal from 'shared/ui/Modal';
import IconChevronLeft from 'shared/ui/icons/IconChevronLeft';
import IconChevronRight from 'shared/ui/icons/IconChevronRight';
import IconCube from 'shared/ui/icons/IconCube';
import IconRotate360 from 'shared/ui/icons/IconRotate360';
import IconZoomIn from 'shared/ui/icons/IconZoomIn';
import IconZoomOut from 'shared/ui/icons/IconZoomOut';

import s from './CardViewer.module.scss';

const Turntable = React.lazy<
  React.ComponentType<
    React.ComponentProps<typeof import('../Turntable').default>
  >
>(() =>
  import('../Turntable').catch(() => ({
    default: ({ id }: { id: string }) => <Art name={id} />,
  })),
);

type Props = {
  dish?: string;
  art?: boolean;
  label?: string;
  disabled?: boolean;
};
const CardViewer: React.FC<Props> = ({ dish, art, label, disabled }) => {
  const { data, recipes } = useGameStore();
  const [selected, select] = React.useState<string | null>(null);
  const [zoom, expand] = React.useState(false);
  const deck = dish
    ? recipes
        .filter((item) => data.discovered.includes(item.id))
        .map((item) => item.id)
    : data.owned;
  const open = React.useCallback(() => {
    select(dish ?? deck[0]);
    expand(false);
  }, [dish, deck]);
  const close = React.useCallback(() => select(null), []);
  const change = React.useCallback(
    (step: number) => {
      if (selected) {
        select(
          deck[(deck.indexOf(selected) + step + deck.length) % deck.length],
        );
        expand(false);
      }
    },
    [deck, selected],
  );
  const toggle = React.useCallback(() => expand((value) => !value), []);

  if (!deck.length || (dish && !deck.includes(dish))) {
    return null;
  }
  const current = selected ?? dish ?? deck[0];
  const product = current as ProductId;
  const recipe = dish ? RECIPES.find((r) => r.id === current) : null;
  const number = recipe ? RECIPES.indexOf(recipe) + 1 : 0;
  const rare = data.covers.includes(current);

  return (
    <>
      <BaseClickable
        onClick={open}
        className={s.root}
        disabled={disabled}
        data-art={!!art}
        aria-label={dish ? 'Рассмотреть блюдо в 3D' : 'Карты продуктов в 3D'}
      >
        {art && dish && <Art name={dish} />}
        <span>
          <IconCube size={18} />
          {label ?? '3D'}
        </span>
      </BaseClickable>
      {selected && (
        <Modal title={dish ? 'Блюда в 3D' : 'Мои карты'} onClose={close}>
          {recipe ? (
            <div
              className={s.root__card}
              key={current}
              data-rare={rare}
              data-dish={!!dish}
            >
              <div className={s.root__stage}>
                <div className={s.root__index}>
                  № {String(number).padStart(2, '0')}
                  {rare && ' ★'}
                </div>
                <BaseClickable
                  className={s.root__zoom}
                  aria-label={zoom ? 'Уменьшить' : 'Увеличить'}
                  aria-pressed={zoom}
                  onClick={toggle}
                >
                  {zoom ? <IconZoomOut /> : <IconZoomIn />}
                </BaseClickable>
                <React.Suspense fallback={<Art name={current} />}>
                  <Turntable
                    id={current}
                    name={recipe.name}
                    pitch={recipe.category !== 'Напиток' ? 0.58 : 0.25}
                    zoom={zoom}
                    motion={data.motion}
                    className={s.root__model}
                  />
                </React.Suspense>
              </div>
              <div className={s.root__caption} aria-live="polite">
                {recipe.name}
              </div>
            </div>
          ) : (
            <PlayingCard3D
              key={current}
              id={product}
              level={data.levels.includes(product)}
              motion={data.motion}
            />
          )}
          <div className={s.root__controls}>
            <BaseClickable
              aria-label="Предыдущая карта"
              disabled={deck.length === 1}
              value={-1}
              onClickWithValue={change}
            >
              <IconChevronLeft />
            </BaseClickable>
            <span>
              <IconRotate360 size={22} />{' '}
              {recipe ? 'Вращай блюдо' : 'Тяни или нажми'}
            </span>
            <BaseClickable
              aria-label="Следующая карта"
              disabled={deck.length === 1}
              value={1}
              onClickWithValue={change}
            >
              <IconChevronRight />
            </BaseClickable>
          </div>
        </Modal>
      )}
    </>
  );
};

export default observer(CardViewer);
