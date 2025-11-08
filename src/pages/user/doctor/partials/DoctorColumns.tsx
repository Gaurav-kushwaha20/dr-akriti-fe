import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { IDoctor } from '../Interface/IDoctor';
import TableAction from '@/components/reusable-component/TableAction';
import React from 'react';
import { NavigateFunction } from 'react-router-dom';
import { PATH } from '@/constant/path';

interface DoctorColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
  navigate: NavigateFunction;
  handleEditClick: (id: string) => void;
  handleDeleteClick: (id: string) => void;
}

export const DoctorColumns = ({
  navigate,
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
  handleEditClick,
  handleDeleteClick,
}: DoctorColumnsProps): ColumnDef<IDoctor>[] => {
  const handleClickView = (id: string) => {
    navigate(PATH.users.doctorDetails.replace(':id', id));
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
    {
      header: 'SN',
      accessorKey: 'sn',
      size: 40,
      cell: ({ row, table }) => table.getSortedRowModel().rows.indexOf(row) + 1,
    },
    {
      header: 'Image',
      accessorKey: 'image',
      enableSorting: false,
      size: 60,
      cell: ({ row }) => {
        const src = row.original.profilePicture;
        const name = row.original.firstName || 'Doctor';
        return (
          <img
            src={src || '/placeholder-avatar.png'}
            alt={`${name} avatar`}
            className="h-10 w-10 rounded-sm object-cover border"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/placeholder-avatar.png';
            }}
          />
        );
      },
    },
    {
      header: 'Name',
      cell: ({ row }) => `${row.original.firstName} ${row.original.lastName}`,
    },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Gender', accessorKey: 'gender' },
    { header: 'Speciality', accessorKey: 'speciality' },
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
};
