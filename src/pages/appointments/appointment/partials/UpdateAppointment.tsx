import ExtendedForm from '@/components/extended-components/ExtendedForm';
import React from 'react';
import AppointmentForm from './AppointmentForm';
import { useUpdateAppointment } from '../hooks/useUpdateAppointment';

interface IProps {
  id: string | null | undefined;
  handleCloseModal: () => void;
}
const UpdateAppointment: React.FC<IProps> = ({ handleCloseModal, id }) => {
  if (!id) return;
  const appointment = useUpdateAppointment({ id, handleCloseModal });
  return (
    <ExtendedForm formik={appointment.formik} isSubmitting={appointment.isLoading}>
      <AppointmentForm />
    </ExtendedForm>
  );
};

export default UpdateAppointment;
