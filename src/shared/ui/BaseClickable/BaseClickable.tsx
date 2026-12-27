import * as React from 'react';

type ButtonProps<T> = Omit<
  React.ComponentPropsWithoutRef<'button'>,
  'value' | 'style' | 'type'
> &
  (
    | { value: T; onClickWithValue: (value: T) => void }
    | { value?: never; onClickWithValue?: never }
  );

type ExternalLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export function BaseClickable<T>(
  input: ButtonProps<T> | ExternalLinkProps,
): React.ReactElement {
  if ('href' in input) {
    return <a target="_blank" rel="noopener noreferrer" {...input} />;
  }

  const { onClickWithValue, value, onClick, ...props } = input;
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    if (onClickWithValue) {
      onClickWithValue(value);
    }
    onClick?.(event);
  };

  return <button type="button" onClick={handleClick} {...props} />;
}
