import { Bell } from 'lucide-react';
import React from 'react';

const ChatHeader: React.FC = () => {
  return (
    <div className="">
      <div className="py-1.5 flex items-center justify-between">
        <h5 className="typo-manrope-large-body-text-semi-bold">Conversation</h5>
        <Bell />
      </div>

      <div className="bg-white px-4 py-2.5 shadow-[0_0_12px_0_rgba(0,0,0,0.04)] flex items-center gap-x-4 rounded-[100px]">
        <span className="px-4 py-1.5 text-secondary-800 border-[0.4px] border-text-100 rounded-[100px]">
          All
        </span>
        <span className="px-4 py-1.5 text-secondary-800 border-[0.4px] border-text-100 rounded-[100px]">
          Mine
        </span>
      </div>
    </div>
  );
};

export default ChatHeader;
