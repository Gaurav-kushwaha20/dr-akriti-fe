import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { IInvoice } from '@/data/invoiceData';
import { formatDateTime } from '@/lib/utils/format-date';
import { FileText } from 'lucide-react';
import { formatCurrency } from '@/lib/utils/index';

interface InvoiceColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
}

export const InvoiceColumns = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
}: InvoiceColumnsProps): ColumnDef<IInvoice>[] => [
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
    header: 'Invoice No.',
    accessorKey: 'invoiceNumber',
    size: 100,
  },

  {
    header: 'Patient',
    accessorKey: 'patientName',
    size: 150,
  },
  {
    header: 'Doctor',
    accessorKey: 'doctorName',
    size: 150,
  },
  {
    header: 'Amount',
    accessorKey: 'amount',
    cell: ({ row }) => formatCurrency(row.original.amount, 'en-NP', 'NPR'),
    size: 150,
  },
  {
    header: '13% VAT',
    accessorKey: 'vatAmount',
    cell: ({ row }) => formatCurrency(row.original.vatAmount, 'en-NP', 'NPR'),
    size: 150,
  },
  {
    header: 'Total Amount',
    accessorKey: 'totalAmount',
    cell: ({ row }) => formatCurrency(row.original.totalAmount, 'en-NP', 'NPR'),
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
  {
    header: 'Attachment',
    accessorKey: 'attachment',
    size: 150,
    cell: ({ row }) => {
      const url = row.original.attachment;
      if (!url) return null;

      return (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <FileText className="h-5 w-5 text-gray-600 hover:text-gray-800" />
        </a>
      );
    },
  },
];
