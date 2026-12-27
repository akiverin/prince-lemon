import * as React from 'react';

import { formatServings } from 'entities/Recipe/model/notes';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconMinus from 'shared/ui/icons/IconMinus';
import IconPlus from 'shared/ui/icons/IconPlus';

import s from './ServingPicker.module.scss';

type Props = {
  servings: number;
  onChange: (value: number) => void;
};

const LIMIT = 6;

const ServingPicker: React.FC<Props> = ({ servings, onChange }) => (
  <div className={s.root} role="group" aria-label="Сколько порций приготовить">
    <BaseClickable
      value={servings - 1}
      onClickWithValue={onChange}
      disabled={servings <= 1}
      aria-label="Уменьшить число порций"
    >
      <IconMinus size={17} stroke={3} />
    </BaseClickable>
    <output aria-live="polite">{formatServings(servings)}</output>
    <BaseClickable
      value={servings + 1}
      onClickWithValue={onChange}
      disabled={servings >= LIMIT}
      aria-label="Увеличить число порций"
    >
      <IconPlus size={17} stroke={3} />
    </BaseClickable>
  </div>
);

export default React.memo(ServingPicker);
