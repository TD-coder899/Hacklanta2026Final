import { RouterProvider } from 'react-router';
import { router } from './routes';
import { UrgeProvider } from './context/UrgeContext';

export default function App() {
  return (
    <UrgeProvider>
      <RouterProvider router={router} />
    </UrgeProvider>
  );
}