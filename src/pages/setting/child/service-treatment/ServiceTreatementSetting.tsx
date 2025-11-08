import FormSelect from '@/components/form/FormSelect';
import InputTextArea from '@/components/form/InputTextArea';
import Table from '@/components/Table';
import { FormikContext, useFormik } from 'formik';
import { Plus } from 'lucide-react';
import React from 'react';
import {
  IServiceTreatement,
  ServiceTreatementColumns,
  servicTreatementeData,
} from './partials/ServiceTreatementColumn';

const ServiceTreatementSetting: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="flex-1 p-4 overflow-y-auto">
      <FormikContext value={formik}>
        <div className=" bg-white rounded-[12px] shadow-[0_0_2px_0_#00000014,0_1px_4px_0_#454B571F,0_0_0_1px_#98A1B21A]">
          <p className="typo-manrope-medium-body-text-semi-bold text-text-500 py-[1.125rem] px-5">
            Service & Treatement Setting
          </p>

          <div className="p-5 space-y-5 border-t border-t-text-50">
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Currency & Tax Settings
              </p>
              <div className="grid grid-cols-2 gap-x-6">
                <FormSelect
                  label="Service"
                  name="service"
                  placeholder="Select Services"
                  options={[]}
                  className="p-5"
                />
                <FormSelect
                  label="Treatement Type"
                  name="treatement_type"
                  placeholder="e.g., Consultation, Test, Surgery"
                  options={[]}
                  className="p-5"
                />
                <FormSelect
                  label="Max Slot Per Day"
                  name="max_slot_per_day"
                  placeholder="Select max slot"
                  options={[]}
                  className="p-5"
                />
                <FormSelect
                  label="Default Doctor"
                  name="default_doctor"
                  placeholder="Select default doctor"
                  options={[]}
                  className="p-5"
                />
                <InputTextArea
                  wrapperClassName="p-5 col-span-2"
                  label="Service Description"
                  name="service_description"
                  placeholder="Describe the sevice of treatement"
                />
                <div className="my-6">
                  <button className="secondary-bg-button flex items-center gap-x-2.5">
                    <Plus />
                    Add Service
                  </button>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-t-text-50">
              <div className="rounded-[12px] border border-text-50 shadow-[0_0_2px_0_#00000014,0_1px_4px_0_#454B571F,0_0_0_1px_#98A1B21A] overflow-hidden">
                <Table<IServiceTreatement>
                  columns={ServiceTreatementColumns()}
                  data={servicTreatementeData}
                  mainClassName="border-none"
                  tHeadCellClassName="pt-10"
                />
              </div>
            </div>
          </div>
        </div>
      </FormikContext>
    </div>
  );
};

export default ServiceTreatementSetting;
