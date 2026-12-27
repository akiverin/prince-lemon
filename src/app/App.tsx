import { MantineProvider } from '@mantine/core';
import * as React from 'react';

import RouterProvider from './providers/RouterProvider';
const App: React.FC = () => (
  <MantineProvider withCssVariables={false} withGlobalClasses={false}>
    <RouterProvider />
  </MantineProvider>
);

export default App;
