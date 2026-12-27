import type { Note } from 'entities/Recipe/model/notes';

export const downloadNote = ({ title, text }: Note): void => {
  const link = document.createElement('a');
  const file = new Blob(['\uFEFF', text, '\n'], {
    type: 'text/plain;charset=utf-8',
  });
  const url = URL.createObjectURL(file);

  link.href = url;
  link.download = title + ' — Принц Лимон.txt';
  link.hidden = true;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    // Give WebKit time to start its download before releasing the file.
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
};
