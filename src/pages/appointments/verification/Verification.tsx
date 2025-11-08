import VerificationHeader, {
  VerificationTab,
  verificationTabs,
} from './partials/VerificationHeader';
import Doctor from '@/pages/user/doctor/Doctor';
import { getValidTab } from '@/utils/getValidTabs';
import { useSearchParams } from 'react-router-dom';
import Patients from '@/pages/user/patient/Patient';
import Admin from '@/pages/user/admin/Admin';

const Verification = () => {
  const [searchParams] = useSearchParams();
  const activeParamsTab = searchParams.get('verification-of');
  const activeTab = getValidTab<VerificationTab>(
    activeParamsTab,
    verificationTabs,
    verificationTabs[0].id
  );

  const tabContent: Record<VerificationTab, React.JSX.Element> = {
    doctor: <Doctor />,
    admin: <Admin />,
    user: <Patients />,
  };

  return (
    <>
      <div className="flex-1 flex flex-col overflow-hidden">
        <VerificationHeader />
        <div>{tabContent[activeTab]}</div>
      </div>
    </>
  );
};

export default Verification;
