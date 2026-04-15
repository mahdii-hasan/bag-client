import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import ClientRootLayout from '../layouts/ClientRootLayout';
import Shop from '../pages/Shop';

const router = createBrowserRouter([
  {
    path: "/",
    Component: ClientRootLayout,
    children: [
      {
        path: "/",
        Component: Home
      },
      {
        path: "shop",
        Component: Shop
      }
    ]
  },
]);


export default router;