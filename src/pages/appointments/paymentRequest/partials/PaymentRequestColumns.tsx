import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { IPaymentRequest } from '@/data/paymentRequest';
import TableAction from '@/components/reusable-component/TableAction';
import { SquareCheckBig } from 'lucide-react';
import { formatCurrency } from '@/lib/utils/index';

interface PaymentRequestColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
  handleEditClick: (id: string) => void;
}

export const PaymentRequestColumns = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
  handleEditClick,
}: PaymentRequestColumnsProps): ColumnDef<IPaymentRequest>[] => [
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
    header: 'Doctor ID',
    accessorKey: 'doctor.id',
    size: 100,
  },
  {
    header: 'Doctor Name',
    accessorKey: 'name',
    size: 200,
    cell: ({ row }) => {
      const src = row.original?.doctor?.image;
      const name = row.original?.doctor?.name;
      return (
        <div className="flex items-center gap-2">
          <img
            src={src || '/placeholder-avatar.png'}
            alt={`${name} avatar`}
            className="h-10 w-10 rounded-full object-cover border"
          />
          <span>{name}</span>
        </div>
      );
    },
  },
  {
    header: 'Consultant Fee',
    accessorKey: 'consultantFee',
    cell: ({ row }) => formatCurrency(row.original.consultantFee, 'en-NP', 'NPR'),
    size: 150,
  },
  {
    header: 'VAT 13%',
    accessorKey: 'vat',
    cell: ({ row }) => formatCurrency(row.original.vat, 'en-NP', 'NPR'),
    size: 150,
  },
  {
    header: 'TDS 15%',
    accessorKey: 'tds',
    cell: ({ row }) => formatCurrency(row.original.tds, 'en-NP', 'NPR'),
    size: 150,
  },
  {
    header: 'Net Receivable',
    accessorKey: 'netReceivable',
    cell: ({ row }) => formatCurrency(row.original.netReceivable, 'en-NP', 'NPR'),
    size: 150,
  },
  {
    header: 'Status',
    accessorKey: 'status',
    size: 120,
    cell: ({ row }) => {
      const status = row.original?.status;
      const statusColor =
        status === 'Approved'
          ? 'bg-green-100 text-green-800 border border-green-300'
          : 'bg-accent-100 text-accent-800 border border-gray-300';
      return (
        <div className={`rounded-2xl p-2 text-center justify-center ${statusColor}`}>{status}</div>
      );
    },
  },
  {
    header: 'Action',
    cell: ({ row }) => (
      <TableAction
        del={{
          active: false,
        }}
        edit={{
          active: false,
        }}
        actionList={[
          {
            icon: SquareCheckBig,
            toolTip: 'Add User',
            onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              handleEditClick(row?.original?.id);
            },
          },
        ]}
      />
    ),
  },
];
