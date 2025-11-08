import { InputFile } from '@/components/form/InputFile';
import InputText from '@/components/form/FormTextField';

const Step5Form = () => {
  return (
    <>
      <div className="gap-5 grid grid-cols-1 sm:grid-cols-2 mt-2 w-full">
        <InputText label="Certificate Name" name="certificateName" placeholder="Certificate Name" />
        <InputFile label="" name="nmcNumber" placeholder="Upload Your File" />
      </div>
    </>
  );
};

export default Step5Form;
