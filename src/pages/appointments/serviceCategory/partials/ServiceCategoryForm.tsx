import { InputFile } from '@/components/form/InputFile';
import InputText from '@/components/form/FormTextField';
import InputTextArea from '@/components/form/InputTextArea';
import FormSelect from '@/components/form/FormSelect';

const ServiceCategoryForm = () => {
  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          label="Select Department"
          name="department"
          placeholder="Select Department"
          options={[
            { label: 'Cardiology', value: 'cardiology' },
            { label: 'Neurology', value: 'neurology' },
            { label: 'Orthopedics', value: 'orthopedics' },
          ]}
        />
        <InputText label="Service Name" name="serviceName" placeholder="General Consultation" />
      </div>
      <InputTextArea
        label="Description"
        name="description"
        placeholder="Doctor visits, routine check-ups"
      />
      <InputFile label="Upload File" name="file" placeholder="Upload relevant documents" />
    </div>
  );
};

export default ServiceCategoryForm;
