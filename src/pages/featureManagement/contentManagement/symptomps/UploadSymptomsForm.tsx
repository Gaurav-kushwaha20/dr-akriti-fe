import FormSelect from '@/components/form/FormSelect';
import FormInputField from '@/components/form/FormTextField';
import { Button } from '@/components/ui/button';
import { FormikProvider, useFormik } from 'formik';

const UploadSymptomsForm = () => {
  const initialValues = {
    intent_name: '',
    icon: '',
  };
  const formik = useFormik({
    initialValues,
    onSubmit: () => {},
  });
  return (
    <div className="bg-white rounded-lg shadow-[0_0_12px_0_rgba(0,0,0,0.04)] p-4">
      <h2 className="typo-manrope-large-body-text-semi-bold text-text-700 mb-4">Upload Symptoms</h2>
      <FormikProvider value={formik}>
        <div className="mb-4">
          <FormSelect
            label="Body Part"
            name="body-part"
            placeholder="Select body part"
            options={[
              { value: 'head', label: 'Head' },
              { value: 'neck', label: 'Neck' },
              { value: 'body', label: 'Body' },
              { value: 'back', label: 'Back' },
              { value: 'all', label: 'All' },
            ]}
            required
          />
        </div>
        <div className="mb-4">
          <FormInputField
            label="Symptoms Name"
            name="symptom-name"
            placeholder="Enter symptom name"
            className="mt-2 h-12"
            required
          />
        </div>
        <div className="flex items-center justify-between mt-4">
          <Button className="rounded-3xl bg-secondary-500 text-white typo-manrope-large-body-text-semi-bold hover:bg-secondary-600">
            Save
          </Button>
          <Button className="rounded-3xl typo-manrope-large-body-text-semi-bold border border-secondary-500 bg-white text-secondary-500 hover:bg-secondary-50">
            Save and Add New
          </Button>
        </div>
      </FormikProvider>
    </div>
  );
};

export default UploadSymptomsForm;
