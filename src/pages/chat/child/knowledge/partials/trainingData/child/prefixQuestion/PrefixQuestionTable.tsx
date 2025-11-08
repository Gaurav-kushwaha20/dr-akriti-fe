import Table from '@/components/Table';
import { Filter, Search, Upload } from 'lucide-react';
import React from 'react';
import {
  IPrefixDataTableData,
  PrefixQuestionColumns,
  prefixQuestionData,
} from '@/pages/chat/child/knowledge/partials/columns/PrefixQuestionColumns';

const PrefixQuestionTable: React.FC = () => {
  return (
    <div className="mt-5 pt-0.5">
      <div className="flex-1 flex flex-col overflow-hidden mt-3">
        <div className="bg-white rounded-2xl px-5 py-4">
          <p className="typo-manrope-large-body-text-semi-bold text-text-500">Prefix Question</p>

          {/* Search + Filter + Export */}
          <div className="py-3 px-5 flex items-center justify-between">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="border border-blue-50 focus:outline-none px-4 py-3.5 pl-10 typo-body-medium text-[#555555] bg-white/50 rounded-[12px]"
              />
              <Search
                size={14}
                className="absolute top-1/2 -translate-y-1/2 left-4"
                color="#555555"
              />
            </div>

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
          <Table<IPrefixDataTableData>
            columns={PrefixQuestionColumns()}
            data={prefixQuestionData}
          />
        </div>
      </div>
    </div>
  );
};

export default PrefixQuestionTable;
