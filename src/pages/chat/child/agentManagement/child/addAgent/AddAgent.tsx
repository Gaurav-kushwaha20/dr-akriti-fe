import InputRadio from '@/components/form/InputRadio';
import InputText from '@/components/form/FormTextField';
import { FieldArray, FormikContext, useFormik } from 'formik';
import { Plus, X } from 'lucide-react';
import React from 'react';

const AddAgent: React.FC = () => {
  const initialValues = {
    agent: [
      {
        fullname: '',
        email: '',
        phone: '',
        role: '',
      },
    ],
  };

  const formik = useFormik({
    initialValues,
    onSubmit: () => {},
  });

  const handleAddMore = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    const newAgent = [
      ...formik.values.agent,
      {
        fullname: '',
        email: '',
        phone: '',
        role: '',
      },
    ];
    formik.setFieldValue('agent', newAgent);
  };
  return (
    <>
      <div className="pt-2.5 shadow-[0_0_2px_0_rgba(0,0,0,0.08),0_1px_4px_0_rgba(69,75,87,0.12),0_0_0_1px_rgba(152,161,178,0.1)]">
        <FormikContext value={formik}>
          <form>
            <div className="px-6 py-[1.125rem]">
              <p className="typo-manrope-large-body-text-semi-bold text-text-500">Add Agent</p>

              <div className="mt-2.5 space-y-4">
                <FieldArray name="agent">
                  {({ remove }) =>
                    formik.values.agent.map((_, index) => (
                      <div className=" grid grid-cols-2 gap-10 relative">
                        <InputText
                          label="Full Name"
                          name={`agent.${index}.fullname`}
                          placeholder="e.g. Gaurav Singh"
                        />
                        <InputText
                          label="Email"
                          name={`agent.${index}.email`}
                          placeholder="gaurav67@gmail.com"
                        />
                        <InputText
                          label="Phone"
                          name={`agent.${index}.phone`}
                          placeholder="e.g. 9828890051"
                        />

                        <InputRadio
                          label="Role"
                          name={`agent.${index}.role`}
                          optionWrapperClassname="flex-row"
                          options={[
                            { label: 'Admin', value: 'admin' },
                            { label: 'Supervisor', value: 'supervisor' },
                            { label: 'Agent', value: 'agent' },
                          ]}
                        />
                        <X
                          onClick={(e) => {
                            e.preventDefault();
                            remove(index);
                          }}
                          className="absolute top-0 right-0"
                        />
                      </div>
                    ))
                  }
                </FieldArray>
                <button
                  onClick={(e) => {
                    handleAddMore(e);
                  }}
                  className="ml-auto typo-manrope-medium-body-text-regular text-secondary-500 flex items-center gap-x-2.5 px-[1.125rem] py-2.5 rounded-[100px] border border-secondary-500 shadow-[0_0_10px_0_rgba(160,56,121,0.2)]"
                >
                  <Plus /> Add More
                </button>
              </div>
            </div>
          </form>
        </FormikContext>
      </div>
      <button className="mt-5 w-fit typo-manrope-medium-body-text-medium text-white px-[1.125rem] py-2.5 rounded-[100px] shadow-[0_0_10px_0_#A0387933] bg-secondary-500">
        Send Invition
      </button>
    </>
  );
};

export default AddAgent;
