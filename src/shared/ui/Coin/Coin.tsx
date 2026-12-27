import * as React from 'react';

import Art from 'shared/ui/Art';

import s from './Coin.module.scss';
const Coin: React.FC = () => (
  <span aria-hidden="true" className={s.root}>
    <Art name="pop" />
  </span>
);

export default Coin;
