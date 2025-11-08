import React, { useState } from 'react';
import SearchSection from '@/components/reusable-component/SearchSection';
import ExportButton from '@/components/reusable-component/ExportButton';

interface FinanceFilterProps {
  onFilter?: (filteredData: any[]) => void;
  filteredData?: any[];
  selectedRows?: Set<number>;
  setSelectedRows?: React.Dispatch<React.SetStateAction<Set<number>>>;
}

const FinanceFilter: React.FC<FinanceFilterProps> = ({
  selectedRows = new Set(),
  filteredData = [],
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SearchSection
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-4">
          <label className="typo-manrope-small-body-text-medium text-text-600">From Date</label>
          <input
            type="date"
            className="w-40 h-10 border-[0.6px] border-gray-200 rounded-lg px-4 py-2 typo-manrope-small-body-text-medium text-text-400"
          />
          <label className="typo-manrope-small-body-text-medium text-text-600">To Date</label>
          <input
            type="date"
            className="w-40 h-10 border-[0.6px] border-gray-200 rounded-lg px-4 py-2 typo-manrope-small-body-text-medium text-text-400"
          />
          <ExportButton
            data={
              selectedRows.size > 0
                ? filteredData.filter((_, idx) => selectedRows.has(idx))
                : filteredData
            }
            fileName="Doctor List"
            title="Doctor List"
          />
        </div>
      </div>
    </div>
  );
};

export default FinanceFilter;
