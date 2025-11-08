import ExtendedForm from '@/components/extended-components/ExtendedForm';
import React from 'react';
import { useUpdatePatient } from '../hooks/useUpdatePatient';
import AddPatientForm from './AddPatientForm';

interface IProps {
  id: string | null | undefined;
  handleCloseModal: () => void;
}
const UpdatePatient: React.FC<IProps> = ({ handleCloseModal, id }) => {
  if (!id) return;
  const patient = useUpdatePatient({ id, handleCloseModal });
  return (
    <ExtendedForm formik={patient.formik} isSubmitting={patient.isLoading}>
      <AddPatientForm />
    </ExtendedForm>
  );
};

export default UpdatePatient;
