import FormInputField from '@/components/form/FormTextField';
import { FormikProvider, useFormik } from 'formik';

const UploadMoodForm = ({ category }: { category: any }) => {
  const initialValues = {
    intent_name: '',
    icon: '',
  };
  const formik = useFormik({
    initialValues,
    onSubmit: () => {},
  });
  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <h2 className="typo-manrope-large-body-text-semi-bold text-text-700 mb-4">
        Upload {category.name}
      </h2>
      <FormikProvider value={formik}>
        <FormInputField
          label=""
          name="icon"
          className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-accent-50 border border-accent-200 mb-4 text-6xl placeholder:text-6xl"
          placeholder="😍"
        />
        <div className="mb-4">
          <FormInputField
            label="Intent Name"
            name="mood-name"
            placeholder="Enter intent name"
            className="mt-2 h-12"
            required
          />
        </div>
        <div className="flex items-center justify-between mt-4">
          <button className="mt-2.5 cursor-pointer typo-manrope-medium-body-text-regular text-white bg-secondary-500 px-4 py-2.5 rounded-3xl border border-secondary-500">
            Save
          </button>
          <button className="mt-2.5 cursor-pointer typo-manrope-medium-body-text-regular text-secondary-500 px-4 py-2.5 rounded-3xl border border-secondary-500">
            Save and Add New
          </button>
        </div>
      </FormikProvider>
    </div>
  );
};

export default UploadMoodForm;
