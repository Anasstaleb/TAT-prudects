import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './screens/RootLayout';
import { HomeScreen } from './screens/HomeScreen';
import { DiscoverScreen } from './screens/DiscoverScreen';
import { ScheduleScreen } from './screens/ScheduleScreen';
import { NewsScreen } from './screens/NewsScreen';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomeScreen /> },
      { path: 'discover', element: <DiscoverScreen /> },
      { path: 'schedule', element: <ScheduleScreen /> },
      { path: 'news', element: <NewsScreen /> },
    ],
  },
]);
