import { TabHeader } from '@/common/HeaderTabs';
import { ITabConfig } from '@/utils/getValidTabs';

export type DoctorTab = 'doctor' | 'finance';
export const doctorTabs: ITabConfig<DoctorTab>[] = [
  {
    id: 'doctor',
    label: 'Doctor',
  },
  {
    id: 'finance',
    label: 'Finance',
  },
];

const DoctorTabs: ITabConfig<DoctorTab>[] = [
  { id: 'doctor', label: 'Doctor' },
  { id: 'finance', label: 'Finance' },
];

const DoctorHeader = () => {
  return <TabHeader tabName="doctor-tab" tabData={DoctorTabs} />;
};

export default DoctorHeader;
