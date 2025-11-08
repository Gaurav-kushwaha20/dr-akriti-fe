import React from 'react';
import ExtendedForm from '@/components/extended-components/ExtendedForm';
import SuperAdminForm from './SuperAdminForm';
import { useUpdateSuperAdmin } from '../hooks/useUpdateSuperAdmin';

interface IProps {
  id: string | null | undefined;
  handleCloseModal: () => void;
}
const UpdateAdmin: React.FC<IProps> = ({ id, handleCloseModal }) => {
  if (!id) return;
  const superAdmin = useUpdateSuperAdmin({ id, handleCloseModal });
  return (
    <>
      <ExtendedForm formik={superAdmin.formik} isSubmitting={superAdmin.isLoading}>
        <SuperAdminForm />
      </ExtendedForm>
    </>
  );
};

export default UpdateAdmin;
