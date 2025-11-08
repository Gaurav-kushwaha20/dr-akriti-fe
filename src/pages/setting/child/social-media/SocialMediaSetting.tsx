import FormInputField from '@/components/form/FormTextField';
import FormSelect from '@/components/form/FormSelect';
import Table from '@/components/Table';
import { FormikContext, useFormik } from 'formik';
import { Plus } from 'lucide-react';
import React from 'react';
import { ISocialMedia, SocialMediaColumns, socialMediaData } from './partials/SocialMediaColumns';

const SocialMediaSetting: React.FC = () => {
  const initialValues = {
    platform_name: '',
    url: '',
  };
  const formik = useFormik({
    initialValues,
    onSubmit: () => {},
  });
  return (
    <div className="p-6 flex-1 overflow-hidden ">
      <FormikContext value={formik}>
        <div className="h-full flex flex-col overflow-hidden bg-white shadow-[0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] rounded-[12px]">
          <p className="typo-manrope-medium-body-text-semi-bold text-text-500 px-5 py-2.5 border-b border-text-50">
            General Setting
          </p>

          <div className="flex-1 flex flex-col overflow-hidden p-5 space-y-5">
            <div className="p-5">
              <p className="typo-manrope-small-body-text-medium text-text-500"></p>
              <div className="flex items-center gap-x-5">
                <FormSelect
                  className="bg-background-300"
                  name="platform_name"
                  label=""
                  options={[]}
                />
                <FormInputField
                  className="bg-white border-text-50"
                  label=""
                  name="url"
                  placeholder="URL"
                />
                <button className="w-fit secondary-bg-button flex items-center shrink-0 gap-x-2.5">
                  <Plus /> Add Platform
                </button>
              </div>
            </div>

            <div className="flex-1 rounded-[12px] overflow-hidden shadow-[0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A]">
              <Table<ISocialMedia> columns={SocialMediaColumns()} data={socialMediaData} />
            </div>
          </div>
        </div>
      </FormikContext>
    </div>
  );
};

export default SocialMediaSetting;
