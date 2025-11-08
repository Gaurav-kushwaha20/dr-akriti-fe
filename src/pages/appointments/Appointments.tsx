import React from 'react';
import HeaderSection from '@/common/HeaderSection';
import { Outlet } from 'react-router-dom';
import { appointmentHeader } from './AppointmentHeaderItems';

const Appointments: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <HeaderSection items={appointmentHeader} />
      <div className="flex-1 flex flex-col px-6 py-2 overflow-y-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default Appointments;
