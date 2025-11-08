import React, { useState } from 'react';
import SearchSection from '@/components/reusable-component/SearchSection';
import ExportButton from '@/components/reusable-component/ExportButton';
import { Filter } from 'lucide-react';

interface VerificationFilterProps {
  onFilter?: (filteredData: any[]) => void;
  filteredData?: any[];
  selectedRows?: Set<number>;
  setSelectedRows?: React.Dispatch<React.SetStateAction<Set<number>>>;
}

const VerificationFilter: React.FC<VerificationFilterProps> = ({
  onFilter = () => {},
  filteredData = [],
  selectedRows = new Set(),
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
          <button
            onClick={() => onFilter(filteredData)}
            className="flex items-center gap-x-2 typo-manrope-small-body-text-medium text-text-600 bg-[#FEFEFE] border-[0.6px] border-text-200 rounded-3xl px-3 py-1.5"
          >
            <Filter color="#2a2a2a" size={13} />
            <span className="text-text-600">Filter</span>
          </button>
          <ExportButton
            data={
              selectedRows.size > 0
                ? filteredData.filter((_, idx) => selectedRows.has(idx))
                : filteredData
            }
            fileName="Verification List"
            title="Verification List"
          />
          {/* <div
            onClick={() => openModal("addVerification")}
            className="flex items-center gap-x-2 typo-manrope-small-body-text-medium bg-secondary-500 hover:bg-secondary-600 text-white rounded-3xl px-4 py-1.5 cursor-pointer"
          >
            <Plus size={14} />
            <span className="typography-button-text">Add</span>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default VerificationFilter;
