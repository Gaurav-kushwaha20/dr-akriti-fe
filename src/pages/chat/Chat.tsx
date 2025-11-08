import React from 'react';
import ChatHeader from './common/ChatHeader';
import { Outlet } from 'react-router-dom';

const Chat: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-surface overflow-y-hidden">
      <ChatHeader />
      <div className="flex-1 flex flex-col overflow-y-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default Chat;
