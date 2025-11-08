import Doctor from '@/pages/user/doctor/Doctor';
import DoctorHeader, { DoctorTab, doctorTabs } from './DoctorHeader';
import { useSearchParams } from 'react-router-dom';
import { getValidTab } from '@/utils/getValidTabs';
import Finance from './finance/Finance';

const Doctors = () => {
  const [searchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('doctor-tab');
  const activeTab = getValidTab<DoctorTab>(activeParamsTab, doctorTabs, doctorTabs[0].id);

  const tabContent: Record<DoctorTab, React.JSX.Element> = {
    doctor: <Doctor />,
    finance: <Finance />,
  };
  return (
    <div className="flex flex-col overflow-hidden">
      <DoctorHeader />
      {tabContent[activeTab]}
    </div>
  );
};

export default Doctors;
