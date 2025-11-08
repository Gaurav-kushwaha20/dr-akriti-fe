import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { IAppointment } from '../Interface/IAppointment';

import TableAction from '@/components/reusable-component/TableAction';
import { formatLocalDateToYMD, formatLocalDateToYMDHM } from '@/lib/utils/format-date';
import { formatTimeRemainingColored } from '@/lib/utils/format-date-acc-color';
import { Clock } from 'lucide-react';

interface AppointmentColumnsProps {
  selectedRows: Set<number>;
  toggleRow: (index: number) => void;
  toggleAllRows: () => void;
  allSelected: boolean;
  handleEditClick: (id: string) => void;
  handleDeleteClick: (id: string) => void;
  handleReschedule: (id: string) => void;
}

export const AppointmentColumns = ({
  selectedRows,
  toggleRow,
  toggleAllRows,
  allSelected,
  handleDeleteClick,
  handleEditClick,
  handleReschedule,
}: AppointmentColumnsProps): ColumnDef<IAppointment>[] => [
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
    size: 50,
  },
  {
    header: 'SN',
    accessorKey: 'sn',
    size: 50,
    cell: ({ row, table }) => table.getSortedRowModel().rows.indexOf(row) + 1,
  },
  {
    header: 'Appointment Time',
    accessorKey: 'bookingDate',
    cell: ({ row }) => {
      return (
        <div className="flex flex-col">
          <span>{formatLocalDateToYMD(row.original.appointmentDate)}</span>
          <span>
            {row.original.appointmentStartTime} - {row.original.appointmentEndTime}
          </span>
          <span className="typo-manrope-extra-small-body-text-medium">
            {formatTimeRemainingColored(row.original.appointmentDate)}
          </span>
        </div>
      );
    },
    size: 220,
  },
  {
    header: 'Booking Date',
    accessorKey: 'bookingDate',
    cell: ({ row }) => {
      return formatLocalDateToYMDHM(row.original.bookingDate);
    },
    size: 200,
  },

  {
    header: 'Medical Person',
    accessorKey: 'medicalPerson.name',
    cell: ({ row }) => {
      const mp = row.original.medicalPerson;
      return (
        <div className="flex items-center gap-2">
          <img
            src={mp?.image ?? '/images/avatar-placeholder.png'}
            alt={mp?.name ?? 'Medical Person'}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span>{mp?.name ?? '-'}</span>
        </div>
      );
    },
  },
  {
    header: 'Speciality',
    accessorKey: 'medicalPerson.specialty',
  },
  {
    id: 'patientImage',
    header: 'Patient',
    accessorKey: 'patient.image',
    cell: ({ row }) => {
      const p = row.original.patient;
      return (
        <div className="flex items-center gap-2">
          <img
            src={p?.image ?? '/images/avatar-placeholder.png'}
            alt={p?.fullName ?? 'Patient'}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span>{p?.fullName ?? '-'}</span>
        </div>
      );
    },
  },
  { header: 'Appointment Type', accessorKey: 'appointmentType' },
  { header: 'User Dependent', accessorKey: 'dependentName' },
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
        actionList={[
          {
            icon: Clock,
            toolTip: 'Reschedule',
            color: '#B36094',
            onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              handleReschedule(row?.original?.id);
            },
          },
        ]}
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
