import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { formatDateTime } from '@/lib/utils/format-date';
import { IFinance } from '@/data/financeData';
import { formatCurrency } from '@/lib/utils/format-currency';

interface FinanceColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
}

export const FinanceColumns = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
}: FinanceColumnsProps): ColumnDef<IFinance>[] => [
  {
    id: 'select',
    header: ({ table }) => {
      const totalRows = table.getPreFilteredRowModel().rows.length;
      const isSomeSelected = selectedRows.size > 0 && selectedRows.size < totalRows;

      return (
        <Checkbox
          checked={allSelected ? true : isSomeSelected ? 'indeterminate' : false}
          onCheckedChange={toggleAllRows}
        />
      );
    },
    cell: ({ row }) => (
      <Checkbox
        checked={selectedRows.has(row.index)}
        onCheckedChange={() => toggleRow(row.index)}
        aria-label={`Select row ${row.index + 1}`}
      />
    ),
    enableSorting: false,
    size: 40,
  },
  {
    header: 'SN',
    accessorKey: 'sn',
    size: 40,
    cell: ({ row, table }) => table.getSortedRowModel().rows.indexOf(row) + 1,
  },

  {
    header: 'Transaction ID',
    accessorKey: 'transactionId',
    size: 100,
  },
  {
    header: 'Doctor',
    accessorKey: 'doctorName',
    size: 150,
  },
  {
    header: 'Total Fee',
    // accessorKey: 'totalFee',
    cell: ({ row }) => formatCurrency(row.original.totalFee, 'en-NP', 'NPR'),
    size: 150,
  },

  {
    header: 'Date',
    accessorKey: 'date',
    size: 150,
    cell: ({ row }) => {
      const date = new Date(row.original.date);
      return formatDateTime(date);
    },
  },
];
