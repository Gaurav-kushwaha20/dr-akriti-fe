import InputDate from '@/components/input/InputDate';
import InputTextArea from '@/components/input/InputTextArea';
import { Star } from 'lucide-react';
import React, { useState } from 'react';

const AgentDetails: React.FC = () => {
  const [activityLogDate, setActivityLogDate] = useState<string | Date | null>(null);
  const [textArea, setTextArea] = useState('');
  return (
    <div className="pt-4 px-1 flex-1 overflow-y-auto">
      <div className="border-[0.2px] border-background-200 rounded-[12px] shadow-[0_0_2px_0_rgba(0,0,0,0.08),0_1px_4px_0_rgba(69,75,87,0.12),0_0_0_1px_rgba(152,161,178,0.1)]">
        {/* Title */}
        <div className="pt-[1.125rem] pb-2.5">
          <p className="px-5 typo-manrope-large-body-text-semi-bold  text-text-500">Detail</p>
        </div>

        {/* grid */}
        <div className="p-5 border-t border-text-50">
          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2.5 pb-8">
              <p className="typo-manrope-small-body-text-medium text-text-500">Agent Name</p>
              <p className="typo-manrope-small-body-text-regular text-text-400">Gaurav Singh</p>
            </div>
            <div className="space-y-2.5 pb-8">
              <p className="typo-manrope-small-body-text-medium text-text-500">Email</p>
              <p className="typo-manrope-small-body-text-regular text-text-400">
                gaurav1@gmail.com
              </p>
            </div>
            <div className="space-y-2.5 pb-8">
              <p className="typo-manrope-small-body-text-medium text-text-500">Phone</p>
              <p className="typo-manrope-small-body-text-regular text-text-400">9828890051</p>
            </div>
            <div className="space-y-2.5">
              <p className="typo-manrope-small-body-text-medium text-text-500">Admin</p>
              <span className="inline-block px-6 py-2.5 typo-manrope-medium-body-text-medium text-secondary-500 bg-[#B360943D] border-[0.2px] border-secondary-500 rounded-[40px]">
                No
              </span>
            </div>
            <div className="space-y-2.5">
              <p className="typo-manrope-small-body-text-medium text-text-500">Email</p>
              <span className="inline-block px-6 py-2.5 typo-manrope-medium-body-text-medium text-[#01A601] bg-[#01A6011F] border-[0.2px] border-[#01A601] rounded-[40px]">
                Active
              </span>
            </div>
          </div>
        </div>

        {/*  */}
        <div className="p-5 typo-manrope-small-body-text-medium text-text-500 border-t border-text-50 grid grid-cols-3">
          <div className="space-y-2.5">
            <p className="typo-manrope-small-body-text-medium text-text-500">Total Chats</p>
            <p className="typo-manrope-small-body-text-regular text-text-500">1100</p>
          </div>
          <div className="space-y-2.5">
            <p className="typo-manrope-small-body-text-medium text-text-500">Pending Chat</p>
            <p className="typo-manrope-small-body-text-regular text-text-500">90</p>
          </div>
          <div className="space-y-2.5">
            <p className="typo-manrope-small-body-text-medium text-text-500">Last Active</p>
            <p className="typo-manrope-small-body-text-regular text-text-500">
              8 Apr 2025, 10:21 AM
            </p>
          </div>
        </div>

        {/*  */}
        <div className="p-5 typo-manrope-small-body-text-medium text-text-500 border-t border-text-50 grid grid-cols-3">
          <div className="space-y-2.5">
            <p className="typo-manrope-small-body-text-medium text-text-500">Ticket Resolves</p>
            <p className="typo-manrope-small-body-text-regular text-text-500">56</p>
          </div>
          <div className="space-y-2.5">
            <p className="typo-manrope-small-body-text-medium text-text-500">Avg Resolution Time</p>
            <p className="typo-manrope-small-body-text-regular text-text-500">1h 52m</p>
          </div>
          <div className="space-y-2.5">
            <p className="typo-manrope-small-body-text-medium text-text-500">Rating</p>
            <div className="typo-manrope-small-body-text-regular text-text-500 flex items-center gap-x-1">
              4 <Star size={16} className="text-yellow-600" />
            </div>
          </div>
        </div>

        {/* Chat history */}
        <div className="p-5 border-t border-text-50">
          <div className="flex items-center justify-between">
            <p className="typo-manrope-medium-body-text-semi-bold text-text-500">Chat History</p>
            <div className="pr-4">
              <InputDate
                value={activityLogDate}
                setValue={(value) => {
                  setActivityLogDate(value);
                }}
              />
            </div>
          </div>
          <div className="rounded-[12px] typo-manrope-small-body-text-regular text-text-400 space-y-1">
            <p>10 Apr 2025, 11:45 AM: Logged In</p>
            <p>10 Apr 2025, 11:45 AM: Joined Chat with ramesh thapa</p>
            <p>10 Apr 2025, 11:45 AM: Resolve ticket #7782</p>
            <p>10 Apr 2025, 11:45 AM: Logged out</p>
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
          Active Agent
        </button>
        <button className="px-[1.125rem] py-2.5 typo-manrope-medium-body-text-medium text-secondary-500 border border-secondary-500 shadow-[0_0_10px_0_rgba(160,56,121,0.2)] rounded-[100px]">
          Promote to Admin
        </button>
        <button className="px-[1.125rem] py-2.5 typo-manrope-medium-body-text-medium text-white bg-[#D0021B] shadow-[0_0_10px_0_rgba(160,56,121,0.2)] rounded-[100px]">
          Delete Agent
        </button>
      </div>
    </div>
  );
};

export default AgentDetails;
