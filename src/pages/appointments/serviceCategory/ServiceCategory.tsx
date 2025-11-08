import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';

import { useRowSelection } from '@/pages/user/patient/hooks/useRowSelection';
import serviceCategoryData, { IServiceCategory } from '@/data/serviceCategoryData';
import { ServiceCategoryColumn } from './partials/ServiceCategoryColumns';
import ModalWrapper from '@/components/ModalWrapper';
import { useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import { useDelete } from '@/hooks/useDelete';
import CreateServiceCategory from './partials/CreateServiceCategory';
import DeleteModal from '@/components/DeleteModal';
import UpdateServiceCategory from './partials/UpdateServiceCategory';

const ServiceCategory = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState<IServiceCategory[]>(serviceCategoryData);
  const { selectedRows, toggleRow, toggleAllRows, allSelected } = useRowSelection(filteredData);
  const addModal = useAddModal({ searchParams, setSearchParams });
  const updateModal = useUpdateModal({ searchParams, setSearchParams });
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
          <PageHeader handleAddClick={addModal.handleOpenModal} title="Service Category" />
        </div>

        <div className="flex-1 overflow-hidden">
          <Table<IServiceCategory>
            columns={ServiceCategoryColumn({
              selectedRows,
              toggleRow,
              toggleAllRows,
              allSelected,
              handleEditClick: updateModal.handleOpenModal,
              handleDeleteClick: deleteModal.handleOpenModal,
            })}
            data={filteredData}
          />
        </div>
        {/* Add Modal */}
        <ModalWrapper
          isOpen={addModal.isOpen}
          name="Create Service Category"
          onOpenChange={addModal.handleCloseModal}
        >
          <CreateServiceCategory handleCloseModal={addModal.handleCloseModal} />
        </ModalWrapper>

        {/* Update Modal */}
        <ModalWrapper
          isOpen={updateModal.isOpen}
          name="Update Service Category"
          onOpenChange={updateModal.handleCloseModal}
        >
          <UpdateServiceCategory
            handleCloseModal={updateModal.handleCloseModal}
            id={updateModal.updateId}
          />
        </ModalWrapper>

        {/* Delete Modal */}
        <DeleteModal isOpen={deleteModal.idOpen} onCancel={deleteModal.handleCancel} />
      </div>
    </>
  );
};

export default ServiceCategory;
