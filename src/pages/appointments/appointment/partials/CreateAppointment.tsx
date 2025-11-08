import React from 'react';
import { useCreateAppointment } from '../hooks/useCreateAppointment';
import ExtendedForm from '@/components/extended-components/ExtendedForm';
import AppointmentForm from './AppointmentForm';

interface IProps {
  handleCloseModal: () => void;
}
const CreateAppointment: React.FC<IProps> = ({ handleCloseModal }) => {
  const appointment = useCreateAppointment({ handleCloseModal });
  return (
    <>
      <ExtendedForm formik={appointment.formik} isSubmitting={appointment.isLoading}>
        <AppointmentForm />
      </ExtendedForm>
    </>
  );
};

export default CreateAppointment;
