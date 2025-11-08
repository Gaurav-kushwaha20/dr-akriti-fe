import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';

import { useRowSelection } from '@/pages/user/patient/hooks/useRowSelection';
import { IAppointment } from './Interface/IAppointment';
import appointmentData from '@/data/appointmentData';
import { AppointmentColumns } from './partials/AppointmentColumns';
import { useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import { useDelete } from '@/hooks/useDelete';
import ModalWrapper from '@/components/ModalWrapper';
import DeleteModal from '@/components/DeleteModal';
import CreateAppointment from './partials/CreateAppointment';
import AppointmentHeader from './partials/AppointmentHeader';
import RescheduleForm from './partials/RescheduleForm';
import UpdateAppointment from './partials/UpdateAppointment';
import { useRescheduleModal } from './hooks/useReschedule';

const Appointment = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState<IAppointment[]>(appointmentData);
  const { selectedRows, toggleRow, toggleAllRows, allSelected } = useRowSelection(filteredData);
  const addModal = useAddModal({ searchParams, setSearchParams });
  const updateModal = useUpdateModal({ searchParams, setSearchParams });
  const rescheduleModal = useRescheduleModal({ searchParams, setSearchParams });
  const deleteModal = useDelete({
    searchParams,
    setSearchParams,
    endpoints: '',
    invalidates: [''],
  });
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex mt-4 pt-5 px-5 flex-col border-t border-x rounded-t-xl bg-white">
        <PageHeader handleAddClick={addModal.handleOpenModal} title="Appointment List" />
      </div>
      <div className="pb-5 px-5 border-x bg-white">
        <AppointmentHeader searchParams={searchParams} setSearchParams={setSearchParams} />
      </div>

      <div className="flex-1 overflow-y-auto">
        <Table<IAppointment>
          columns={AppointmentColumns({
            selectedRows,
            toggleRow,
            toggleAllRows,
            allSelected,
            handleEditClick: updateModal.handleOpenModal,
            handleDeleteClick: deleteModal.handleOpenModal,
            handleReschedule: rescheduleModal.handleOpenModal,
          })}
          data={filteredData}
        />
      </div>

      {/* Add Modal */}
      <ModalWrapper
        isOpen={addModal.isOpen}
        name="Create Appointment"
        onOpenChange={addModal.handleCloseModal}
      >
        <CreateAppointment handleCloseModal={addModal.handleCloseModal} />
      </ModalWrapper>

      {/* Update Modal */}
      <ModalWrapper
        isOpen={updateModal.isOpen}
        name="Update Appointment"
        onOpenChange={updateModal.handleCloseModal}
      >
        <UpdateAppointment
          handleCloseModal={updateModal.handleCloseModal}
          id={updateModal.updateId}
        />
      </ModalWrapper>

      {/* Reschedule Modal */}
      <ModalWrapper
        isOpen={rescheduleModal.isOpen}
        name="Reschedule Appointment"
        onOpenChange={rescheduleModal.handleCloseModal}
      >
        <RescheduleForm
          handleCloseModal={rescheduleModal.handleCloseModal}
          id={rescheduleModal.updateId}
        />
      </ModalWrapper>

      {/* Delete Modal */}
      <DeleteModal isOpen={deleteModal.idOpen} onCancel={deleteModal.handleCancel} />
    </div>
  );
};

export default Appointment;
