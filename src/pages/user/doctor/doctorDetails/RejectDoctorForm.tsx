import ExtendedForm from '@/components/extended-components/ExtendedForm';
import { useFormik } from 'formik';
import InputTextArea from '@/components/form/InputTextArea';

interface RejectDoctorProps {
  handleCloseModal: () => void;
}

const RejectDoctorForm = ({ handleCloseModal }: RejectDoctorProps) => {
  const initialValues = {
    intent_name: '',
    icon: '',
  };
  const formik = useFormik({
    initialValues,
    onSubmit: () => {
      handleCloseModal();
    },
  });
  return (
    <ExtendedForm formik={formik} submitText="Send">
      <InputTextArea label="Message" name="message" placeholder="Aa." />
    </ExtendedForm>
  );
};

export default RejectDoctorForm;
