import ExtendedForm from '@/components/extended-components/ExtendedForm';
import { useCreatePayment } from '../hooks/useCreatePayment';
import FormSelect from '@/components/form/FormSelect';

interface CreatePaymentRequestProps {
  handleCloseModal: () => void;
  id: string | null | undefined;
}

const UpdatePaymentRequest = ({ handleCloseModal, id }: CreatePaymentRequestProps) => {
  if (!id) return;
  const payment = useCreatePayment({ handleCloseModal });
  return (
    <ExtendedForm formik={payment.formik} isSubmitting={payment.isLoading} submitText="Update">
      {/* <PaymentRequestForm /> */}
      <div className="w-1/2">
        <FormSelect
          label="Payment Status"
          name="paymentStatus"
          options={[
            { label: 'Approved', value: 'approved' },
            { label: 'Pending', value: 'pending' },
            { label: 'Requested', value: 'requested' },
          ]}
        />
      </div>
    </ExtendedForm>
  );
};

export default UpdatePaymentRequest;
