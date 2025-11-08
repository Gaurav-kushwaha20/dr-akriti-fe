import React from 'react';
import ExtendedForm from '@/components/extended-components/ExtendedForm';
import SuperAdminForm from './SuperAdminForm';
import { useCreateSuperAdmin } from '../hooks/useCreateSuperAdmin';

interface IProps {
  handleCloseModal: () => void;
}
const CreateSuperAdmin: React.FC<IProps> = ({ handleCloseModal }) => {
  const superAdmin = useCreateSuperAdmin({ handleCloseModal });
  return (
    <>
      <ExtendedForm formik={superAdmin.formik} isSubmitting={superAdmin.isLoading}>
        <SuperAdminForm />
      </ExtendedForm>
    </>
  );
};

export default CreateSuperAdmin;
