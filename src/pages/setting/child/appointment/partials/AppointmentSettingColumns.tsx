import TableAction from '@/components/reusable-component/TableAction';
import { ColumnDef } from '@tanstack/react-table';

export interface ISessionTableData {
  type: string;
  mode: string;
  duration: string;
  max_day: string;
  assigned_doctor: string;
  cancellation_policy: string;
}

export const appointmentSettingColumns: ISessionTableData[] = [
  {
    type: 'Therapy Session',
    mode: 'In-Person',
    duration: '45 mins',
    max_day: '5 days/week',
    assigned_doctor: 'Dr. Meena Shrestha',
    cancellation_policy: '24 hours before session',
  },
  {
    type: 'Follow-up Consultation',
    mode: 'Online',
    duration: '30 mins',
    max_day: '6 days/week',
    assigned_doctor: 'Dr. Raj Koirala',
    cancellation_policy: '12 hours before consultation',
  },
];

export const AppointmentSettingColumns = (): ColumnDef<ISessionTableData>[] => {
  return [
    {
      header: 'Type',
      accessorKey: 'type',
      size: 200,
    },
    {
      header: 'Mode',
      accessorKey: 'mode',
      size: 150,
    },
    {
      header: 'Duration',
      accessorKey: 'duration',
      size: 150,
    },
    {
      header: 'Max Day',
      accessorKey: 'max_day',
      size: 150,
    },
    {
      header: 'Assigned Doctor',
      accessorKey: 'assigned_doctor',
      size: 200,
    },
    {
      header: 'Cancellation Policy',
      accessorKey: 'cancellation_policy',
      size: 250,
      cell: ({ row }) => (
        <p className="truncate max-w-[230px]" title={row.original.cancellation_policy}>
          {row.original.cancellation_policy}
        </p>
      ),
    },
    {
      header: 'Action',
      id: 'actions',
      size: 180,
      cell: () => <TableAction view={{ active: false }} />,
    },
  ];
};
