import PageHeader from '@/common/PageHeader';
import financeData, { IFinance } from '@/data/financeData';
import { useRowSelection } from '@/pages/user/patient/hooks/useRowSelection';
import Table from '@/components/Table';
import { FinanceColumns } from './partials/FinanceColumns';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAddModal } from '@/hooks/useAddModal';
import ModalWrapper from '@/components/ModalWrapper';
import CreateFinance from './partials/CreateFinance';

const Finance = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredData] = useState<IFinance[]>(financeData);

  const { selectedRows, toggleRow, toggleAllRows, allSelected } = useRowSelection(filteredData);

  const addModal = useAddModal({ searchParams, setSearchParams });

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex mt-4 p-5 flex-col border-t border-x rounded-t-xl bg-white">
        <PageHeader handleAddClick={addModal.handleOpenModal} title="Finance" />
      </div>
      <div className="flex-1 overflow-hidden">
        <Table<IFinance>
          columns={FinanceColumns({
            selectedRows,
            toggleRow,
            toggleAllRows,
            allSelected,
          })}
          data={filteredData}
        />
      </div>

      <ModalWrapper
        isOpen={addModal.isOpen}
        name="Create Finance"
        onOpenChange={addModal.handleCloseModal}
      >
        <CreateFinance handleCloseModal={addModal.handleCloseModal} />
      </ModalWrapper>
    </div>
  );
};

export default Finance;
