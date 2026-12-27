import * as React from 'react';

import { BaseClickable } from 'shared/ui/BaseClickable';
import IconX from 'shared/ui/icons/IconX';

import s from './Modal.module.scss';
type Props = React.PropsWithChildren<{ title: string; onClose: () => void }>;
const Modal: React.FC<Props> = ({ title, onClose, children }) => {
  const ref = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();

  React.useEffect(() => {
    const dialog = ref.current;

    dialog?.showModal();

    return () => dialog?.close();
  }, []);
  const cancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    // The topmost dialog handles Escape, even inside a recipe dialog.
    event.stopPropagation();
    event.preventDefault();
    onClose();
  };
  const click = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <dialog
      aria-labelledby={titleId}
      ref={ref}
      onCancel={cancel}
      onClick={click}
      className={s.root}
    >
      <div className={s.root__surface}>
        <div className={s.root__head}>
          <h2 id={titleId}>{title}</h2>
          <BaseClickable aria-label="Закрыть" onClick={onClose}>
            <IconX />
          </BaseClickable>
        </div>
        {children}
      </div>
    </dialog>
  );
};

export default Modal;
