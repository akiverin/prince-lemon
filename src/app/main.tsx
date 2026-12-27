import { configure } from 'mobx';
import * as React from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource-variable/onest';
import '@fontsource/dela-gothic-one/cyrillic-400.css';
import '@fontsource/dela-gothic-one/latin-400.css';
import 'shared/styles/global.scss';
import App from './App';

configure({ enforceActions: 'always', reactionRequiresObservable: true });
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
