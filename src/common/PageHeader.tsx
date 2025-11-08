import React from 'react';
import { Filter, Plus } from 'lucide-react';
import useSearch from '@/hooks/useSearch';
import ExportButton from '@/components/reusable-component/ExportButton';
import SearchSection from '@/components/reusable-component/SearchSection';

interface IHeaderProps {
  title: string;
  handleAddClick?: () => void;
  handleClickExport?: () => void;
}

const PageHeader: React.FC<IHeaderProps> = ({ title, handleAddClick }) => {
  const { search, handleSearch } = useSearch();

  return (
    <div className="w-full">
      <p className="mt-[1.125rem] px-5 typo-manrope-medium-body-text-semi-bold text-text-500">
        {title}
      </p>

      {/* Search and Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-3 px-5">
        {/* Search Section */}
        <SearchSection value={search} onChange={(e) => handleSearch(e.target.value)} />

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-x-2 typo-manrope-small-body-text-medium text-text-600 bg-[#FEFEFE] border border-text-200/60 rounded-3xl px-3 py-1.5">
            <Filter size={13} color="#2a2a2a" />
            <span>Filter</span>
          </button>

          <ExportButton fileName={title} title={title} />

          {handleAddClick && (
            <button
              onClick={handleAddClick}
              className="secondary-bg-button flex items-center gap-x-2"
            >
              <Plus strokeWidth={4} size={14} className="text-white" />
              <span className="typography-button-text">Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
