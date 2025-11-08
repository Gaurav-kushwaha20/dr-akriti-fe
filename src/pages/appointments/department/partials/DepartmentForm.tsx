import { InputFile } from '@/components/form/InputFile';
import InputText from '@/components/form/FormTextField';
import InputTextArea from '@/components/form/InputTextArea';

const DepartmentForm = () => {
  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputText
          label="Department Name"
          name="departmentName"
          placeholder="Gynecology Department"
        />
      </div>
      <InputTextArea
        label="Service Description"
        name="description"
        placeholder="Women's health, pregnancy"
      />
      <InputFile label="Icon/Image" name="file" placeholder="Upload relevant documents" />
    </div>
  );
};

export default DepartmentForm;
