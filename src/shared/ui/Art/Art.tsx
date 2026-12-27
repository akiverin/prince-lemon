import * as React from 'react';

type Props = { name: string; className?: string };
const Art: React.FC<Props> = ({ name, className }) => (
  <svg
    aria-hidden="true"
    focusable="false"
    className={className}
    width="100%"
    height="100%"
    viewBox={name === 'lema' ? '0 0 400 370' : '0 0 100 100'}
  >
    <use href={'#' + name} width="100%" height="100%" />
  </svg>
);

export default Art;
