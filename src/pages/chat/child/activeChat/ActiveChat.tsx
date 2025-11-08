import React from 'react';
import ChatHeader from './partials/ChatHeader';
import ChatConversation from './partials/ChatConversation';

const ActiveChat: React.FC = () => {
  return (
    <div className="flex-1 px-6 flex flex-col overflow-y-hidden">
      <ChatHeader />
      <ChatConversation />
    </div>
  );
};

export default ActiveChat;
