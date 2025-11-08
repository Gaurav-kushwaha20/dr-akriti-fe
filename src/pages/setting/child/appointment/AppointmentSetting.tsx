import ExtendedSwitch from '@/components/extended-components/extended-switch';
import FormSelect from '@/components/form/FormSelect';
import Table from '@/components/Table';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, Plus, RefreshCcw } from 'lucide-react';
import React from 'react';
import {
  appointmentSettingColumns,
  AppointmentSettingColumns,
} from './partials/AppointmentSettingColumns';

const AppointmentSetting: React.FC = () => {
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

            {/* General Appointment Setting */}
            <div className="p-8 border-t border-t-text-50">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                General Appointment Setting
              </p>
              <div className="p-5 grid grid-cols-2 gap-x-8">
                <FormSelect
                  label="MAX Appointment Per Day"
                  name="max_appointment_per_day"
                  placeholder="Select max appointment"
                  options={[]}
                />
                <FormSelect
                  label="Default Appointment Duration"
                  name="default_appointment_duration"
                  placeholder="Select default appointment duration"
                  options={[]}
                />
              </div>
              <div className="p-5 grid grid-cols-2 gap-x-8">
                <div>
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Rescheduling Allowed
                  </p>
                  <div className="grid grid-cols-2 items-center py-3">
                    <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                      Allow patients to reschedule appointments
                    </p>
                    <div className="flex items-center gap-x-2">
                      <ExtendedSwitch isChecked />
                      <p className="typo-manrope-small-body-text-regular text-text-400">
                        In-Active
                      </p>
                    </div>
                  </div>
                </div>
                <FormSelect
                  label=""
                  name="frequency"
                  options={[]}
                  placeholder="Select Remainder Frequency"
                />
              </div>
            </div>

            {/* Add New Appointment Type */}
            <div className="p-8 border-t border-t-text-50">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                All New Appointment Type
              </p>
              <div className="p-5 grid grid-cols-3 gap-x-6">
                <FormSelect
                  label="Appointment Type"
                  name="appointment_type"
                  placeholder="Select Appointment Type"
                  options={[]}
                />
                <FormSelect
                  label="Mode"
                  name="mode"
                  placeholder="Select Appointment Type"
                  options={[]}
                />
                <FormSelect
                  label="Duration (Minutes)"
                  name="appointment_type"
                  placeholder="Select Appointment Type"
                  options={[]}
                />
              </div>
              <div className="p-5 grid grid-cols-3 gap-x-6">
                <FormSelect
                  label="Assign Doctor"
                  name="assign_doctor"
                  placeholder="Select Appointment Type"
                  options={[]}
                />
                <FormSelect
                  label="Max Per Day"
                  name="max_per_day"
                  placeholder="Max Per Day"
                  options={[]}
                />
                <FormSelect
                  label="Cancellation Policy (Hour)"
                  name="cancellation_policy"
                  placeholder="Cancellation Policy"
                  options={[]}
                />
              </div>
              <button className="secondary-bg-button flex items-center gap-x-2.5">
                <Plus /> Add Appointment Type
              </button>
            </div>

            {/* Table */}
            <div className="p-8">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Existing Appointment Type
              </p>
              <div className="mt-4 h-[80vh]">
                <Table columns={AppointmentSettingColumns()} data={appointmentSettingColumns} />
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

export default AppointmentSetting;
