import { ChevronDown, Send } from 'lucide-react';
import React from 'react';

interface IMessage {
  id: string;
  sender: 'admin' | 'user';
  text: string;
  timestamp: string;
}

const conversationData: IMessage[] = [
  {
    id: 'msg-001',
    sender: 'admin',
    text: 'Hello! Welcome to the chat. How can I assist you today?',
    timestamp: '2025-10-24T09:00:00Z',
  },
  {
    id: 'msg-002',
    sender: 'user',
    text: 'Hi, I need some information about IBF guidelines.',
    timestamp: '2025-10-24T09:01:00Z',
  },
  {
    id: 'msg-003',
    sender: 'admin',
    text: 'Sure! IBF guidelines cover the standards for health and safety. Do you want the full document or a summary?',
    timestamp: '2025-10-24T09:02:00Z',
  },
  {
    id: 'msg-004',
    sender: 'user',
    text: 'A summary would be perfect, thanks!',
    timestamp: '2025-10-24T09:03:00Z',
  },
  {
    id: 'msg-005',
    sender: 'admin',
    text: 'Here’s a brief summary: IBF guidelines ensure compliance with safety standards, regular audits, and proper reporting procedures.',
    timestamp: '2025-10-24T09:04:00Z',
  },
  {
    id: 'msg-006',
    sender: 'user',
    text: 'Great! Can you also share any recent updates?',
    timestamp: '2025-10-24T09:05:00Z',
  },
  {
    id: 'msg-007',
    sender: 'admin',
    text: 'Absolutely. The latest update includes new reporting templates and revised safety checklists effective from this month.',
    timestamp: '2025-10-24T09:06:00Z',
  },
  {
    id: 'msg-008',
    sender: 'user',
    text: 'Thanks! Are there any mandatory training sessions scheduled for staff?',
    timestamp: '2025-10-24T09:07:00Z',
  },
  {
    id: 'msg-009',
    sender: 'admin',
    text: 'Yes, there’s a mandatory session next Wednesday at 10 AM. All staff should attend.',
    timestamp: '2025-10-24T09:08:00Z',
  },
  {
    id: 'msg-010',
    sender: 'user',
    text: 'Got it. Will the session cover the new IBF reporting templates?',
    timestamp: '2025-10-24T09:09:00Z',
  },
  {
    id: 'msg-011',
    sender: 'admin',
    text: 'Yes, the training will include a step-by-step walkthrough of the new templates.',
    timestamp: '2025-10-24T09:10:00Z',
  },
  {
    id: 'msg-012',
    sender: 'user',
    text: 'Perfect. Also, I noticed some discrepancies in last month’s report. Who should I contact for corrections?',
    timestamp: '2025-10-24T09:11:00Z',
  },
  {
    id: 'msg-013',
    sender: 'admin',
    text: 'You can send corrections to the compliance team at compliance@ibf.org. They usually respond within 24 hours.',
    timestamp: '2025-10-24T09:12:00Z',
  },
  {
    id: 'msg-014',
    sender: 'user',
    text: 'Thanks, I will do that. One more thing – is there a new deadline for this month’s submissions?',
    timestamp: '2025-10-24T09:13:00Z',
  },
  {
    id: 'msg-015',
    sender: 'admin',
    text: 'Yes, the new deadline is the 28th of this month. Make sure all reports are submitted before 5 PM.',
    timestamp: '2025-10-24T09:14:00Z',
  },
  {
    id: 'msg-016',
    sender: 'user',
    text: 'Understood. Are there any updates regarding IBF compliance policies?',
    timestamp: '2025-10-24T09:15:00Z',
  },
  {
    id: 'msg-017',
    sender: 'admin',
    text: 'The latest policy update includes a new review process for high-risk areas and updated audit checklists.',
    timestamp: '2025-10-24T09:16:00Z',
  },
  {
    id: 'msg-018',
    sender: 'user',
    text: 'Got it. Will these changes affect my department’s workflow?',
    timestamp: '2025-10-24T09:17:00Z',
  },
  {
    id: 'msg-019',
    sender: 'admin',
    text: 'Only slightly. Most of the changes are procedural, but you may need to update your reporting format accordingly.',
    timestamp: '2025-10-24T09:18:00Z',
  },
  {
    id: 'msg-020',
    sender: 'user',
    text: 'Thanks for clarifying. I think that covers everything I needed for now.',
    timestamp: '2025-10-24T09:19:00Z',
  },
  {
    id: 'msg-021',
    sender: 'admin',
    text: 'You’re welcome! Feel free to reach out if you have any more questions.',
    timestamp: '2025-10-24T09:20:00Z',
  },
];

const suggestedMessage = [
  'Thanks for reaching at us.',
  'How can I assists you?',
  'Is there anything else?',
  'Let me know if you need anything else.',
  'Thanks for reaching at us.',
];

const Conversation: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col justify-between overflow-y-hidden">
      {/* Conversation header */}
      <div className="shadow-[0_4px_3.9px_0_rgba(0,0,0,0.04)] border border-secondary-50 rounded-[12px]">
        <div className="p-[1.125rem] flex items-center justify-between">
          <div className="flex items-center gap-x-4">
            <img
              src="https://images.unsplash.com/photo-1601288496920-b6154fe3626a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
              alt="profile photo"
              width={56}
              height={56}
              className="size-14 rounded-full object-cover"
            />
            <p className="typo-manrope-large-body-text-bold text-text-500">Riya Basnet</p>
          </div>

          <div className="flex items-center gap-x-2">
            <p className="typo-manrope-medium-body-text-medium text-text-500 cursor-pointer">
              Transfer Chat
            </p>
            <ChevronDown className="cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto mt-10 flex flex-col gap-y-6">
        {conversationData?.map((item) => (
          <div
            key={item?.id}
            className={`max-w-1/2 ${item?.sender === 'admin' ? 'self-end' : 'self-start'}`}
          >
            <div
              className={`flex items-end gap-x-4 ${item?.sender === 'admin' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className="w-11 h-11 shrink-0">
                <img
                  width={44}
                  height={44}
                  src="https://images.unsplash.com/photo-1602233158242-3ba0ac4d2167?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=736"
                  alt="user photo"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="space-y-2">
                <div className="px-6 py-3.5 bg-secondary-50 shadow-[0_5px_16px_0_rgba(0,0,0,0.06)] rounded-t-3xl rounded-br-3xl">
                  <p>{item?.text}</p>
                </div>
                <p className="typo-manrope-extra-small-body-text-medium text-secondary-400 text-right">
                  {item?.timestamp?.split('T')[1].slice(0, 5)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Type A Message */}
      <div className="w-full relative">
        <div className="absolute inset-x-0 top-0 -translate-y-full">
          <div className="w-4/6 mx-auto flex items-center justify-center gap-4 flex-wrap">
            {suggestedMessage?.map((item) => (
              <button className="secondary-button" key={item}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="w-5/6 mx-auto py-2.5 relative">
          <input
            type="text"
            placeholder="Type your message here...."
            className="w-full py-2.5 px-4 typo-manrope-medium-body-text-regular text-text-300 shadow-[0_0_5px_0_rgba(160,56,121,0.16)] bg-secondary-50 border border-[#F1E9EE] rounded-[100px] focus:outline-none"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-secondary-500 p-2 rounded-full">
            <Send size={14} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Conversation;
