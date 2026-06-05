import { RouterProvider } from 'react-router';
import { ShopProvider } from './providers/ThemeProvider';
import { router } from './router';

export function App() {
  return (
    <ShopProvider>
      <RouterProvider router={router} />
    </ShopProvider>
  );
}
