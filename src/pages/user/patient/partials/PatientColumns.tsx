import { Checkbox } from '@/components/ui/checkbox';
import { PatientSchemaType } from '../patientSchemaType';
import { ColumnDef } from '@tanstack/react-table';
import TableAction from '@/components/reusable-component/TableAction';
import { NavigateFunction } from 'react-router-dom';
import { PATH } from '@/constant/path';
import { Ban } from 'lucide-react';

interface PatientColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
  navigate: NavigateFunction;
  handleEditClick: (id: string) => void;
}

export const PatientColumns = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
  navigate,
  handleEditClick,
}: PatientColumnsProps): ColumnDef<PatientSchemaType>[] => {
  const handleClickView = (id: string) => {
    navigate(PATH.users.patientDetails.replace(':id', id));
  };
  return [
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
    { header: 'Full Name', accessorKey: 'userName' },
    { header: 'User Name', accessorKey: '' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Phone', accessorKey: 'phone' },
    { header: 'Date & Time', accessorKey: 'dateTime' },
    { header: 'User Type', accessorKey: 'userType' },
    { header: 'Treatment Interest', accessorKey: 'treatmentInterest' },
    { header: 'Last Login', accessorKey: 'lastLogin' },
    { header: 'Login Device', accessorKey: '' },
    { header: 'Last Appointment', accessorKey: '' },
    { header: 'Status', accessorKey: 'status' },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <TableAction
          view={{
            active: true,
            onClick: (e) => {
              e.preventDefault();
              handleClickView(row?.original?.id);
            },
          }}
          edit={{
            active: true,
            onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              handleEditClick(row?.original?.id);
            },
          }}
          del={{
            active: false,
          }}
          actionList={[
            row.original.isBlocked == true
              ? { toolTip: 'Unblock Patient', icon: Ban, color: '#008000' }
              : { toolTip: 'Block Patient', icon: Ban, color: '#D0021B' },
          ]}
        />
      ),
    },
  ];
};
