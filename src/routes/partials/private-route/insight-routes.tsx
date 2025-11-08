import { PATH } from '@/constant/path';
import AppData from '@/pages/insight/child/appData/AppData';
import ContentManagement from '@/pages/insight/child/contentManagement/ContentManagement';
import Dashboard from '@/pages/insight/child/dashboard/Dashboard';
import Insight from '@/pages/insight/Insight';

export const insightRoutes = [
  {
    path: PATH.insight.index,
    element: <Insight />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: PATH.insight.appData,
        element: <AppData />,
      },
      {
        path: PATH.insight.contentManagement,
        element: <ContentManagement />,
      },
    ],
  },
];
