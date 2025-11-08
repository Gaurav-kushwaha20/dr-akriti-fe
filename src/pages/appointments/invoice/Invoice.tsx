import Table from '@/components/Table';
import { useState } from 'react';
import PageHeader from '@/common/PageHeader';

import { useRowSelection } from '@/pages/user/patient/hooks/useRowSelection';
import { IInvoice, invoices } from '@/data/invoiceData';
import { InvoiceColumns } from './partials/InvoiceColumns';

const Invoice = () => {
  const [filteredData] = useState<IInvoice[]>(invoices);

  const { selectedRows, toggleRow, toggleAllRows, allSelected } = useRowSelection(filteredData);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex mt-4 p-5 flex-col border-t border-x rounded-t-xl bg-white">
        <PageHeader title="Invoice Report" />
      </div>

      <div className="flex-1 overflow-hidden">
        <Table<IInvoice>
          columns={InvoiceColumns({
            selectedRows,
            toggleRow,
            toggleAllRows,
            allSelected,
          })}
          data={filteredData}
        />
      </div>
    </div>
  );
};

export default Invoice;
