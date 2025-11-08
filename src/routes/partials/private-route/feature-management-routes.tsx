import { PATH } from '@/constant/path';
import ContentManagement from '@/pages/featureManagement/contentManagement/ContentManagement';
import FeatureManagement from '@/pages/featureManagement/FeatureManagement';

export const featureManagementRoutes = [
  {
    path: PATH.featureManagement.featureManagement,
    element: <FeatureManagement />,
    children: [
      {
        path: PATH.featureManagement.contentManagement,
        element: <ContentManagement />,
      },
    ],
  },
];
