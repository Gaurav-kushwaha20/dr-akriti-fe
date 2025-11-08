import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { IDoctor } from '@/pages/user/doctor/Interface/IDoctor';
import viewIcon from '@/assets/viewIcon.svg';
import { Link } from 'react-router-dom';

// import VerificationActions from "./VerificationActions";

interface VerificationColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
}

export const VerificationColumns = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
}: VerificationColumnsProps): ColumnDef<IDoctor>[] => [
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
    header: 'Name',
    accessorKey: 'name',
    size: 200,
    cell: ({ row }) => {
      const src = row.original?.profilePicture;
      const name = row.original?.firstName;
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
    header: 'Email',
    accessorKey: 'email',
    size: 200,
  },
  {
    header: 'Department',
    accessorKey: 'department',
    size: 150,
  },
  {
    header: 'Gender',
    accessorKey: 'gender',
    size: 150,
  },
  {
    header: 'Address',
    accessorKey: 'address',
    size: 200,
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
          : status === 'Rejected'
            ? 'bg-red-100 text-red-800 border border-red-300'
            : 'bg-gray-100 text-gray-800 border border-gray-300';
      return (
        <div className={`rounded-2xl p-2 text-center justify-center ${statusColor}`}>{status}</div>
      );
    },
  },
  {
    header: 'Action',
    size: 100,
    cell: ({ row }) => (
      <Link to={`${row.original.id}`}>
        {/* <VerificationActions row={row.original} /> */}
        <img src={viewIcon} alt="actions" className="w-4 h-4 cursor-pointer" />
      </Link>
    ),
  },
];
