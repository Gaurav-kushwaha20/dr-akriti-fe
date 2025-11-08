import InputText from '@/components/form/FormTextField';
import FormSelect from '@/components/form/FormSelect';

const PaymentRequestForm = () => {
  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputText label="First Name" name="firstName" placeholder="Enter First Name" />
        <InputText label="Last Name" name="lastName" placeholder="Enter Last Name" />
        <InputText label="Email" name="email" placeholder="Enter Email" />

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
    </div>
  );
};

export default PaymentRequestForm;
