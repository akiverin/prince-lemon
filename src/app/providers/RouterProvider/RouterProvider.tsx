import * as React from 'react';
import {
  createBrowserRouter,
  RouterProvider as BaseRouterProvider,
} from 'react-router-dom';

import GamePage from 'pages/GamePage/ui/GamePage';
import { ROUTES } from 'shared/configs/routes';

const router = createBrowserRouter(
  [
    {
      path: ROUTES.game.path,
      element: <GamePage />,
    },
    {
      path: ROUTES.embedded.path,
      element: <GamePage />,
    },
  ],
  { basename: new URL(import.meta.env.BASE_URL, document.baseURI).pathname },
);
const RouterProvider: React.FC = () => <BaseRouterProvider router={router} />;

export default RouterProvider;
