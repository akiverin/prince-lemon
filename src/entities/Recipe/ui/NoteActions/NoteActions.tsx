import * as React from 'react';

import type { Note } from 'entities/Recipe/model/notes';
import { BaseClickable } from 'shared/ui/BaseClickable';
import IconCheck from 'shared/ui/icons/IconCheck';
import IconCopy from 'shared/ui/icons/IconCopy';
import IconDownload from 'shared/ui/icons/IconDownload';
import IconShare from 'shared/ui/icons/IconShare';

import { downloadNote } from './downloadNote';

import s from './NoteActions.module.scss';

type Props = { note: Note };

const canShare = (note: Note): boolean => {
  if (typeof navigator.share !== 'function') {
    return false;
  }
  try {
    return !navigator.canShare || navigator.canShare(note);
  } catch {
    return false;
  }
};

const selectText = (event: React.FocusEvent<HTMLTextAreaElement>) =>
  event.currentTarget.select();

const NoteActions: React.FC<Props> = ({ note }) => {
  const [feedback, setFeedback] = React.useState<'copied' | 'manual' | null>(
    null,
  );
  const [busy, setBusy] = React.useState(false);
  const { title, text } = note;

  React.useEffect(() => {
    if (feedback !== 'copied') {
      return;
    }
    const timer = window.setTimeout(() => setFeedback(null), 2000);

    return () => window.clearTimeout(timer);
  }, [feedback]);

  const share = React.useCallback(async () => {
    setBusy(true);
    try {
      await navigator.share({ title, text });
      setFeedback(null);
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) {
        setFeedback('manual');
      }
    } finally {
      setBusy(false);
    }
  }, [text, title]);

  const copy = React.useCallback(async () => {
    setBusy(true);
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('copied');
    } catch {
      setFeedback('manual');
    } finally {
      setBusy(false);
    }
  }, [text]);

  const save = React.useCallback(() => {
    try {
      downloadNote({ title, text });
      setFeedback(null);
    } catch {
      setFeedback('manual');
    }
  }, [title, text]);

  return (
    <div className={s.root} role="group" aria-label={'Сохранить · ' + title}>
      <div className={s.root__bar}>
        {canShare(note) && (
          <BaseClickable disabled={busy} onClick={share}>
            <IconShare size={20} />
            Поделиться
          </BaseClickable>
        )}
        <BaseClickable
          disabled={busy}
          onClick={copy}
          data-copied={feedback === 'copied'}
        >
          {feedback === 'copied' ? (
            <IconCheck size={20} />
          ) : (
            <IconCopy size={20} />
          )}
          <span aria-live="polite">
            {feedback === 'copied' ? 'Скопировано' : 'Копировать'}
          </span>
        </BaseClickable>
        <BaseClickable disabled={busy} onClick={save} aria-label="Скачать TXT">
          <IconDownload size={20} />
          TXT
        </BaseClickable>
      </div>
      {feedback === 'manual' && (
        <label className={s.root__manual}>
          Скопируй текст вручную
          <textarea
            autoFocus
            readOnly
            onFocus={selectText}
            rows={5}
            value={text}
          />
        </label>
      )}
    </div>
  );
};

export default NoteActions;
