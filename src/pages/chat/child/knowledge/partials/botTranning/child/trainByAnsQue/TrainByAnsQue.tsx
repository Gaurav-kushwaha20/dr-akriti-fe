import FormSelect from '@/components/form/FormSelect';
import InputText from '@/components/form/FormTextField';
import InputTextArea from '@/components/form/InputTextArea';
import { FieldArray, FormikProvider, useFormik } from 'formik';
import { Trash2 } from 'lucide-react';
import React from 'react';

const TrainByAnsQue: React.FC = () => {
  const initialValues = {
    category: '',
    intent_name: '',
    entity: [''],
    answer: [''],
  };

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: () => {},
  });
  return (
    <div className="mt-3 p-4">
      <div className="flex items-center gap-x-5 typo-manrope-large-body-text-semi-bold text-text-500">
        <p className="px-5">Bot Tranning</p>
      </div>

      {/* Form */}
      <FormikProvider value={formik}>
        <div className="w-3/4 p-5 space-y-7">
          <FormSelect
            label="Category"
            name="category"
            placeholder="Select Cateogory"
            options={[]}
          />
          <InputText label="Intent Name" name="intent_name" placeholder="Enter intent name" />
          <InputText label="Querry" name="querry" placeholder="Enter your querry" />
          <FieldArray
            name="phrase"
            render={({ remove }) => (
              <>
                <p className={`typo-manrope-small-body-text-medium text-text-500`}>Entity Name</p>
                <div className="-mt-2">
                  {formik.values?.entity?.map((_, index) => (
                    <div className="flex items-end justify-between gap-x-4">
                      <InputText
                        label=""
                        name={`entity.[${index}]`}
                        placeholder="Enter entity name"
                        className=""
                      />
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          remove(index);
                        }}
                        className="p-3 cursor-pointer border border-[#D0021B4D] rounded-[12px]"
                      >
                        <Trash2 size={20} className="shrink-0 text-[#D0021B]" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      const newPhrase = [...formik.values.entity, ''];
                      formik.setFieldValue('phrase', newPhrase);
                    }}
                    className="mt-2.5 cursor-pointer typo-manrope-medium-body-text-regular text-secondary-500 px-4 py-2.5 rounded-xl shadow-[0_0_10px_0_#A0387933] border border-secondary-500"
                  >
                    Add More
                  </button>
                </div>
              </>
            )}
          />

          {/* answer */}
          <FieldArray
            name="answer"
            render={({ remove, push }) => (
              <>
                <p className="typo-manrope-small-body-text-medium text-text-500">Answer</p>

                <div className="-mt-2 space-y-3">
                  {formik.values?.answer?.map((_, index) => (
                    <div key={index} className="flex items-end justify-between gap-x-4">
                      {/* Answer text area */}
                      <InputTextArea
                        label=""
                        name={`answer[${index}]`}
                        placeholder="Write message..."
                      />

                      {/* Delete button */}
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="p-3 cursor-pointer border border-[#D0021B4D] rounded-[12px]"
                      >
                        <Trash2 size={20} className="shrink-0 text-[#D0021B]" />
                      </button>
                    </div>
                  ))}

                  {/* Add More button */}
                  <button
                    type="button"
                    onClick={() => push('')}
                    className="mt-2.5 cursor-pointer typo-manrope-medium-body-text-regular text-secondary-500 px-4 py-2.5 rounded-xl shadow-[0_0_10px_0_#A0387933] border border-secondary-500"
                  >
                    Add More
                  </button>
                </div>
              </>
            )}
          />
        </div>

        <button className="typo-manrope-medium-body-text-medium text-white bg-secondary-500 px-[1.125rem] py-4 rounded-[100px]">
          Add to Knowledge Base
        </button>
      </FormikProvider>
    </div>
  );
};

export default TrainByAnsQue;
