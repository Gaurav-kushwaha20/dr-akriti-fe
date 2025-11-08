import React from 'react';
import AdminForm from './AdminForm';
import ExtendedForm from '@/components/extended-components/ExtendedForm';
import { useCreateAdmin } from '../hooks/useCreateAdmin';

interface IProps {
  handleCloseModal: () => void;
}
const CreateAdmin: React.FC<IProps> = ({ handleCloseModal }) => {
  const admin = useCreateAdmin({ handleCloseModal });
  return (
    <>
      <ExtendedForm formik={admin.formik} isSubmitting={admin.isLoading}>
        <AdminForm />
      </ExtendedForm>
    </>
  );
};

export default CreateAdmin;
