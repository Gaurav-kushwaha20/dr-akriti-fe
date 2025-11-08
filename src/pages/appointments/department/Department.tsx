import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';

import { useRowSelection } from '@/pages/user/patient/hooks/useRowSelection';
import { departmentData, IDepartment } from '@/data/departmentData';
import { DepartmentColumn } from './partials/DepartmentColumns';
import { useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import { useDelete } from '@/hooks/useDelete';
import CreateDepartment from './partials/CreateDepartment';
import ModalWrapper from '@/components/ModalWrapper';
import UpdateDepartment from './partials/UpdateDepartment';
import DeleteModal from '@/components/DeleteModal';

const Department = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState<IDepartment[]>(departmentData);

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
          <PageHeader handleAddClick={addModal.handleOpenModal} title="Department" />
        </div>

        <div className="flex-1 overflow-hidden">
          <Table<IDepartment>
            columns={DepartmentColumn({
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

        <ModalWrapper
          isOpen={addModal.isOpen}
          name="Create Department"
          onOpenChange={addModal.handleCloseModal}
        >
          <CreateDepartment handleCloseModal={addModal.handleCloseModal} />
        </ModalWrapper>

        <ModalWrapper
          isOpen={updateModal.isOpen}
          name="Update Department"
          onOpenChange={updateModal.handleCloseModal}
        >
          <UpdateDepartment
            handleCloseModal={updateModal.handleCloseModal}
            id={updateModal.updateId}
          />
        </ModalWrapper>
        <DeleteModal isOpen={deleteModal.idOpen} onCancel={deleteModal.handleCancel} />
      </div>
    </>
  );
};

export default Department;
