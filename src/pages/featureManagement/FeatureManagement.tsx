import { Outlet } from 'react-router-dom';
import { FMHeader } from './FeatureManagementHeaderItems';
import HeaderSection from '@/common/HeaderSection';

const FeatureManagement = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <HeaderSection items={FMHeader} />
      <Outlet />
    </div>
  );
};

export default FeatureManagement;
