import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import ClientRootLayout from '../layouts/ClientRootLayout';

const router = createBrowserRouter([
  {
    path: "/",
    Component: ClientRootLayout,
    children: [
      {
        path: "/",
        Component: Home
      }
    ]
  },
]);


export default router;