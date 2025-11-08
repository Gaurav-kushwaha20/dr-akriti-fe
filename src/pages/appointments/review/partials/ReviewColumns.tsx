import { Checkbox } from '@/components/ui/checkbox';
import { IReview } from '@/data/reviewData';
import { formatDateTime } from '@/lib/utils/index';
import { ColumnDef } from '@tanstack/react-table';
import { RatingStars } from '@/components/reusable-component/Stars';
import TableAction from '@/components/reusable-component/TableAction';

interface ReviewColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
  handleDeleteClick: (id: string) => void;
}

export const ReviewColumn = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
  handleDeleteClick,
}: ReviewColumnsProps): ColumnDef<IReview>[] => [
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
    header: 'User',
    accessorKey: 'user.name',
    size: 150,
    cell: ({ row }) => {
      const src = row.original?.user?.image;
      const name = row.original?.user?.name;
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
    header: 'Doctor',
    accessorKey: 'doctor.image',
    enableSorting: false,
    size: 150,
    cell: ({ row }) => {
      const src = row.original?.doctor?.image;
      const name = row.original?.doctor?.name || 'Doctor';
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
    header: 'Rating',
    accessorKey: 'rating',
    size: 100,
    cell: ({ row }) => {
      return (
        <span className="flex items-center">
          {row.original.rating} <RatingStars rating={row.original.rating} />
        </span>
      );
    },
  },
  {
    header: 'Description',
    accessorKey: 'description',
    size: 270,
  },
  {
    header: 'Date',
    accessorKey: 'date',
    size: 120,
    cell: ({ row }) => {
      return formatDateTime(row.original.date);
    },
  },
  {
    header: 'Action',
    cell: ({ row }) => (
      <TableAction
        view={{
          active: false,
        }}
        edit={{
          active: false,
        }}
        del={{
          active: true,
          onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault();
            handleDeleteClick(row?.original?.id);
          },
        }}
      />
    ),
  },
];
