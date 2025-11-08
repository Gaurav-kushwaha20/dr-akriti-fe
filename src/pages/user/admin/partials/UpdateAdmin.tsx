import React from 'react';
import AdminForm from './AdminForm';
import ExtendedForm from '@/components/extended-components/ExtendedForm';
import { useUpdateAdmin } from '../hooks/useUpdateAdmin';

interface IProps {
  id: string | null | undefined;
  handleCloseModal: () => void;
}
const UpdateAdmin: React.FC<IProps> = ({ id, handleCloseModal }) => {
  if (!id) return;
  const admin = useUpdateAdmin({ id, handleCloseModal });
  return (
    <>
      <ExtendedForm formik={admin.formik} isSubmitting={admin.isLoading}>
        <AdminForm />
      </ExtendedForm>
    </>
  );
};

export default UpdateAdmin;
