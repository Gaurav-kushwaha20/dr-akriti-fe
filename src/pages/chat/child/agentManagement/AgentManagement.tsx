import React from 'react';
import AgentManagementHeader from './partials/AgentManagementHeader';
import { Outlet } from 'react-router-dom';

const AgentManagement: React.FC = () => {
  return (
    <>
      <AgentManagementHeader />
      <Outlet />
    </>
  );
};

export default AgentManagement;
