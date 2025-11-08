import FormSelect from '@/components/form/FormSelect';
import InputTextArea from '@/components/form/InputTextArea';
import { FormikContext, useFormik } from 'formik';
import React from 'react';

const TicketManagementDetails: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="pt-4 px-1 flex-1 flex flex-col overflow-y-scroll ">
      <FormikContext value={formik}>
        <div className="border-[0.2px] border-background-200 rounded-[12px] shadow-[0_0_2px_0_rgba(0,0,0,0.08),0_1px_4px_0_rgba(69,75,87,0.12),0_0_0_1px_rgba(152,161,178,0.1)]">
          {/* Title */}
          <div className="pt-[1.125rem] pb-2.5">
            <p className="px-5 typo-manrope-large-body-text-semi-bold  text-text-500">Detail</p>
          </div>

          {/* grid */}
          <div className="p-5 border-t border-text-50">
            <div className="grid grid-cols-2 gap-9">
              <div className="space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Ticket Id</p>
                <p className="typo-manrope-small-body-text-regular text-text-400">tik-998Y</p>
              </div>
              <div className="space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Subject</p>
                <p className="typo-manrope-small-body-text-regular text-text-400">
                  Unresponsive Interaction
                </p>
              </div>
              <div className="col-span-2 space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Description</p>
                <p className="typo-manrope-small-body-text-regular text-text-400">
                  User said hi and the chat ended without a response. User said hi and the chat
                  ended without a response.
                </p>
              </div>
              <div className="col-span-2 space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Status</p>
                <span className="flex items-center justify-center px-7 py-2 text-[#01A601] bg-[#01A6011F] border-[0.2px] border-[#01A601] rounded-[40px] w-fit">
                  New
                </span>
              </div>
            </div>
          </div>

          {/* second section */}
          <div className="p-5 border-t border-text-50 grid grid-cols-2">
            <div className="space-y-9 border-r border-text-50">
              <div className="space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Username</p>
                <p className="typo-manrope-small-body-text-regular text-text-400">
                  Gauravsingh1278
                </p>
              </div>
              <div className="space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Phone</p>
                <p className="typo-manrope-small-body-text-regular text-text-400">9876543210</p>
              </div>
              <div className="space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Email</p>
                <p className="typo-manrope-small-body-text-regular text-text-400">
                  Gauravsingh1278@gmail.com
                </p>
              </div>
            </div>

            <div className="space-y-9 p-5">
              <div className="space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Agent Name</p>
                <FormSelect label="" name="search" options={[]} />
              </div>
              <div className="space-y-2.5">
                <p className="typo-manrope-small-body-text-medium text-text-500">Email</p>
                <InputTextArea label="" name="text" />
              </div>
            </div>
          </div>

          {/* Internal Notes */}
          <div className="p-5 typo-manrope-small-body-text-medium text-text-500 border-t border-text-50">
            <div className="space-y-2.5">
              <p className="">Internal Notes</p>
              <InputTextArea label="" name="text" />
            </div>

            <button className="mt-5 typo-manrope-medium-body-text-regular text-secondary-500 px-[1.125rem] py-2.5 border border-secondary-500 shadow-[0_0_10px_0_rgba(160,56,121,0.2)] rounded-[100px]">
              Add Note
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-x-6 mb-28">
          <button className="px-[1.125rem] py-2.5 typo-manrope-medium-body-text-medium text-white bg-secondary-500 shadow-[0_0_10px_0_rgba(160,56,121,0.2)] rounded-[100px]">
            Mark as completed
          </button>
        </div>
      </FormikContext>
    </div>
  );
};

export default TicketManagementDetails;
