import ExtendedForm from '@/components/extended-components/ExtendedForm';
import useCreateNewPassword from './hooks/useCreateNewPasswordForm';
import ChangePasswordForm from './partials/ChangePasswordForm';
import PageHeader from '@/common/PageHeader';
import Breadcrumb from '@/components/reusable-component/Breadcrumb';
import { PATH } from '@/constant/path';

const ChangePassword = () => {
  const { formik } = useCreateNewPassword();
  return (
    <div className="flex flex-col gap-4">
      <Breadcrumb
        items={[
          { label: 'Dashboard', to: PATH.dashboard.dashboard },
          {
            label: 'Change Password',
          },
        ]}
      />
      <PageHeader title="Change Password" />
      <ExtendedForm formik={formik} submitText="Change Password">
        <ChangePasswordForm />
      </ExtendedForm>
    </div>
  );
};

export default ChangePassword;
