import { TabHeader } from '@/common/HeaderTabs';
import { ITabConfig } from '@/utils/getValidTabs';

export type PatientTab = 'all' | 'general' | 'pre-ivf' | 'active-ivf';
export const PatientTabs: ITabConfig<PatientTab>[] = [
  {
    id: 'all',
    label: 'All',
  },
  {
    id: 'general',
    label: 'General',
  },
  {
    id: 'pre-ivf',
    label: 'Pre-IVF',
  },
  {
    id: 'active-ivf',
    label: 'Active-IVF',
  },
];

const PatientHeader: React.FC = () => {
  return <TabHeader tabName="patient-tab" tabData={PatientTabs} />;
};
export default PatientHeader;
