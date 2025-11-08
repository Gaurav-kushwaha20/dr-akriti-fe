import React, { useState } from 'react';
import SearchSection from '@/components/reusable-component/SearchSection';

interface ReviewFilterProps {
  onFilter?: (filteredData: any[]) => void;
  filteredData?: any[];
  selectedRows?: Set<number>;
  setSelectedRows?: React.Dispatch<React.SetStateAction<Set<number>>>;
}

const ReviewFilter: React.FC<ReviewFilterProps> = () => {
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
      </div>
    </div>
  );
};

export default ReviewFilter;
