import { PATH } from '@/constant/path';
import Chat from '@/pages/chat/Chat';
import ActiveChat from '@/pages/chat/child/activeChat/ActiveChat';
import AgentManagement from '@/pages/chat/child/agentManagement/AgentManagement';
import AddAgent from '@/pages/chat/child/agentManagement/child/addAgent/AddAgent';
import AgentDetails from '@/pages/chat/child/agentManagement/child/agentDetails/AgentDetails';
import AgentManagementTable from '@/pages/chat/child/agentManagement/partials/AgentManagementTable';
import ChatDashboard from '@/pages/chat/child/dashboard/ChatDashboard';
import Knowledge from '@/pages/chat/child/knowledge/Knowledge';
import TicketManagementDetails from '@/pages/chat/child/ticketManagement/details/TicketManagementDetails';
import TicketManagement from '@/pages/chat/child/ticketManagement/TicketManagement';
import UserDirectoryDetails from '@/pages/chat/child/userDirectory/child/userDirectoryDetails/UserDirectoryDetails';
import UserDirectory from '@/pages/chat/child/userDirectory/UserDirectory';

export const chatRoutes = [
  {
    path: PATH.chat.chat,
    element: <Chat />,
    children: [
      {
        path: PATH.chat.dashboard,
        element: <ChatDashboard />,
      },
      {
        path: PATH.chat.activeChat,
        element: <ActiveChat />,
      },
      {
        path: PATH.chat.userDirectory,
        element: <UserDirectory />,
      },
      {
        path: PATH.chat.userDirectoryDetails,
        element: <UserDirectoryDetails />,
      },
      {
        path: PATH.chat.ticketManagement,
        element: <TicketManagement />,
      },
      {
        path: PATH.chat.ticketManagementDetails,
        element: <TicketManagementDetails />,
      },

      // agent management
      {
        path: PATH.chat.agentManagement,
        element: <AgentManagement />,
        children: [
          {
            index: true,
            element: <AgentManagementTable />,
          },
          {
            path: PATH.chat.addAgent,
            element: <AddAgent />,
          },
          {
            path: PATH.chat.agentDetails,
            element: <AgentDetails />,
          },
        ],
      },
      {
        path: PATH.chat.knowledge,
        element: <Knowledge />,
      },
    ],
  },
];
