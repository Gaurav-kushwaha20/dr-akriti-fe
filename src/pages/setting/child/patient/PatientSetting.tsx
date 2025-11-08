import ExtendedSwitch from '@/components/extended-components/extended-switch';
import FormInputField from '@/components/form/FormTextField';
import InputRadio from '@/components/form/InputRadio';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, RefreshCcw } from 'lucide-react';
import React from 'react';

const PatientSetting: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="flex-1 overflow-y-auto">
      <FormikContext value={formik}>
        <div className="h-full flex flex-col p-4">
          <div className=" bg-white rounded-[12px] shadow-[0_0_2px_0_#00000014,0_1px_4px_0_#454B571F,0_0_0_1px_#98A1B21A]">
            <p className="typo-manrope-medium-body-text-semi-bold text-text-500 py-[1.125rem] px-5">
              Appointment Setting
            </p>

            <div className="p-5 space-y-5">
              {/* Patient Name Format */}
              <div className="p-5">
                <InputRadio
                  label="Name Format"
                  name="name_format"
                  options={[
                    { label: 'First Name', value: 'first_name' },
                    { label: 'Middle Name', value: 'middle_name' },
                    { label: 'Last Name', value: 'last_name' },
                  ]}
                />
                <div className="w-1/2">
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Allow Duplicate Name
                  </p>
                  <div className="flex items-center justify-between py-3">
                    <p className="typo-manrope-extra-small-body-text-regular">
                      Permit multiple patients with the same name
                    </p>
                    <div className="flex items-center gap-x-2.5">
                      <ExtendedSwitch isChecked />
                      <p>Allow</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Patient Id Format */}
              <div className="p-5">
                <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                  Patient ID format
                </p>
                <div className="p-5 grid grid-cols-2 items-center gap-x-6">
                  <FormInputField
                    label="Patient ID Prefix"
                    name="patient_id_prefix"
                    placeholder="Enter Patient ID Prefix"
                  />
                  <div>
                    <p className="typo-manrope-small-body-text-medium text-text-500">
                      Auto Generated ID
                    </p>
                    <div className="py-3 flex items-center justify-between">
                      <span className="typo-manrope-extra-small-body-text-regular text-text-500">
                        Automatically create patient IDs
                      </span>
                      <section className="flex items-center gap-x-2.5">
                        <ExtendedSwitch isChecked={false} />
                        <span className="typo-manrope-small-body-text-regular text-text-400">
                          In Active
                        </span>
                      </section>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dependent & Family Setting */}
              <div className="p-5">
                <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                  Dependent & Family Settings
                </p>
                <div className="p-5 w-1/2">
                  <FormInputField
                    label="Maximum Dependent Per Patient"
                    name="max_dependent_per_patient"
                    placeholder="Enter the maximum dependent per person"
                  />
                  <p className="mt-2 typo-manrope-extra-small-body-text-regular text-text-300">
                    Set 0 for the unlimited dependents
                  </p>
                </div>
              </div>

              {/* Emergency Contact Person */}
              <div className="p-5">
                <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                  Emergency Contact Person
                </p>
                <div className="p-5">
                  <InputRadio
                    name="emergency_contact_person"
                    options={[
                      {
                        label: 'Required - Patients must provide emergency contact',
                        value: 'mandetory',
                      },
                      {
                        label: 'Optional - Patients must provide emergency contact',
                        value: 'mandetory',
                      },
                    ]}
                  />
                </div>
              </div>

              {/* Medical History Setting */}
              <div className="p-5">
                <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                  Medical History Setting
                </p>
                <div className="p-5">
                  <InputRadio
                    name="file_type"
                    options={[
                      { label: 'PDF Document', value: 'pdf_document' },
                      { label: 'Image (JPG, PNG, SVG)', value: 'image' },
                      { label: 'Word Document', value: 'word' },
                    ]}
                  />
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
          </div>
        </div>
      </FormikContext>
    </div>
  );
};

export default PatientSetting;
