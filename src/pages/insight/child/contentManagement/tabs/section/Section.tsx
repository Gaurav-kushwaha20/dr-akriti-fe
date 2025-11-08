import FormInputField from '@/components/form/FormTextField';
import FormSelect from '@/components/form/FormSelect';
import { FormikProvider, useFormik } from 'formik';
import React from 'react';
import { Plus } from 'lucide-react';
import Table from '@/components/Table';
import { SelectionColumns, selectionData } from './partials/SelectionColumns';

const Section: React.FC = () => {
  const initialValues = {
    section_name: '',
    selection_type: '',
  };

  const formik = useFormik({
    initialValues,
    onSubmit: () => {},
  });
  return (
    <div className="flex-1 flex flex-col mt-3 rounded-[12px] bg-white shadow-[0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] overflow-hidden">
      <p className="py-2.5 px-5 border-b border-text-50">Add Section</p>

      <div className="flex-1 flex flex-col overflow-hidden p-5 space-y-5">
        {/*  */}
        <div className="p-5">
          <p className="typo-manrope-small-body-text-medium text-text-500">Add New Section</p>
          <FormikProvider value={formik}>
            <div className="grid grid-cols-3 gap-x-6">
              <FormInputField label="" name="section_name" placeholder="Section name" />
              <FormSelect
                label=""
                name="selection_type"
                placeholder="Selection type"
                options={[]}
              />
              <button className="secondary-bg-button flex items-center gap-x-2.5 w-fit">
                <Plus /> Add Selection
              </button>
            </div>
          </FormikProvider>
        </div>

        {/* Selection Table */}
        <Table
          data={selectionData}
          columns={SelectionColumns()}
          mainClassName="border-t rounded-t-2xl"
          tHeadCellClassName="py-6"
        />
      </div>
    </div>
  );
};

export default Section;
