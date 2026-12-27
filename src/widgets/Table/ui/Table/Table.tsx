import * as React from 'react';

import s from './Table.module.scss';
type Props = React.PropsWithChildren<{
  hero: React.ReactNode;
  mode: 'pack' | 'kitchen' | 'reward';
}>;
const Table: React.FC<Props> = ({ hero, mode, children }) => (
  <div className={s.root} data-mode={mode}>
    <div className={s.root__hero}>
      <div aria-hidden="true" className={s.root__garnish} />
      {hero}
    </div>
    <section className={s.root__panel}>{children}</section>
  </div>
);

export default Table;
