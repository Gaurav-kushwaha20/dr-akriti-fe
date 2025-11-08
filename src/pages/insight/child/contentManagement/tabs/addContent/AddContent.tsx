import FormSelect from '@/components/form/FormSelect';
import FormInputField from '@/components/form/FormTextField';
import { InputFile } from '@/components/form/InputFile';
import TextEditor from '@/components/form/TextEditor';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, RefreshCcw } from 'lucide-react';
import React from 'react';

const AddContent: React.FC = () => {
  const initialValues = {};
  const formik = useFormik({ initialValues, onSubmit: () => {} });
  return (
    <div className="flex-1 flex flex-col mt-3 rounded-[12px] bg-white shadow-[0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] overflow-y-auto">
      <p className="py-2.5 px-5 border-b border-text-50">Add Content</p>

      <FormikContext value={formik}>
        <div className="p-5 space-y-5">
          {/* Title */}
          <div className="p-5">
            <FormInputField label="Title" name="title" placeholder="6 Reason for Genital Pimples" />
          </div>

          {/*  */}
          <div className="p-5 grid grid-cols-2 gap-x-8">
            <InputFile label="Thumnail Picture" name="picture" />
            <FormSelect
              label="Select Selection"
              name="selection"
              options={[]}
              placeholder="Pre-IVF"
            />
          </div>

          {/*  */}
          <div className="p-5">
            <TextEditor label="Brief Description" name="description" />
          </div>

          {/*  */}
          <div className="p-5 grid grid-cols-2 gap-x-8">
            <FormSelect
              label="Content Type"
              name="content_type"
              options={[]}
              placeholder="Pre-IVF"
            />
            <InputFile label="Thumnail Picture" name="picture" />
          </div>

          {/*  */}
          <div className="p-5 space-y-8">
            <FormInputField
              label="Sub Title"
              name="sub-title"
              placeholder="6 reason for genetal pimples"
            />
            <TextEditor label="Brief Description" name="description" />
          </div>

          <div className="p-5">
            <InputFile label="Upload Media" name="upload_media" />
          </div>

          <div className="flex items-center gap-x-5">
            <button className="secondary-button flex items-center gap-x-4">
              <RefreshCcw /> Remove All
            </button>
            <button className="secondary-bg-button flex items-center gap-x-4">
              <CloudUpload /> Remove All
            </button>
          </div>
        </div>
      </FormikContext>
    </div>
  );
};

export default AddContent;
