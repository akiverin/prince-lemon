import { createContextLocalStore } from 'shared/utils/createContextLocalStore';

import { GameStore } from './GameStore';
export const { Provider: GameStoreProvider, useStore: useGameStore } =
  createContextLocalStore(GameStore);
