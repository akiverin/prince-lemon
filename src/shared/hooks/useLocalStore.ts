import * as React from 'react';

import type { ILocalStore } from 'shared/interfaces/ILocalStore';

export const useLocalStore = <S extends ILocalStore>(create: () => S): S => {
  const [store] = React.useState(create);

  React.useEffect(() => () => store.destroy(), [store]);

  return store;
};
