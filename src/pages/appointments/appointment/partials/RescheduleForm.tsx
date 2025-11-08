import InputDate from '@/components/form/InputDate';
import InputTime from '@/components/form/InputTime';
import React from 'react';
import { useUpdateAppointment } from '../hooks/useUpdateAppointment';
import ExtendedForm from '@/components/extended-components/ExtendedForm';

interface IProps {
  id: string | null | undefined;
  handleCloseModal: () => void;
}

const RescheduleForm: React.FC<IProps> = ({ id, handleCloseModal }) => {
  if (!id) return;
  const appointment = useUpdateAppointment({ id, handleCloseModal });

  return (
    <div>
      <ExtendedForm formik={appointment.formik} isSubmitting={appointment.isLoading}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <InputDate label="Appointment Date" name="appointmentDate" />
          <InputTime label="Start Time" name="startTime" />
          <InputTime label="End Time" name="endTime" />
        </div>
      </ExtendedForm>
    </div>
  );
};

export default RescheduleForm;
