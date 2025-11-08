import FormSelect from '@/components/form/FormSelect';
import InputDate from '@/components/input/InputDate';
import InputTextArea from '@/components/input/InputTextArea';
import { FormikContext, useFormik } from 'formik';
import { Search, Star } from 'lucide-react';
import React, { useState } from 'react';

const UserDirectoryDetails: React.FC = () => {
  const [chatHistoryDate, setChatHistoryDate] = useState<string | Date | null>(null);
  const [textArea, setTextArea] = useState<string>('');
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="pt-4 px-1 flex-1 flex flex-col overflow-y-scroll">
      <FormikContext value={formik}>
        <form>
          {/* Heading Search */}
          <div className="pt-2.5">
            <div className="relative w-md overflow-hidden rounded-[12px] shadow-[0_0_5px_0_rgba(0,0,0,0.2)]">
              <input
                placeholder="Search"
                type="text"
                className="border border-blue-50 focus:outline-none px-4 py-3.5 pl-10 typo-body-medium text-[#555555] bg-white/50 w-full h-full"
              />
              <Search
                size={14}
                className="absolute top-1/2 -translate-y-1/2 left-4"
                color="#555555"
              />
            </div>
          </div>

          {/*  */}
          <div className="mt-5 border-[0.2px] border-background-200 rounded-[12px] shadow-[0_0_2px_0_rgba(0,0,0,0.08),0_1px_4px_0_rgba(69,75,87,0.12),0_0_0_1px_rgba(152,161,178,0.1)]">
            <div className="pt-[1.125rem] pb-2.5">
              <p className="px-5 typo-manrope-large-body-text-semi-bold  text-text-500">Detail</p>
            </div>

            <div className="p-5 border-t border-text-50">
              <div className="grid grid-cols-2">
                <div className="space-y-2.5 pb-9">
                  <p className="typo-manrope-small-body-text-medium text-text-500">Name</p>
                  <p className="typo-manrope-small-body-text-regular text-text-400">
                    Sajan Acharya
                  </p>
                </div>

                <div className="space-y-2.5 pb-9">
                  <p className="typo-manrope-small-body-text-medium text-text-500">Email</p>
                  <p className="typo-manrope-small-body-text-regular text-text-400">
                    Sajan@gmail.com
                  </p>
                </div>

                <div className="space-y-2.5 pb-9">
                  <p className="typo-manrope-small-body-text-medium text-text-500">Phone</p>
                  <p className="typo-manrope-small-body-text-regular text-text-400">9828890073</p>
                </div>

                <div className="space-y-2.5 pb-9">
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Treatement Interest
                  </p>
                  <p className="typo-manrope-small-body-text-regular text-text-400">
                    Prakriti Shrestha
                  </p>
                </div>

                <div className="space-y-2.5 pb-9">
                  <p className="typo-manrope-small-body-text-medium text-text-500">Rating</p>
                  <div className="typo-manrope-small-body-text-regular text-text-400 flex items-center gap-x-1">
                    <p>4.5</p>
                    <Star size={18} className="text-yellow-500" />
                  </div>
                </div>

                <div className="space-y-2.5 pb-9">
                  <p className="typo-manrope-small-body-text-medium text-text-500">Chat Status</p>
                  <span className="flex items-center justify-center px-4 py-2.5 border-[0.2px] border-secondary-500 text-secondary-500 bg-[#B360943D] w-fit rounded-[40px]">
                    Bot Responded
                  </span>
                </div>

                <div className="space-y-2.5 pb-9">
                  <p className="typo-manrope-small-body-text-medium text-text-500">
                    Chat Assigned To
                  </p>
                  <FormSelect label="" name="assigned_to" options={[]} />
                </div>
              </div>
            </div>

            {/* Activity Log */}
            <div className="p-5 border-t border-text-50">
              <p className="typo-manrope-small-body-text-medium text-text-500">Activity Log</p>
              <div className="mt-2.5 flex flex-col gap-y-1 typo-manrope-small-body-text-regular text-text-400">
                <div className="flex items-center gap-x-2">
                  <span className="size-1 bg-text-400 rounded-full" />
                  <p>Chat started: 8 Mar 2025, 11:11 AM</p>
                </div>
                <div className="flex items-center gap-x-2">
                  <span className="size-1 bg-text-400 rounded-full" />
                  <p>Bot responded: 8 Mar 2025, 11:12 AM</p>
                </div>
                <div className="flex items-center gap-x-2">
                  <span className="size-1 bg-text-400 rounded-full" />
                  <p>Human joined: Rabi Kumar, 8 Mar 2025, 11:14 AM</p>
                </div>
              </div>
            </div>

            {/* Chat history */}
            <div className="p-5 border-t border-text-50">
              <div className="flex items-center justify-between">
                <p>Chat History</p>
                <div className="">
                  <InputDate
                    value={chatHistoryDate}
                    setValue={(value) => {
                      setChatHistoryDate(value);
                    }}
                  />
                </div>
              </div>

              <div className="p-5 mt-2.5 bg-secondary-50 rounded-[12px] typo-manrope-small-body-text-regular text-text-400 space-y-1">
                <p>Bot: Hello how can i help you</p>
                <p>User: I'm interested in IVF</p>
                <p>Bot: Connecting you to agent...</p>
              </div>
            </div>

            {/* Internal Notes */}
            <div className="p-5 typo-manrope-small-body-text-medium text-text-500">
              <p className="">Internal Notes</p>
              <InputTextArea
                label=""
                name=""
                value={textArea}
                onChange={(e) => setTextArea(e.target.value)}
              />

              <button className="mt-5 typo-manrope-medium-body-text-regular text-secondary-500 px-[1.125rem] py-2.5 border border-secondary-500 shadow-[0_0_10px_0_rgba(160,56,121,0.2)] rounded-[100px]">
                Add Note
              </button>
            </div>
          </div>

          {/* buttons */}
          <div className="mt-5 flex items-center gap-x-6 mb-28">
            <button className="px-[1.125rem] py-2.5 typo-manrope-medium-body-text-medium text-white bg-secondary-500 shadow-[0_0_10px_0_rgba(160,56,121,0.2)] rounded-[100px]">
              Mark as completed
            </button>
            <button className="px-[1.125rem] py-2.5 typo-manrope-medium-body-text-medium text-secondary-500 border border-secondary-500 shadow-[0_0_10px_0_rgba(160,56,121,0.2)] rounded-[100px]">
              Reassign Chat
            </button>
            <button className="px-[1.125rem] py-2.5 typo-manrope-medium-body-text-medium text-white bg-[#D0021B] shadow-[0_0_10px_0_rgba(160,56,121,0.2)] rounded-[100px]">
              Delete Chat
            </button>
          </div>
        </form>
      </FormikContext>
    </div>
  );
};

export default UserDirectoryDetails;
