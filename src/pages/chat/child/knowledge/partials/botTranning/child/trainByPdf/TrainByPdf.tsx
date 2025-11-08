import { FormikProvider, useFormik } from 'formik';
import React from 'react';
import FormSelect from '@/components/form/FormSelect';
import { InputFileBotTranning } from '@/pages/chat/child/knowledge/partials/InputFileBotTranning';

const TrainByPdf: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="pt-0.5 mt-3">
      <div className="mt-5 flex items-center gap-x-5 typo-manrope-large-body-text-semi-bold text-text-500">
        <p className="px-5">Import Content</p>
      </div>
      <div className="mt-2.5 rounded-[12px] min-h-[40vh]">
        <div className="relative w-1/4 border border-[#E3E8EF] px-2.5 py-4 rounded-[12px]">
          <p className="typo-caption-regular text-caption absolute top-0 left-5 -translate-y-1/2 bg-[#f9f9f9] w-fit px-2">
            Upload Text Book
          </p>
          <form>
            <FormikProvider value={formik}>
              <div className="space-y-4">
                <div className="mt-5 px-2.5 py-1">
                  <FormSelect label="Category" name="category" options={[]} />
                </div>

                <InputFileBotTranning label="file" name="file" />
              </div>
            </FormikProvider>
          </form>

          <div className="mt-5 px-2.5 py-1 flex items-center gap-x-1 w-fit mx-auto">
            <svg
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.8333 5.83332L7.5 4.58332L10.8333 3.33207L12.0833 0L13.3345 3.33207L16.6666 4.58332L13.3345 5.83332L12.0833 9.16664L10.8333 5.83332ZM4.16664 12.5L0 10.8333L4.16664 9.16664L5.83332 5L7.5 9.16664L11.6666 10.8333L7.5 12.5L5.83332 16.6666L4.16664 12.5Z"
                fill="#A03879"
              />
            </svg>
            <p className="typo-manrope-small-body-text-semi-bold text-secondary-500">Convert</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainByPdf;
