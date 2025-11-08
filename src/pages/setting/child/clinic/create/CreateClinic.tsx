import FormSelect from '@/components/form/FormSelect';
import FormInputField from '@/components/form/FormTextField';
import { InputFile } from '@/components/form/InputFile';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, Pen, Plus, RefreshCw, Trash2 } from 'lucide-react';
import React from 'react';

const CreateClinic: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="flex-1 bg-white">
      <FormikContext value={formik}>
        <div className="h-full flex flex-col pt-0.5 rounded-[12px] shadow-[0_0_2px_0_#00000014,0_1px_4px_0_#454B571F,0_0_0_1px_#98A1B21A]">
          <p className="mt-[1.125rem] px-5 typo-manrope-medium-body-text-semi-bold text-text-500">
            Add New Clinic
          </p>

          {/* Basic Information */}
          <div className="p-5 space-y-5">
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Basic Information
              </p>

              <div className="p-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Clinic Name</p>
                <div className="grid grid-cols-3 items-center">
                  <p className="typo-manrope-extra-small-body-text-medium text-text-300">
                    Official Name of clinic
                  </p>
                  <FormInputField
                    label=""
                    name="clinic_name"
                    mainWrapperClassName="col-span-2"
                    placeholder="Enter clinic name"
                    className="bg-background-300 border-none"
                  />
                </div>
              </div>
              <div className="p-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Clinic Type</p>
                <div className="grid grid-cols-3 items-center">
                  <p className="typo-manrope-extra-small-body-text-medium text-text-300">
                    Type of medical practice
                  </p>
                  <FormInputField
                    label=""
                    name="clinic_type"
                    mainWrapperClassName="col-span-2"
                    placeholder="Clinic Type"
                    className="bg-background-300 border-none"
                  />
                </div>
              </div>
              <div className="p-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Working Hour</p>
                <div className="grid grid-cols-3 items-center">
                  <p className="typo-manrope-extra-small-body-text-medium text-text-300">
                    Day Operating Hours
                  </p>
                  <FormInputField
                    label=""
                    name="working_hour"
                    placeholder="Working Hour"
                    mainWrapperClassName="col-span-2"
                    className="bg-background-300 border-none"
                  />
                </div>
              </div>
              <div className="p-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Holidays</p>
                <div className="grid grid-cols-3 items-center">
                  <p className="typo-manrope-extra-small-body-text-medium text-text-300">
                    Weekly off days
                  </p>
                  <FormInputField
                    label=""
                    name="holidays"
                    placeholder="Holidays"
                    mainWrapperClassName="col-span-2"
                    className="bg-background-300 border-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Setting */}
          <div className="p-5 space-y-5">
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Appointment Settings
              </p>
              <div className="p-5 grid grid-cols-2 gap-x-5">
                <FormSelect
                  label="Appointment Duration (Minutes)"
                  name="appointment_duration"
                  options={[{ label: '30 Minutes', value: '30' }]}
                />
                <FormInputField
                  label="Max Appointment Per Day"
                  name="max_appointment_per_day"
                  className="bg-background-300"
                  placeholder="Enter max appointment per day"
                />
              </div>

              <div className="p-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Default Doctor</p>
                <div className="grid grid-cols-2 items-center">
                  <p className="typo-manrope-extra-small-body-text-medium text-text-300">
                    Default Doctor
                  </p>
                  <FormInputField
                    label=""
                    name="default_doctor"
                    placeholder="Dr.Sharma"
                    className="bg-background-300 border-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="p-5 space-y-5">
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Emergency Contact
              </p>

              <div className="p-5 space-y-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">
                  Add Emergency Contact
                </p>
                <div className="grid grid-cols-4 items-center gap-x-5">
                  <FormInputField
                    label=""
                    placeholder="Contact Name"
                    name="contact_name"
                    className="bg-background-300 border-none"
                  />
                  <FormInputField
                    label=""
                    placeholder="Phone Number"
                    name="phone_number"
                    className="bg-background-300 border-none"
                  />
                  <FormInputField
                    label=""
                    placeholder="Contact Details"
                    name="contact_details"
                    className="bg-background-300 border-none"
                  />
                  <button className="secondary-bg-button flex items-center gap-x-2.5 w-fit">
                    <Plus /> Add Number
                  </button>
                </div>
              </div>
              <div className="p-5 space-y-5">
                <div>
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Cloud IVF Hospital
                  </p>
                  <div className="grid grid-cols-4 items-center">
                    <p className="typo-manrope-extra-small-body-text-medium text-text-300">
                      Hospital Number
                    </p>
                    <div className="col-span-2 flex items-center gap-x-11">
                      <FormInputField
                        label=""
                        placeholder="Contact Details"
                        name="contact_details"
                        className="bg-background-300 border-none"
                      />
                      <div className="flex items-center gap-x-2.5">
                        <button className="shadow-[0_2px_5px_0_#26334D1F] p-3 rounded-[12px]">
                          <Pen size={15} className="shrink-0 text-secondary-500" />
                        </button>
                        <button className="shadow-[0_2px_5px_0_#26334D1F] p-3 rounded-[12px]">
                          <Trash2 size={15} className="shrink-0 text-secondary-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="typo-manrope-small-body-text-medium text-text-500">Dr. Sharma</p>
                  <div className="grid grid-cols-4 items-center">
                    <p className="typo-manrope-extra-small-body-text-medium text-text-300">
                      Dr. Sharma Phone Number
                    </p>
                    <div className="col-span-2 flex items-center gap-x-11">
                      <FormInputField
                        label=""
                        placeholder="Contact Details"
                        name="contact_details"
                        className="bg-background-300 border-none"
                      />
                      <div className="flex items-center gap-x-2.5">
                        <button className="shadow-[0_2px_5px_0_#26334D1F] p-3 rounded-[12px]">
                          <Pen size={15} className="shrink-0 text-secondary-500" />
                        </button>
                        <button className="shadow-[0_2px_5px_0_#26334D1F] p-3 rounded-[12px]">
                          <Trash2 size={15} className="shrink-0 text-secondary-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clinic Logo */}
          <div className="p-5 space-y-5">
            <p className="typo-manrope-medium-body-text-semi-bold text-text-500">Clinic Logo</p>
            <InputFile label="" name="clinic_logo" />
          </div>

          <div className="px-5 py-5 flex items-center justify-end gap-x-5">
            <button className="secondary-button flex items-center gap-x-2.5">
              <RefreshCw /> Reset All
            </button>
            <button className="secondary-bg-button flex items-center gap-x-2.5">
              <CloudUpload />
              Save All Changes{' '}
            </button>
          </div>
        </div>
      </FormikContext>
    </div>
  );
};

export default CreateClinic;
