import { observer } from 'mobx-react-lite';
import * as React from 'react';

import { GameStore, GameStoreProvider } from 'contexts/game/model/GameStore';
import { useLocalStore } from 'shared/hooks/useLocalStore';
import { useSoundtrack } from 'shared/hooks/useSoundtrack';
import Sprites from 'shared/ui/Art/Sprites';
import { playEffect, releaseAudio } from 'shared/utils/playEffect';
import GameHeader from 'widgets/GameHeader/ui/GameHeader';

import Book from '../Book';
import Dialogs from '../Dialogs';
import Kitchen from '../Kitchen';
import Menu from '../Menu';
import Pack from '../Pack';
import Reward from '../Reward';
import Shop from '../Shop';

import s from './GamePage.module.scss';
const SCREENS = {
  pack: Pack,
  kitchen: Kitchen,
  reward: Reward,
  menu: Menu,
  book: Book,
  shop: Shop,
};
const GamePage: React.FC = () => {
  const store = useLocalStore(() => new GameStore());

  React.useEffect(() => {
    store.connect();

    return releaseAudio;
  }, [store]);
  const screen = store.tab === 'kitchen' ? store.data.phase : store.tab;
  const Screen = SCREENS[screen];

  useSoundtrack(store.data.music, store.animating || screen === 'reward');

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen, store.data.day]);
  const feedback = (event: React.MouseEvent<HTMLElement>) => {
    const button =
      event.target instanceof Element ? event.target.closest('button') : null;

    if (button && store.data.sound) {
      playEffect(button.dataset.sound);
    }
  };

  return (
    <GameStoreProvider store={store}>
      <div
        className={s.root}
        data-scene={store.data.location}
        data-motion={store.data.motion ? 'on' : 'off'}
        data-screen={screen}
        onClickCapture={feedback}
      >
        <Sprites />
        <GameHeader />
        {store.saveProblem && (
          <div role="alert" className={s.root__warning}>
            {store.saveProblem}
          </div>
        )}
        <div aria-hidden="true" className={s.root__backdrop}>
          <div key={store.data.location} className={s.root__view} />
        </div>
        <main className={s.root__content} key={screen}>
          <Screen />
        </main>
        {store.notice && (
          <div role="status" className={s.root__notice}>
            {store.notice}
          </div>
        )}
        <Dialogs />
      </div>
    </GameStoreProvider>
  );
};

export default observer(GamePage);
