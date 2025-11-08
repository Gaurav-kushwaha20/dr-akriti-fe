import PageHeader from '@/common/PageHeader';
import Table from '@/components/Table';
import React from 'react';
import { ClinicColumns, clinicData, IClinicTableData } from './partials/ClinicColumns';
import { Outlet, useMatch, useNavigate } from 'react-router-dom';
import { PATH } from '@/constant/path';

const ClinicSetting: React.FC = () => {
  const navigate = useNavigate();
  const isClinicRoot = useMatch(PATH.setting.clinic);
  const handleClickAdd = React.useCallback(() => navigate(PATH.setting.createClinic), []);
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {isClinicRoot ? (
        <div className="h-full flex flex-col pt-0.5 bg-white rounded-[12px] shadow-[0_0_2px_0_#00000014,0_1px_4px_0_#454B571F,0_0_0_1px_#98A1B21A]">
          <PageHeader handleAddClick={handleClickAdd} title="Clinic Setting" />
          <div className="flex-1">
            <Table<IClinicTableData> columns={ClinicColumns()} data={clinicData} />
          </div>
        </div>
      ) : (
        <Outlet />
      )}
    </div>
  );
};

export default ClinicSetting;
