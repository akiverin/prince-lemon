import * as React from 'react';

import { useGameStore } from 'contexts/game/model/GameStore';

// Only the current screen owns its animation. Leaving it cancels the pending action.
export const useStagedAction = (
  motion: boolean,
  duration: number,
  finish: () => void,
) => {
  const { animating, setAnimating } = useGameStore();
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      setAnimating(false);
    },
    [setAnimating],
  );

  const start = React.useCallback(() => {
    if (timer.current !== undefined) {
      return;
    }
    if (
      !motion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      finish();

      return;
    }
    setAnimating(true);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      setAnimating(false);
      finish();
    }, duration);
  }, [duration, finish, motion, setAnimating]);

  return { busy: animating, start };
};
