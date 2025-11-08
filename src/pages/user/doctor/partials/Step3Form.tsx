import InputText from '@/components/form/FormTextField';
import InputTextArea from '@/components/form/InputTextArea';
import InputDate from '@/components/form/InputDate';

const Step3Form = () => {
  return (
    <>
      <div className="gap-5 grid grid-cols-1 sm:grid-cols-2 mt-2 w-full">
        <InputText
          label="Organization Name"
          name="organizationName"
          placeholder="Organization Name"
        />
        <InputText label="Designation Name" name="designation" placeholder="Designation Name" />
        <InputDate label="Start Date" name="startDate" placeholder="Start Date" />
        <InputDate label="End Date" name="endDate" placeholder="End Date" />
      </div>
      <InputTextArea label="Description" name="description" placeholder="Description" />
    </>
  );
};

export default Step3Form;
