import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';
import { useRowSelection } from '../patient/hooks/useRowSelection';
import { useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import { useDelete } from '@/hooks/useDelete';
import ModalWrapper from '@/components/ModalWrapper';
import DeleteModal from '@/components/DeleteModal';
import superAdminData, { ISuperAdmin } from '@/data/superAdminData';
import { SuperAdminColumns } from './partials/SuperAdminColumns';
import CreateSuperAdmin from './partials/CreateSuperAdmin';
import UpdateSuperAdmin from './partials/UpdateSuperAdmin';

const Admin = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState<ISuperAdmin[]>(superAdminData);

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
          <PageHeader handleAddClick={addModal.handleOpenModal} title="Super Admin List" />
        </div>

        <div className="flex-1 overflow-hidden">
          <Table
            columns={SuperAdminColumns({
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
          name="Create Super Admin"
          onOpenChange={addModal.handleCloseModal}
        >
          <CreateSuperAdmin handleCloseModal={addModal.handleCloseModal} />
        </ModalWrapper>

        {/* Update Modal */}
        <ModalWrapper
          isOpen={updateModal.isOpen}
          name="Update Super Admin"
          onOpenChange={updateModal.handleCloseModal}
        >
          <UpdateSuperAdmin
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

export default Admin;
