import React from 'react';
import { useCreatePatient } from '../hooks/useCreatePatient';
import ExtendedForm from '@/components/extended-components/ExtendedForm';
import AddPatientForm from './AddPatientForm';

interface IProps {
  handleCloseModal: () => void;
}
const CreatePatient: React.FC<IProps> = ({ handleCloseModal }) => {
  const patient = useCreatePatient({ handleCloseModal });
  return (
    <>
      <ExtendedForm formik={patient.formik} isSubmitting={patient.isLoading}>
        <AddPatientForm />
      </ExtendedForm>
    </>
  );
};

export default CreatePatient;
