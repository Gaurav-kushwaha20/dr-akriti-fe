import { TabHeader } from '@/common/HeaderTabs';
import { ITabConfig } from '@/utils/getValidTabs';

export type VerificationTab = 'doctor' | 'admin' | 'user';
export const verificationTabs: ITabConfig<VerificationTab>[] = [
  {
    id: 'doctor',
    label: 'Doctor',
  },
  {
    id: 'admin',
    label: 'Admin',
  },
  {
    id: 'user',
    label: 'User',
  },
];

const VerificationHeader: React.FC = () => {
  return <TabHeader tabName="verification-tab" tabData={verificationTabs} />;
};

export default VerificationHeader;
