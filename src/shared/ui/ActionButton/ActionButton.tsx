import cn from 'classnames';
import * as React from 'react';

import { BaseClickable } from 'shared/ui/BaseClickable';
import Coin from 'shared/ui/Coin';

import s from './ActionButton.module.scss';
type Props = React.PropsWithChildren<{
  onClick: () => void;
  disabled?: boolean;
  amount?: number;
  secondary?: boolean;
  sound?: 'cook' | 'pack' | 'reward' | 'deal';
}>;
const ActionButton: React.FC<Props> = ({
  onClick,
  disabled,
  amount,
  secondary,
  children,
  sound,
}) => (
  <BaseClickable
    data-sound={sound}
    className={cn(s.root, secondary && s.root_secondary)}
    disabled={disabled}
    onClick={onClick}
  >
    <span>{children}</span>
    {amount !== undefined && (
      <b>
        <Coin />
        {amount > 0 ? '+' : ''}
        {amount}
      </b>
    )}
  </BaseClickable>
);

export default ActionButton;
