import { Navigate } from 'react-router-dom';
import Layout from '@/layout';
import PrivateRouteWrapper from './private-route-wrapper';
import PublicRouteWrapper from './public-route-wrapper';
import { dashboardRoutes } from './partials/private-route/dashboard-route';
import { publicRoutes } from './partials/public-route';
import { PATH } from '@/constant/path';
import { chatRoutes } from './partials/private-route/chat-routes';
import { featureManagementRoutes } from './partials/private-route/feature-management-routes';
import { insightRoutes } from './partials/private-route/insight-routes';
import { settingRoutes } from './partials/private-route/setting-route';

const MainRoutes = [
  // Private Routes
  {
    path: '/',
    element: (
      <PrivateRouteWrapper>
        <Layout />
      </PrivateRouteWrapper>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={PATH.dashboard.dashboard} replace />,
      },
      ...dashboardRoutes,
      ...chatRoutes,
      ...featureManagementRoutes,
      ...insightRoutes,
      ...settingRoutes,
    ],
  },

  // Public Routes
  {
    element: <PublicRouteWrapper />,
    children: [
      { index: true, element: <Navigate to={PATH.auth.login} replace /> },
      ...publicRoutes,
    ],
  },
];

export default MainRoutes;
