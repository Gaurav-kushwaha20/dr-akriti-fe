import ExtendedSwitch from '@/components/extended-components/extended-switch';
import { InputFile } from '@/components/form/InputFile';
import FormSelect from '@/components/form/FormSelect';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, RefreshCcw } from 'lucide-react';
import React from 'react';

const GeneralSetting: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="p-6 flex-1 overflow-y-auto">
      <FormikContext value={formik}>
        <div className="bg-white shadow-[0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] rounded-[12px]">
          <p className="typo-manrope-medium-body-text-semi-bold text-text-500 px-5 py-2.5 border-b border-text-50">
            General Setting
          </p>

          <div className="p-5 grid grid-cols-2 gap-x-5">
            {/* First Grid */}
            <div className="space-y-5">
              {/* Logo Section */}
              <div className="border border-text-50 rounded-[12px] space-y-5 py-5">
                <p className="typo-manrope-small-body-text-medium text-text-500 px-5">
                  Logo Update
                </p>
                <div className="px-5">
                  <InputFile label="logo" name="logo_update" />
                </div>
              </div>

              {/* App Theme */}
              <div className="p-5 space-y-5 border border-text-50 rounded-[12px]">
                <p className="typo-manrope-small-body-text-medium text-text-500">App Theme</p>
                <div className="flex items-center justify-between">
                  <p>Choose between light and dark theme</p>
                  <div className="typo-manrope-medium-body-text-medium text-text-500 flex items-center gap-x-2">
                    <p>Light</p>
                    <ExtendedSwitch isChecked />
                    <p>Dark</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Second Grid */}
            <div className="space-y-5">
              {/* Date Format */}
              <div className="border border-text-50 rounded-[12px] p-5 space-y-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Date Format</p>
                <div className="flex items-center justify-between gap-x-10">
                  <p className="typo-manrope-extra-small-body-text-regular shrink-0">
                    Select Date Format
                  </p>
                  <FormSelect label="" name="date_format" options={[]} />
                </div>
              </div>

              {/* Language */}
              <div className="border border-text-50 rounded-[12px] p-5 space-y-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Language</p>
                <div className="flex items-center justify-between gap-x-10">
                  <p className="typo-manrope-extra-small-body-text-regular shrink-0">
                    Default Language
                  </p>
                  <FormSelect label="" name="default_language" options={[]} />
                </div>
              </div>

              {/* Time Zone */}
              <div className="border border-text-50 rounded-[12px] p-5 space-y-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Time Zone</p>
                <div className="flex items-center justify-between gap-x-10">
                  <p className="typo-manrope-extra-small-body-text-regular shrink-0">
                    Select Time Zone Format
                  </p>
                  <FormSelect label="" name="time_zone_format" options={[]} />
                </div>
              </div>
            </div>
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

export default GeneralSetting;
