import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';

import { useRowSelection } from '@/pages/user/patient/hooks/useRowSelection';
import reviewData, { IReview } from '@/data/reviewData';
import { ReviewColumn } from './partials/ReviewColumns';
import { useDelete } from '@/hooks/useDelete';
import { useSearchParams } from 'react-router-dom';
import DeleteModal from '@/components/DeleteModal';

const Review = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState<IReview[]>(reviewData);

  const { selectedRows, toggleRow, toggleAllRows, allSelected } = useRowSelection(filteredData);

  const deleteModal = useDelete({
    searchParams,
    setSearchParams,
    endpoints: '',
    invalidates: [''],
  });

  return (
    <>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex mt-4 p-5 flex-col border-t border-x rounded-t-xl bg-white">
          <PageHeader title="Review" />
        </div>

        <div className="flex-1 overflow-hidden">
          <Table<IReview>
            columns={ReviewColumn({
              selectedRows,
              toggleRow,
              toggleAllRows,
              allSelected,
              handleDeleteClick: deleteModal.handleOpenModal,
            })}
            data={filteredData}
          />
        </div>
        {/* Delete Modal */}
        <DeleteModal isOpen={deleteModal.idOpen} onCancel={deleteModal.handleCancel} />
      </div>
    </>
  );
};

export default Review;
