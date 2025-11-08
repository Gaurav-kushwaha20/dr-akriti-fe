import ExtendedSwitch from '@/components/extended-components/extended-switch';
import FormSelect from '@/components/form/FormSelect';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, RefreshCcw } from 'lucide-react';
import React from 'react';

const NotificationRemainderSetting: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="p-6 flex-1 overflow-y-auto">
      <FormikContext value={formik}>
        <div className="bg-white shadow-[0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] rounded-[12px]">
          <p className="typo-manrope-medium-body-text-semi-bold text-text-500 px-5 py-2.5 border-b border-text-50">
            Notification and Remainder Setting
          </p>

          <div className="p-5 space-y-5">
            <div className="p-5">
              <p className="typo-manrope-small-body-text-medium text-text-500">
                Health Care Remainder
              </p>

              {/* Appointment Remainder */}
              <div className="p-5 space-y-2.5">
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Appointment Remainder
                  </p>
                  <div className="flex items-center gap-x-1.5">
                    <ExtendedSwitch isChecked={false} />
                    <p>Disabled</p>
                  </div>
                </div>
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                    Appointment Remainder
                  </p>
                  <FormSelect label="" name="appointment_remainder" options={[]} />
                </div>
              </div>

              {/* Medical Reminder */}
              <div className="p-5 space-y-2.5">
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Medical Reminder
                  </p>
                  <div className="flex items-center gap-x-1.5">
                    <ExtendedSwitch isChecked={false} />
                    <p className="typo-manrope-small-body-text-regular text-text-400">Enabled</p>
                  </div>
                </div>
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                    Custom Medication Schedule
                  </p>
                  <FormSelect label="" name="appointment_remainder" options={[]} />
                </div>
              </div>

              {/* Period Tracker Remainder */}
              <div className="p-5 space-y-2.5">
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Period Tracker Remainder
                  </p>
                  <div className="flex items-center gap-x-1.5">
                    <ExtendedSwitch isChecked={false} />
                    <p className="typo-manrope-small-body-text-regular text-text-400">Enabled</p>
                  </div>
                </div>
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                    Women's health tracking notification
                  </p>
                  <FormSelect label="" name="appointment_remainder" options={[]} />
                </div>
              </div>

              {/* Newsletter Alert */}
              <div className="p-5 space-y-2.5">
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Newsletter Alert
                  </p>
                  <div className="flex items-center gap-x-1.5">
                    <ExtendedSwitch isChecked={false} />
                    <p className="typo-manrope-small-body-text-regular text-text-400">Enabled</p>
                  </div>
                </div>
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                    Health tips and clinic updates
                  </p>
                  <FormSelect label="" name="appointment_remainder" options={[]} />
                </div>
              </div>

              {/* Notification Channel */}
              <div className="p-5 space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">
                  Notification Channels
                </p>
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Notification Channel
                  </p>
                  <div className="flex items-center gap-x-1.5">
                    <ExtendedSwitch isChecked={false} />
                    <p className="typo-manrope-small-body-text-regular text-text-400">Enabled</p>
                  </div>
                </div>
                <div className="grid grid-cols-2">
                  <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                    In-app notification
                  </p>
                  <FormSelect label="" name="appointment_remainder" options={[]} />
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
        </div>
      </FormikContext>
    </div>
  );
};

export default NotificationRemainderSetting;
