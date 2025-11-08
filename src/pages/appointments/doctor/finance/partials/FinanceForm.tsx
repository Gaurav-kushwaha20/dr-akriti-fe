import FormSelect from '@/components/form/FormSelect';
import InputDate from '@/components/form/InputDate';
import InputText from '@/components/input/InputText';

const FinanceForm = () => {
  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          label="Doctor"
          name="doctor"
          placeholder="Select Doctor"
          options={[
            { label: 'Dr. Smith', value: 'dr_smith' },
            { label: 'Dr. Johnson', value: 'dr_johnson' },
            { label: 'Dr. Williams', value: 'dr_williams' },
          ]}
        />
        <InputText label="Total Fee" name="totalFee" placeholder="Enter Amount" />

        <InputDate label="Input Date" name="inputDate" placeholder="Enter Date" />
      </div>
    </div>
  );
};

export default FinanceForm;
