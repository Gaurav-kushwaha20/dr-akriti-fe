import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';
import { patientsData } from '@/data/patientData';
import { PatientColumns } from './partials/PatientColumns';
import { useRowSelection } from './hooks/useRowSelection';
import { IPatient } from './IPatient';
import PatientHeader from './partials/PatientHeader';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import { useDelete } from '@/hooks/useDelete';
import ModalWrapper from '@/components/ModalWrapper';
import DeleteModal from '@/components/DeleteModal';
import CreatePatient from './partials/CreatePatient';
import UpdatePatient from './partials/UpdatePatient';

const Patients = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState(patientsData);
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
      <PatientHeader />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex p-5 flex-col border-t border-x rounded-t-xl bg-white">
          <PageHeader handleAddClick={addModal.handleOpenModal} title="Patient List" />
        </div>

        <div className="flex-1 overflow-hidden">
          <Table<IPatient>
            columns={PatientColumns({
              selectedRows,
              toggleRow,
              toggleAllRows,
              allSelected,
              navigate,
              handleEditClick: updateModal.handleOpenModal,
            })}
            data={filteredData}
          />
        </div>

        {/* Add Modal */}
        <ModalWrapper
          isOpen={addModal.isOpen}
          name="Create Patient"
          onOpenChange={addModal.handleCloseModal}
        >
          <CreatePatient handleCloseModal={addModal.handleCloseModal} />
        </ModalWrapper>

        {/* Update Modal */}
        <ModalWrapper
          isOpen={updateModal.isOpen}
          name="Update Patient"
          onOpenChange={updateModal.handleCloseModal}
        >
          <UpdatePatient
            id={updateModal.updateId}
            handleCloseModal={updateModal.handleCloseModal}
          />
        </ModalWrapper>

        {/* Delete Modal */}
        <DeleteModal isOpen={deleteModal.idOpen} onCancel={deleteModal.handleCancel} />
      </div>
    </>
  );
};

export default Patients;
