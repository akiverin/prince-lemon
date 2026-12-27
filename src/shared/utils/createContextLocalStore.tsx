import * as React from 'react';

import type { ILocalStore } from 'shared/interfaces/ILocalStore';

export const createContextLocalStore = <S extends ILocalStore>(
  constructor: new () => S,
) => {
  const Context = React.createContext<S | null>(null);
  const Provider: React.FC<React.PropsWithChildren<{ store: S }>> = ({
    children,
    store,
  }) => <Context.Provider value={store}>{children}</Context.Provider>;
  const useStore = (): S => {
    const store = React.useContext(Context);

    if (!store) {
      throw new Error(constructor.name + ' requires a Provider');
    }

    return store;
  };

  return { Provider, useStore };
};
