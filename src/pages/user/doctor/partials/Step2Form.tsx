import InputText from '@/components/form/FormTextField';
import InputTextArea from '@/components/form/InputTextArea';

const Step2Form = () => {
  return (
    <>
      <div className="gap-5 grid grid-cols-1 sm:grid-cols-2 mt-2 w-full">
        <InputText label="Fee Charge" name="feeCharge" placeholder="Rs. 5,000" />
        <InputText label="NMC Number" name="nmcNumber" placeholder="2001" />
      </div>
      <InputTextArea label="Bio" name="bio" placeholder="Aa." />
    </>
  );
};

export default Step2Form;
