import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';
import { useRowSelection } from '../patient/hooks/useRowSelection';
import { DoctorColumns } from './partials/DoctorColumns';
import { doctorsData } from '../../../data/doctorsData';
import { IDoctor } from './Interface/IDoctor';
import ModalWrapper from '@/components/ModalWrapper';
import AddDoctorForm from './partials/CreateDoctorForm';
import { useAddModal } from '@/hooks/useAddModal';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import { useDelete } from '@/hooks/useDelete';
import DeleteModal from '@/components/DeleteModal';
import UpdateDoctor from './partials/UpdateDoctor';

const Doctor = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState(doctorsData);
  const addModal = useAddModal({ searchParams, setSearchParams });
  const updateModal = useUpdateModal({ searchParams, setSearchParams });
  const deleteModal = useDelete({
    searchParams,
    setSearchParams,
    endpoints: '',
    invalidates: [''],
  });
  const { selectedRows, toggleRow, toggleAllRows, allSelected } = useRowSelection(filteredData);

  const navigate = useNavigate();

  return (
    <>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex mt-4 p-5 flex-col border-t border-x rounded-t-xl bg-white">
          <PageHeader handleAddClick={addModal.handleOpenModal} title="Doctor List" />
        </div>

        <div className="flex-1 overflow-hidden">
          <Table<IDoctor>
            columns={DoctorColumns({
              navigate,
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
          name="Create Doctor"
          onOpenChange={addModal.handleCloseModal}
        >
          <AddDoctorForm handleCloseModal={addModal.handleCloseModal} />
        </ModalWrapper>

        {/* Update Modal */}
        <ModalWrapper
          isOpen={updateModal.isOpen}
          name="Update Doctor"
          onOpenChange={updateModal.handleCloseModal}
        >
          <UpdateDoctor handleCloseModal={updateModal.handleCloseModal} id={updateModal.updateId} />
        </ModalWrapper>

        {/* Delete Modal */}
        <DeleteModal isOpen={deleteModal.idOpen} onCancel={deleteModal.handleCancel} />
      </div>
    </>
  );
};

export default Doctor;
