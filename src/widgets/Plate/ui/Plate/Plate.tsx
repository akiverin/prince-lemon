import cn from 'classnames';
import * as React from 'react';

import type { ProductId } from 'entities/Recipe/model/types';
import Art from 'shared/ui/Art';
import IconCheck from 'shared/ui/icons/IconCheck';

import Cooking from '../Cooking';

import s from './Plate.module.scss';

type Props = {
  cooking?: boolean;
  dish?: string;
  pieces?: ProductId[];
  badge?: string;
  prize?: number;
  mystery?: string;
  count?: number;
};
const Plate: React.FC<Props> = ({
  cooking,
  dish,
  pieces = [],
  badge,
  prize,
  mystery,
  count,
}) => (
  <div
    className={cn(s.root, prize && s.root_reward)}
    data-cooking={cooking}
    data-ready={!!dish && !cooking}
  >
    <div className={s.root__shine} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </div>
    <div className={s.root__dish}>
      {cooking ? (
        <Cooking pieces={pieces} />
      ) : dish ? (
        <div className={s.root__food} key={dish}>
          <Art name={dish} />
        </div>
      ) : (
        <div className={s.root__pieces} data-count={pieces.length}>
          {!pieces.length &&
            (mystery ? (
              <div className={s.root__mystery}>
                <Art name={mystery} />
                <span>?</span>
              </div>
            ) : (
              <div className={s.root__empty} aria-hidden="true" />
            ))}
          {pieces.map((id) => (
            <div className={s.root__piece} key={id}>
              <Art name={id} />
            </div>
          ))}
        </div>
      )}
      {mystery && !dish && !cooking && (
        <div className={s.root__slots}>
          {Array.from({ length: count ?? 2 }, (_, index) => index + 1).map(
            (key) => (
              <i key={key}>
                {key <= pieces.length ? <IconCheck size={14} /> : null}
              </i>
            ),
          )}
        </div>
      )}
      {badge && !cooking && <span className={s.root__tag}>{badge}</span>}
      {prize && (
        <div data-prize className={s.root__prize}>
          <b>+{prize}</b>очков
        </div>
      )}
    </div>
  </div>
);

export default Plate;
