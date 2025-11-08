import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import { PATH } from '@/constant/path';
import { BookOpen, LayoutDashboard, MessageCircle, Ticket, UserRound, Users } from 'lucide-react';

const chatHeader = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    active: false,
    link: PATH.chat.dashboard,
  },
  {
    id: 'active-chat',
    icon: MessageCircle,
    label: 'Active Chats',
    active: false,
    link: PATH.chat.activeChat,
  },
  {
    id: 'user-directory',
    icon: Users,
    label: 'User Directory',
    active: false,
    link: PATH.chat.userDirectory,
  },
  {
    id: 'ticket-management',
    icon: Ticket,
    label: 'Ticket Management',
    active: false,
    link: PATH.chat.ticketManagement,
  },
  {
    id: 'agent-management',
    icon: UserRound,
    label: 'Agent Management',
    active: false,
    link: PATH.chat.agentManagement,
  },
  {
    id: 'knowledge',
    icon: BookOpen,
    label: 'Knowledge',
    active: false,
    link: PATH.chat.knowledge,
  },
];

const ChatHeader = () => {
  const { pathname } = useLocation();
  return (
    <section className="w-full -mx-4 px-4 border-b-2 border-b-gray-200 bg-white">
      <div className="scrollbar-hide flex gap-2 overflow-x-auto py-3 lg:gap-4">
        {chatHeader.map((item) => {
          const isActive = pathname === item.link;
          const Icon = item.icon;

          return (
            <Link
              key={item.link}
              to={item.link}
              className={cn(
                'flex items-center gap-2 px-4 py-3 border-b-2 transition duration-200 flex-shrink-0',
                isActive
                  ? 'text-secondary-500 border-b-secondary-500 font-semibold'
                  : 'text-black-300 border-b-transparent hover:text-secondary-500 hover:border-b-secondary-500'
              )}
            >
              {Icon && <Icon size={20} />}
              <p className="whitespace-nowrap">{item.label}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default ChatHeader;
