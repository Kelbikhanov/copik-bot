import { createBrowserRouter } from 'react-router';
import { SplashPage } from '@pages/SplashPage';
import { CatalogPage } from '@pages/CatalogPage';
import { ProductPage } from '@pages/ProductPage';
import { NotFoundPage } from '@pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SplashPage />,
  },
  {
    path: '/catalog',
    element: <CatalogPage />,
  },
  {
    path: '/product/:id',
    element: <ProductPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
