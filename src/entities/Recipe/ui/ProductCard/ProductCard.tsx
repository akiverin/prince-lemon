import cn from 'classnames';
import * as React from 'react';

import { NAMES } from 'entities/Recipe/model/catalog';
import type { ProductId } from 'entities/Recipe/model/types';
import Art from 'shared/ui/Art';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconCheck from 'shared/ui/icons/IconCheck';

import s from './ProductCard.module.scss';

type Props = {
  id: ProductId;
  selected?: boolean;
  level?: boolean;
  half?: boolean;
  big?: boolean;
  onPick: (id: ProductId) => void;
  caption?: string;
  locked?: boolean;
};
const ProductCard: React.FC<Props> = ({
  id,
  selected,
  level,
  half,
  big,
  onPick,
  caption,
  locked,
}) => (
  <BaseClickable
    aria-pressed={!!selected}
    disabled={locked}
    className={cn(s.root, big && s.root_big, selected && s.root_selected)}
    data-card={id}
    data-level={level ? 2 : 1}
    value={id}
    onClickWithValue={onPick}
  >
    <div className={s.root__art}>
      <Art name={id} />
    </div>
    {level && <span className={s.root__level}>II</span>}
    {selected && (
      <span className={s.root__tick}>
        <IconCheck size={16} stroke={4} />
      </span>
    )}
    {half && <span className={s.root__half}>½</span>}
    <strong>{NAMES[id]}</strong>
    {caption && <div className={s.root__caption}>{caption}</div>}
  </BaseClickable>
);

export default ProductCard;
