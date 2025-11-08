import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import TableAction from '@/components/reusable-component/TableAction';
import { ISuperAdmin } from '@/data/superAdminData';

interface SuperAdminColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
  handleEditClick: (id: string) => void;
  handleDeleteClick: (id: string) => void;
}

export const SuperAdminColumns = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
  handleEditClick,
  handleDeleteClick,
}: SuperAdminColumnsProps): ColumnDef<ISuperAdmin>[] => [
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
    size: 40,
    cell: ({ row }) => <p>{row?.index + 1}</p>,
  },
  { header: 'Name', accessorKey: 'name' },
  { header: 'Email', accessorKey: 'email' },
  { header: 'Phone', accessorKey: 'phone' },
  { header: 'Role', accessorKey: 'role' },
  {
    id: 'action',
    header: 'Action',
    cell: ({ row }) => (
      <TableAction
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
