import { createBrowserRouter } from 'react-router-dom';
import ShortenerPage from './pages/ShortenerPage';
import StatsPage from './pages/StatsPage';

export const router = createBrowserRouter([
  { path: '/', element: <ShortenerPage /> },
  { path: '/stats', element: <StatsPage /> },
  { path: '/:shortcode', element: <ShortenerPage /> }, // For redirection
]);
