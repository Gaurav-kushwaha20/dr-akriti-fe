import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';

import { useRowSelection } from '@/pages/user/patient/hooks/useRowSelection';
import { IPaymentRequest, paymentRequests } from '@/data/paymentRequest';
import { PaymentRequestColumns } from './partials/PaymentRequestColumns';
import { useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import { useUpdateModal } from '@/hooks/useUpdateModal';
import ModalWrapper from '@/components/ModalWrapper';
import CreatePaymentRequest from './partials/CreatePaymentRequest';
import UpdatePaymentRequest from './partials/UpdatePayment';

const PaymentRequest = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState<IPaymentRequest[]>(paymentRequests);

  const { selectedRows, toggleRow, toggleAllRows, allSelected } = useRowSelection(filteredData);

  const addModal = useAddModal({ searchParams, setSearchParams });
  const updateModal = useUpdateModal({ searchParams, setSearchParams });

  return (
    <>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex mt-4 p-5 flex-col border-t border-x rounded-t-xl bg-white">
          <PageHeader handleAddClick={addModal.handleOpenModal} title="Payment Request" />
        </div>

        <div className="flex-1 overflow-hidden">
          <Table
            columns={PaymentRequestColumns({
              selectedRows,
              toggleRow,
              toggleAllRows,
              allSelected,
              handleEditClick: updateModal.handleOpenModal,
            })}
            data={filteredData}
          />
        </div>
        <ModalWrapper
          isOpen={addModal.isOpen}
          name="Create Payment Request"
          onOpenChange={addModal.handleCloseModal}
        >
          <CreatePaymentRequest handleCloseModal={addModal.handleCloseModal} />
        </ModalWrapper>

        {/* Update Modal */}
        <ModalWrapper
          isOpen={updateModal.isOpen}
          name="Update Payment Status"
          onOpenChange={updateModal.handleCloseModal}
        >
          <UpdatePaymentRequest
            handleCloseModal={updateModal.handleCloseModal}
            id={updateModal.updateId}
          />
        </ModalWrapper>
      </div>
    </>
  );
};

export default PaymentRequest;
