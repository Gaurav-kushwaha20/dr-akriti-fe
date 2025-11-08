import FormSelect from '@/components/form/FormSelect';
import FormInputField from '@/components/form/FormTextField';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, RefreshCcw } from 'lucide-react';
import React from 'react';

const AddressSetting: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="p-6 flex-1 overflow-y-auto">
      <FormikContext value={formik}>
        <div className="bg-white shadow-[0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] rounded-[12px]">
          <p className="typo-manrope-medium-body-text-semi-bold text-text-500 px-5 py-2.5 border-b border-text-50">
            Address Setting
          </p>
          <div className="p-5 grid grid-cols-2 gap-5">
            <FormSelect
              label="Country"
              name="country"
              placeholder="Select Country"
              options={[]}
              required
            />
            <FormSelect
              label="Provience/State"
              name="provience"
              placeholder="Select Provience"
              options={[]}
              required
            />
            <FormSelect label="City" name="city" placeholder="Select City" options={[]} required />
            <FormSelect
              label="Area/Locality"
              name="locality"
              placeholder="Select Locality"
              options={[]}
              required
            />
            <FormInputField label="Street" name="street" placeholder="Enter Street" required />
            <FormInputField
              label="Landmark"
              name="landmark"
              placeholder="Enter Landmark Area"
              required
            />
          </div>

          <div className="py-2.5 px-5 flex items-center justify-end gap-x-6">
            <button className="secondary-button flex items-center gap-x-2.5">
              <RefreshCcw />
              Reset All
            </button>
            <button className="secondary-bg-button flex items-center gap-x-2.5">
              <CloudUpload />
              Save All Change
            </button>
          </div>
        </div>
      </FormikContext>
    </div>
  );
};

export default AddressSetting;
