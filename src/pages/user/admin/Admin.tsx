import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';
import { useRowSelection } from '../patient/hooks/useRowSelection';
import { AdminColumns } from './partials/AdminColumns';
import { IAdmin } from './Interface/IAdmin';
import adminData from '@/data/adminData';
import { useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import { useDelete } from '@/hooks/useDelete';
import ModalWrapper from '@/components/ModalWrapper';
import DeleteModal from '@/components/DeleteModal';
import CreateAdmin from './partials/CreateAdmin';
import UpdateAdmin from './partials/UpdateAdmin';

const Admin = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState<IAdmin[]>(adminData);

  const addModal = useAddModal({ searchParams, setSearchParams });
  const updateModal = useUpdateModal({ searchParams, setSearchParams });
  const deleteModal = useDelete({
    searchParams,
    setSearchParams,
    endpoints: '',
    invalidates: [''],
  });

  const { selectedRows, toggleRow, toggleAllRows, allSelected } = useRowSelection(filteredData);

  return (
    <>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex mt-4 p-5 flex-col border-t border-x rounded-t-xl bg-white">
          <PageHeader handleAddClick={addModal.handleOpenModal} title="Admin List" />
        </div>

        <div className="flex-1 overflow-hidden">
          <Table
            columns={AdminColumns({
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
          name="Create Admin"
          onOpenChange={addModal.handleCloseModal}
        >
          <CreateAdmin handleCloseModal={addModal.handleCloseModal} />
        </ModalWrapper>

        {/* Update Modal */}
        <ModalWrapper
          isOpen={updateModal.isOpen}
          name="Update Admin"
          onOpenChange={updateModal.handleCloseModal}
        >
          <UpdateAdmin handleCloseModal={updateModal.handleCloseModal} id={updateModal.updateId} />
        </ModalWrapper>

        {/* Delete Modal */}
        <DeleteModal isOpen={deleteModal.idOpen} onCancel={deleteModal.handleCancel} />
      </div>
    </>
  );
};

export default Admin;
