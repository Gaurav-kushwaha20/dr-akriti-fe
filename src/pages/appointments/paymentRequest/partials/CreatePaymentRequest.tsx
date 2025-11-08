import ExtendedForm from '@/components/extended-components/ExtendedForm';
import { useCreatePayment } from '../hooks/useCreatePayment';
import PaymentRequestForm from './PaymentRequestForm';

interface CreatePaymentRequestProps {
  handleCloseModal: () => void;
}

const CreatePaymentRequest = ({ handleCloseModal }: CreatePaymentRequestProps) => {
  const payment = useCreatePayment({ handleCloseModal });
  return (
    <ExtendedForm formik={payment.formik} isSubmitting={payment.isLoading} submitText="Create">
      <PaymentRequestForm />
    </ExtendedForm>
  );
};

export default CreatePaymentRequest;
