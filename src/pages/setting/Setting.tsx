import React from 'react';
import SettingHeader from './partials/SettingHeader';
import { Outlet } from 'react-router-dom';

const Setting: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <SettingHeader />
      <Outlet />
    </div>
  );
};

export default Setting;
