import React from 'react';
import ChatList from './ChatList';
import Conversation from './Conversation';

const ChatConversation: React.FC = () => {
  return (
    <div className="mt-3 flex-1 flex gap-x-6 overflow-y-hidden">
      <ChatList />
      <Conversation />
    </div>
  );
};

export default ChatConversation;
