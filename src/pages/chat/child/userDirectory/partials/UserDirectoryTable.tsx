import Table from '@/components/Table';
import { Filter, Upload } from 'lucide-react';
import React from 'react';
import {
  IUserDirectoryTableData,
  UserDirectoryColumn,
  userDirectoryTableData,
} from './UserDirectoryColumn';
import SearchSection from '@/components/reusable-component/SearchSection';

const UserDirectoryTableHeader: React.FC = () => {
  const column = UserDirectoryColumn();
  return (
    <div className="flex-1 flex flex-col overflow-hidden mt-3 shadow-[0_0_2px_0_rgba(0,0,0,0.08),_0_1px_4px_0_rgba(69,75,87,0.12),_0_0_0_1px_rgba(152,161,178,0.1)]">
      <div className=" bg-white rounded-2xl px-5 py-4">
        <p className="typo-manrope-large-body-text-semi-bold text-text-500">User Directory</p>
        <div className="py-3 px-5 flex items-center justify-between">
          <SearchSection />

          <div className="flex items-center gap-x-5">
            <button className="flex items-center gap-x-2 typo-manrope-small-body-text-medium text-text-600 bg-[#FEFEFE] border-[0.6px] border-text-200 rounded-3xl px-3 py-1.5">
              <Upload color="#2a2a2a" size={13} />
              Export
            </button>
            <button className="flex items-center gap-x-2 typo-manrope-small-body-text-medium text-text-600 bg-[#FEFEFE] border-[0.6px] border-text-200 rounded-3xl px-3 py-1.5">
              <Filter color="#2a2a2a" size={13} />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden">
        <Table<IUserDirectoryTableData> columns={column} data={userDirectoryTableData} />
      </div>
    </div>
  );
};

export default UserDirectoryTableHeader;
