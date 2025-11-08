import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { IServiceCategory } from '@/data/serviceCategoryData';
import TableAction from '@/components/reusable-component/TableAction';

interface AppointmentColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
  handleEditClick: (id: string) => void;
  handleDeleteClick: (id: string) => void;
}

export const ServiceCategoryColumn = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
  handleDeleteClick,
  handleEditClick,
}: AppointmentColumnsProps): ColumnDef<IServiceCategory>[] => [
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
  },
  {
    header: 'Icon',
    accessorKey: 'icon',
    size: 100,
  },
  {
    header: 'Description',
    accessorKey: 'description',
    size: 300,
  },
  {
    header: 'Action',
    cell: ({ row }) => (
      <TableAction
        view={{
          active: false,
        }}
        edit={{
          active: true,
          onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault();
            handleEditClick(row?.original?.id);
          },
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
