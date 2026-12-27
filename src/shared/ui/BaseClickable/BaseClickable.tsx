import * as React from 'react';

type Props<T> = Omit<
  React.ComponentPropsWithoutRef<'button'>,
  'value' | 'style' | 'type'
> &
  (
    | { value: T; onClickWithValue: (value: T) => void }
    | { value?: never; onClickWithValue?: never }
  );

export function BaseClickable<T>({
  onClickWithValue,
  value,
  onClick,
  ...props
}: Props<T>): React.ReactElement {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    if (onClickWithValue) {
      onClickWithValue(value);
    }
    onClick?.(event);
  };

  return <button type="button" onClick={handleClick} {...props} />;
}
