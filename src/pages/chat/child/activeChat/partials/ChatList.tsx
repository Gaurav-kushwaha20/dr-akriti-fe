import { updateSearchParams } from '@/utils/updateSearchParams';
import { Search } from 'lucide-react';
import React from 'react';
import { useSearchParams } from 'react-router-dom';

interface IChatList {
  id: string;
  name: string;
  isOnline: boolean;
  lastMessage: string;
  image: string;
  lastSeen: string;
}

const chatListData: IChatList[] = [
  {
    id: 'riya-basnet-001',
    name: 'Riya Basnet',
    image:
      'https://plus.unsplash.com/premium_photo-1668319914124-57301e0a1850?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    isOnline: true,
    lastMessage: 'tell me more about IBF',
    lastSeen: '14m',
  },
  {
    id: 'anil-shrestha-002',
    name: 'Anil Shrestha',
    image:
      'https://plus.unsplash.com/premium_photo-1668319914124-57301e0a1850?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    isOnline: false,
    lastMessage: 'IBF meeting rescheduled to tomorrow',
    lastSeen: '2h',
  },
  {
    id: 'sita-rai-003',
    name: 'Sita Rai',
    image:
      'https://plus.unsplash.com/premium_photo-1668319914124-57301e0a1850?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    isOnline: true,
    lastMessage: 'can you share the IBF report?',
    lastSeen: '5m',
  },
  {
    id: 'pratik-thapa-004',
    name: 'Pratik Thapa',
    image:
      'https://plus.unsplash.com/premium_photo-1668319914124-57301e0a1850?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    isOnline: false,
    lastMessage: 'IBF guidelines look good to me',
    lastSeen: '1d',
  },
  {
    id: 'nisha-kc-005',
    name: 'Nisha KC',
    image:
      'https://plus.unsplash.com/premium_photo-1668319914124-57301e0a1850?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    isOnline: true,
    lastMessage: "I'll update the IBF data today",
    lastSeen: '10m',
  },
];

const ChatList: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeChat = searchParams.get('conversation') || chatListData[0]?.id;

  const handleClickChat = (chatId: string) => {
    updateSearchParams(searchParams, setSearchParams, { conversation: chatId });
  };
  return (
    <div className="w-96 h-full px-2.5 py-[1.125rem] shadow-[0_4px_3.9px_0_rgba(0,0,0,0.04)] border border-secondary-50 overflow-y-auto overflow-x-hidden">
      <div className="space-y-5">
        {/* Chat Search */}
        <div className="relative h-auto">
          <input
            type="text"
            className="w-full py-2.5 pl-10 typo-manrope-medium-body-text-regular text-text-300 shadow-[0_0_5px_0_rgba(160,56,121,0.16)] bg-[rgba(255,255,255,1)] rounded-[100px]"
          />
          <Search
            size={16}
            color="#737373"
            className="absolute left-4 top-1/2 -translate-y-1/2"
            strokeWidth={3}
          />
        </div>

        {/* Chat List */}
        <div className="mt-5 space-y-2">
          {chatListData?.map((item) => (
            <div
              onClick={() => {
                handleClickChat(item?.id);
              }}
              className={`flex items-center gap-x-2.5 p-2 cursor-pointer ${activeChat === item?.id ? 'bg-[#FFF4FB]' : 'bg-white'} rounded-[6px]`}
            >
              <div className="shrink-0" key={item?.id}>
                <img
                  src={item?.image}
                  alt="chat image"
                  className="size-14 object-cover rounded-full"
                />
              </div>

              <div className="w-full space-y-1.5">
                <div className="flex items-center justify-between gap-x-4">
                  <p className="typo-manrope-medium-body-text-bold text-text-500">{item?.name}</p>
                  <p className="typo-manrope-extra-small-body-text-medium text-text-500">
                    {item?.lastSeen}
                  </p>
                </div>
                <p className="typo-manrope-small-body-text-medium text-text-400 line-clamp-1 pr-4">
                  {item?.lastMessage}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatList;
